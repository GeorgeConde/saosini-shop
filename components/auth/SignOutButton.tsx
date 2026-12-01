"use client";

import { signOut } from "next-auth/react";
import { LogOut } from "lucide-react";

export default function SignOutButton() {
    return (
        <button
            type="button"
            onClick={() => signOut({ callbackUrl: "/" })}
            className="inline-flex items-center gap-2 text-sm font-semibold text-neutral-600 hover:text-red-600 border border-neutral-200 rounded-xl px-4 py-2 bg-white"
        >
            <LogOut className="w-4 h-4" /> Cerrar sesión
        </button>
    );
}
