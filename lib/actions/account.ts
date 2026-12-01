'use server';

import bcrypt from "bcryptjs";
import { z } from "zod";
import prisma from "@/lib/prisma";
import { getClientIp, rateLimit } from "@/lib/rate-limit";

const registerSchema = z.object({
    name: z.string().trim().min(2, "Escribe tu nombre").max(100),
    email: z.string().trim().toLowerCase().email("Correo inválido").max(254),
    phone: z
        .string()
        .trim()
        .min(6, "Escribe tu número de WhatsApp")
        .max(20)
        .regex(/^[\d\s\-+()]+$/, "Número inválido"),
    password: z.string().min(8, "La contraseña debe tener al menos 8 caracteres").max(100),
});

/** Creates a CUSTOMER account. The client signs in right after with the same credentials. */
export async function registerCustomer(raw: unknown): Promise<{ success: true } | { success: false; error: string }> {
    const parsed = registerSchema.safeParse(raw);
    if (!parsed.success) return { success: false, error: parsed.error.issues[0]?.message || "Datos inválidos" };
    const data = parsed.data;

    const ip = await getClientIp();
    const { allowed } = await rateLimit(`register-ip:${ip}`, 5, 60 * 60 * 1000);
    if (!allowed) return { success: false, error: "Demasiados registros desde esta conexión. Intenta más tarde." };

    const existing = await prisma.user.findFirst({
        where: { email: { equals: data.email, mode: "insensitive" } },
        select: { id: true },
    });
    if (existing) return { success: false, error: "Ya existe una cuenta con ese correo. Inicia sesión." };

    await prisma.user.create({
        data: {
            name: data.name,
            email: data.email,
            phone: data.phone,
            password: await bcrypt.hash(data.password, 10),
            role: "CUSTOMER",
        },
    });
    return { success: true };
}
