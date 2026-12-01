import { Suspense } from "react";
import type { Metadata } from "next";
import AuthShell from "@/components/auth/AuthShell";
import { LoginForm } from "@/components/auth/AuthForms";

export const metadata: Metadata = {
    title: "Iniciar sesión",
    robots: { index: false, follow: false },
};

export default function LoginPage() {
    return (
        <AuthShell title="Inicia sesión" subtitle="Accede a tus cursos, herramientas y pedidos.">
            <Suspense>
                <LoginForm />
            </Suspense>
        </AuthShell>
    );
}
