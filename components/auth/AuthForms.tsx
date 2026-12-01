"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { getSession, signIn } from "next-auth/react";
import { Loader2 } from "lucide-react";
import { registerCustomer } from "@/lib/actions/account";

const input =
    "block w-full rounded-xl border-0 py-3 px-4 bg-white text-neutral-900 shadow-sm ring-1 ring-inset ring-neutral-200 placeholder:text-neutral-400 focus:ring-2 focus:ring-inset focus:ring-primary transition-all";

/** Only same-site relative paths, so ?callbackUrl can't redirect off-site. */
function safeCallback(raw: string | null): string | null {
    if (!raw || !raw.startsWith("/") || raw.startsWith("//")) return null;
    return raw;
}

async function signInAndRedirect(email: string, password: string, callback: string | null, router: ReturnType<typeof useRouter>) {
    const result = await signIn("credentials", { email, password, redirect: false });
    if (result?.error) return result.error.includes("Demasiados") ? result.error : "Correo o contraseña incorrectos";
    const session = await getSession();
    const role = (session?.user as { role?: string } | undefined)?.role;
    router.push(callback ?? (role === "ADMIN" ? "/admin" : "/cuenta"));
    router.refresh();
    return null;
}

export function LoginForm() {
    const router = useRouter();
    const callback = safeCallback(useSearchParams().get("callbackUrl"));
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        try {
            setError(await signInAndRedirect(email, password, callback, router));
        } catch {
            setError("Ocurrió un error al iniciar sesión");
        } finally {
            setLoading(false);
        }
    };

    return (
        <form className="space-y-5" onSubmit={submit}>
            {error && <p className="p-3 bg-red-50 text-red-700 rounded-xl text-sm border border-red-100">{error}</p>}
            <label className="block">
                <span className="block text-sm font-bold text-neutral-700 mb-2">Correo electrónico</span>
                <input type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className={input} placeholder="tucorreo@gmail.com" />
            </label>
            <label className="block">
                <span className="block text-sm font-bold text-neutral-700 mb-2">Contraseña</span>
                <input type="password" required autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} className={input} placeholder="••••••••" />
            </label>
            <button type="submit" disabled={loading} className="flex w-full justify-center items-center gap-2 rounded-xl bg-primary px-3 py-3 font-bold text-white hover:bg-primary-dark disabled:opacity-50">
                {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                Iniciar sesión
            </button>
            <p className="text-center text-sm text-neutral-600">
                ¿No tienes cuenta?{" "}
                <Link href={`/registro${callback ? `?callbackUrl=${encodeURIComponent(callback)}` : ""}`} className="font-bold text-primary">
                    Regístrate gratis
                </Link>
            </p>
        </form>
    );
}

export function RegisterForm() {
    const router = useRouter();
    const callback = safeCallback(useSearchParams().get("callbackUrl"));
    const [form, setForm] = useState({ name: "", email: "", phone: "", password: "" });
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        try {
            const res = await registerCustomer(form);
            if (!res.success) {
                setError(res.error);
                return;
            }
            setError(await signInAndRedirect(form.email.trim().toLowerCase(), form.password, callback, router));
        } catch {
            setError("Ocurrió un error al crear tu cuenta");
        } finally {
            setLoading(false);
        }
    };

    return (
        <form className="space-y-4" onSubmit={submit}>
            {error && <p className="p-3 bg-red-50 text-red-700 rounded-xl text-sm border border-red-100">{error}</p>}
            <label className="block">
                <span className="block text-sm font-bold text-neutral-700 mb-2">Nombre</span>
                <input required autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={input} placeholder="Tu nombre" />
            </label>
            <label className="block">
                <span className="block text-sm font-bold text-neutral-700 mb-2">Correo electrónico</span>
                <input type="email" required autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={input} placeholder="tucorreo@gmail.com" />
            </label>
            <label className="block">
                <span className="block text-sm font-bold text-neutral-700 mb-2">WhatsApp</span>
                <input type="tel" required autoComplete="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className={input} placeholder="9xx xxx xxx" />
            </label>
            <label className="block">
                <span className="block text-sm font-bold text-neutral-700 mb-2">Contraseña</span>
                <input type="password" required minLength={8} autoComplete="new-password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className={input} placeholder="Mínimo 8 caracteres" />
            </label>
            <button type="submit" disabled={loading} className="flex w-full justify-center items-center gap-2 rounded-xl bg-primary px-3 py-3 font-bold text-white hover:bg-primary-dark disabled:opacity-50">
                {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                Crear mi cuenta
            </button>
            <p className="text-center text-sm text-neutral-600">
                ¿Ya tienes cuenta?{" "}
                <Link href={`/login${callback ? `?callbackUrl=${encodeURIComponent(callback)}` : ""}`} className="font-bold text-primary">
                    Inicia sesión
                </Link>
            </p>
        </form>
    );
}
