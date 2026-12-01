import { Suspense } from "react";
import type { Metadata } from "next";
import AuthShell from "@/components/auth/AuthShell";
import { RegisterForm } from "@/components/auth/AuthForms";

export const metadata: Metadata = {
    title: "Crear cuenta",
    robots: { index: false, follow: false },
};

export default function RegisterPage() {
    return (
        <AuthShell title="Crea tu cuenta" subtitle="Gratis. Con tu cuenta accedes a los cursos y herramientas que compres.">
            <Suspense>
                <RegisterForm />
            </Suspense>
        </AuthShell>
    );
}
