"use client";

import { useActionState } from "react";
import Link from "next/link";
import { CheckCircle2, Loader2 } from "lucide-react";
import { submitAccessPayment, type PaymentFormState } from "@/lib/actions/access-payment";

const field = "w-full px-4 py-3 rounded-xl border border-neutral-200 bg-white text-neutral-900 focus:ring-2 focus:ring-primary outline-none";

export default function PaymentForm({ offeringId }: { offeringId: string }) {
    const [state, action, pending] = useActionState<PaymentFormState, FormData>(submitAccessPayment, { ok: false });

    if (state.ok) {
        return (
            <div className="bg-green-50 border border-green-200 text-green-900 rounded-2xl p-5 space-y-2">
                <p className="font-bold flex items-center gap-2"><CheckCircle2 className="w-5 h-5" /> ¡Recibimos tu pago!</p>
                <p className="text-sm">Lo revisamos y activamos tu acceso, normalmente el mismo día. Puedes ver el estado en tu cuenta.</p>
                <Link href="/cuenta" className="inline-block font-semibold underline text-sm">Ir a Mi cuenta</Link>
            </div>
        );
    }

    return (
        <form action={action} className="space-y-4">
            <input type="hidden" name="offeringId" value={offeringId} />
            {state.error && <p className="p-3 bg-red-50 text-red-700 rounded-xl text-sm border border-red-100">{state.error}</p>}
            <label className="block">
                <span className="block text-sm font-bold text-neutral-700 mb-2">¿Cómo pagaste?</span>
                <select name="method" className={field} defaultValue="YAPE">
                    <option value="YAPE">Yape</option>
                    <option value="PLIN">Plin</option>
                    <option value="TRANSFER">Transferencia bancaria</option>
                </select>
            </label>
            <label className="block">
                <span className="block text-sm font-bold text-neutral-700 mb-2">Número de operación</span>
                <input name="operationCode" required minLength={4} maxLength={40} className={field} placeholder="Aparece en tu constancia de pago" />
            </label>
            <label className="block">
                <span className="block text-sm font-bold text-neutral-700 mb-2">Captura del pago</span>
                <input name="receipt" type="file" accept="image/*" required className="block w-full text-sm text-neutral-700 file:mr-4 file:rounded-xl file:border-0 file:bg-primary/10 file:px-4 file:py-2.5 file:font-semibold file:text-primary" />
                <span className="block text-xs text-neutral-500 mt-1">Imagen de hasta 5 MB.</span>
            </label>
            <button type="submit" disabled={pending} className="w-full bg-primary hover:bg-primary-dark disabled:opacity-50 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2">
                {pending && <Loader2 className="w-5 h-5 animate-spin" />}
                Enviar comprobante
            </button>
        </form>
    );
}
