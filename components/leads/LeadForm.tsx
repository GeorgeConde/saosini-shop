"use client";

import { useActionState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { createLead, type LeadState } from "@/lib/actions/leads";

const field = "w-full rounded-xl border border-neutral-300 bg-white text-neutral-900 px-3 py-2.5";

export default function LeadForm({
    source,
    defaultInterest = "machos-elite",
    prefill,
    showInterest = true,
}: {
    source: string;
    defaultInterest?: "machos-elite" | "lotes" | "cursos" | "herramientas";
    prefill?: { name: string; phone: string };
    showInterest?: boolean;
}) {
    const [state, action, pending] = useActionState<LeadState, FormData>(createLead, { ok: false });

    if (state.ok) {
        return (
            <p className="flex items-center gap-2 text-green-800 bg-green-50 border border-green-200 rounded-xl p-4">
                <CheckCircle2 className="w-5 h-5" /> ¡Listo! Te escribiremos por WhatsApp.
            </p>
        );
    }

    return (
        <form action={action} className="grid sm:grid-cols-2 gap-3">
            <input type="hidden" name="source" value={source} />
            <input name="name" required defaultValue={prefill?.name} placeholder="Tu nombre" autoComplete="name" className={field} />
            <input name="phone" required type="tel" defaultValue={prefill?.phone} placeholder="Tu WhatsApp" autoComplete="tel" className={field} />
            {showInterest ? (
                <select name="interest" defaultValue={defaultInterest} className={field}>
                    <option value="machos-elite">Machos elite</option>
                    <option value="lotes">Lotes de hembras / machos</option>
                    <option value="cursos">Cursos</option>
                    <option value="herramientas">Herramientas</option>
                </select>
            ) : (
                <input type="hidden" name="interest" value={defaultInterest} />
            )}
            <input name="place" placeholder="Ciudad (opcional)" autoComplete="address-level2" className={field} />
            {state.error && <p className="sm:col-span-2 text-sm text-red-700">{state.error}</p>}
            <button disabled={pending} className="sm:col-span-2 inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark disabled:opacity-50 text-white font-bold py-3 rounded-xl">
                {pending && <Loader2 className="w-4 h-4 animate-spin" />} Avísame
            </button>
        </form>
    );
}
