'use server';

import { revalidatePath } from "next/cache";
import { z } from "zod";
import prisma from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { getClientIp, rateLimit } from "@/lib/rate-limit";


const schema = z.object({
    name: z.string().trim().min(2, "Escribe tu nombre").max(100),
    phone: z.string().trim().min(6, "Escribe tu WhatsApp").max(20).regex(/^[\d\s\-+()]+$/, "Número inválido"),
    interest: z.enum(["machos-elite", "lotes", "cursos", "herramientas"]),
    place: z.string().trim().max(100).optional(),
    source: z.string().trim().max(60).optional(),
});

export type LeadState = { ok: boolean; error?: string };

/** "Avísame": stores who wants to hear about new stock, courses or tools. */
export async function createLead(_prev: LeadState, formData: FormData): Promise<LeadState> {
    const parsed = schema.safeParse({
        name: formData.get("name"),
        phone: formData.get("phone"),
        interest: formData.get("interest"),
        place: formData.get("place") || undefined,
        source: formData.get("source") || undefined,
    });
    if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message || "Datos inválidos" };

    const ip = await getClientIp();
    const { allowed } = await rateLimit(`lead-ip:${ip}`, 5, 60 * 60 * 1000);
    if (!allowed) return { ok: false, error: "Ya recibimos tus datos. Te escribiremos pronto." };

    const d = parsed.data;
    const digits = d.phone.replace(/\D/g, "");
    // Same phone + interest in the last 30 days: don't duplicate the entry.
    const recent = await prisma.lead.findFirst({
        where: { interest: d.interest, phone: { contains: digits.slice(-9) }, createdAt: { gt: new Date(Date.now() - 30 * 864e5) } },
    });
    if (!recent) await prisma.lead.create({ data: d });
    revalidatePath("/admin/interesados");
    return { ok: true };
}

export async function markLeadContacted(id: string, contacted: boolean) {
    const auth = await requireAdmin();
    if (!auth.authorized) return { success: false, error: auth.error };
    await prisma.lead.update({ where: { id }, data: { contactedAt: contacted ? new Date() : null } });
    revalidatePath("/admin/interesados");
    return { success: true };
}
