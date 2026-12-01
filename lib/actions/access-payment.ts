'use server';

import { revalidatePath } from "next/cache";
import { z } from "zod";
import prisma from "@/lib/prisma";
import { getSessionUser } from "@/lib/access";
import { uploadReceipt } from "@/lib/cloudinary";
import { rateLimit } from "@/lib/rate-limit";
import { sendAdminOrderNotification } from "@/lib/mail";

const MAX_RECEIPT_BYTES = 5 * 1024 * 1024;

const schema = z.object({
    offeringId: z.string().min(1).max(64),
    method: z.enum(["YAPE", "PLIN", "TRANSFER"]),
    operationCode: z.string().trim().min(4, "Escribe el número de operación").max(40),
});

export type PaymentFormState = { ok: boolean; error?: string };

/**
 * Customer reports a Yape/Plin/transfer payment for an offering. The amount
 * comes from the offering, never from the form. An admin reviews it in
 * /admin/pagos; approval grants the access.
 */
export async function submitAccessPayment(_prev: PaymentFormState, formData: FormData): Promise<PaymentFormState> {
    const user = await getSessionUser();
    if (!user) return { ok: false, error: "Inicia sesión para continuar." };

    const parsed = schema.safeParse({
        offeringId: formData.get("offeringId"),
        method: formData.get("method"),
        operationCode: formData.get("operationCode"),
    });
    if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message || "Datos inválidos" };
    const { offeringId, method, operationCode } = parsed.data;

    const { allowed } = await rateLimit(`access-payment:${user.id}`, 10, 60 * 60 * 1000);
    if (!allowed) return { ok: false, error: "Demasiados intentos. Escríbenos por WhatsApp." };

    const offering = await prisma.offering.findFirst({ where: { id: offeringId, active: true } });
    if (!offering) return { ok: false, error: "Este producto ya no está disponible." };

    const pending = await prisma.accessPayment.count({ where: { userId: user.id, offeringId, status: "PENDING" } });
    if (pending) return { ok: false, error: "Ya tienes un pago en revisión para este producto. Te avisaremos al aprobarlo." };

    const receipt = formData.get("receipt");
    let receiptPublicId: string | null = null;
    if (receipt instanceof File && receipt.size > 0) {
        if (!receipt.type.startsWith("image/")) return { ok: false, error: "El comprobante debe ser una imagen (captura de pantalla)." };
        if (receipt.size > MAX_RECEIPT_BYTES) return { ok: false, error: "La imagen pesa más de 5 MB." };
        try {
            receiptPublicId = await uploadReceipt(receipt);
        } catch (e) {
            console.error("Receipt upload failed:", e);
            return { ok: false, error: "No pudimos subir el comprobante. Intenta de nuevo." };
        }
    } else {
        return { ok: false, error: "Adjunta la captura del pago." };
    }

    const payment = await prisma.accessPayment.create({
        data: { userId: user.id, offeringId, amount: offering.price, method, operationCode, receiptPublicId },
    });

    revalidatePath("/cuenta");
    revalidatePath("/admin/pagos");
    sendAdminOrderNotification(`PAGO ${payment.id.slice(-6).toUpperCase()} (${offering.title})`, user.name || user.email || "Cliente", Number(offering.price)).catch(
        (err) => console.error("Admin notification failed:", err)
    );

    return { ok: true };
}
