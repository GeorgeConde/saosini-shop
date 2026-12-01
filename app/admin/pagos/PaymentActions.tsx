"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { approveAccessPayment, grantAccessManually, rejectAccessPayment, revokeEntitlement } from "@/lib/actions/admin-access";

export default function PaymentReviewActions({ paymentId }: { paymentId: string }) {
    const router = useRouter();
    const [pending, start] = useTransition();
    const [error, setError] = useState<string | null>(null);
    const [rejecting, setRejecting] = useState(false);
    const [note, setNote] = useState("");

    const run = (fn: () => Promise<{ success: boolean; error?: string }>) =>
        start(async () => {
            setError(null);
            const r = await fn();
            if (!r.success) setError(r.error ?? "Error");
            router.refresh();
        });

    return (
        <div className="flex flex-col gap-2 md:items-end">
            {!rejecting ? (
                <div className="flex gap-2">
                    <button disabled={pending} onClick={() => run(() => approveAccessPayment(paymentId))} className="bg-green-600 hover:bg-green-700 disabled:opacity-50 text-white font-bold px-4 py-2 rounded-xl text-sm">
                        Aprobar y dar acceso
                    </button>
                    <button disabled={pending} onClick={() => setRejecting(true)} className="border border-neutral-300 hover:bg-neutral-50 font-semibold px-4 py-2 rounded-xl text-sm">
                        Rechazar
                    </button>
                </div>
            ) : (
                <div className="flex flex-col gap-2 w-full md:w-72">
                    <input value={note} onChange={(e) => setNote(e.target.value)} placeholder="Motivo (lo verá el cliente)" className="border border-neutral-300 rounded-xl px-3 py-2 text-sm" />
                    <div className="flex gap-2">
                        <button disabled={pending} onClick={() => run(() => rejectAccessPayment(paymentId, note))} className="bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white font-bold px-4 py-2 rounded-xl text-sm">
                            Confirmar rechazo
                        </button>
                        <button onClick={() => setRejecting(false)} className="text-sm text-neutral-600 px-2">Cancelar</button>
                    </div>
                </div>
            )}
            {error && <p className="text-sm text-red-700">{error}</p>}
        </div>
    );
}

export function GrantAccessForm({ offerings }: { offerings: { id: string; label: string }[] }) {
    const router = useRouter();
    const [pending, start] = useTransition();
    const [email, setEmail] = useState("");
    const [offeringId, setOfferingId] = useState(offerings[0]?.id ?? "");
    const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

    if (offerings.length === 0) return <p className="text-sm text-neutral-500">Primero crea un curso o herramienta.</p>;

    return (
        <form
            onSubmit={(e) => {
                e.preventDefault();
                start(async () => {
                    const r = await grantAccessManually(email, offeringId);
                    setMsg(r.success ? { ok: true, text: "Acceso otorgado." } : { ok: false, text: r.error });
                    if (r.success) setEmail("");
                    router.refresh();
                });
            }}
            className="bg-white rounded-2xl p-5 ring-1 ring-neutral-200 flex flex-col md:flex-row gap-3"
        >
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Correo del cliente" className="flex-1 border border-neutral-300 rounded-xl px-3 py-2 text-sm" />
            <select value={offeringId} onChange={(e) => setOfferingId(e.target.value)} className="border border-neutral-300 rounded-xl px-3 py-2 text-sm">
                {offerings.map((o) => (
                    <option key={o.id} value={o.id}>{o.label}</option>
                ))}
            </select>
            <button disabled={pending} className="bg-primary hover:bg-primary-dark disabled:opacity-50 text-white font-bold px-4 py-2 rounded-xl text-sm">Dar acceso</button>
            {msg && <p className={`text-sm self-center ${msg.ok ? "text-green-700" : "text-red-700"}`}>{msg.text}</p>}
        </form>
    );
}

export function RevokeButton({ entitlementId }: { entitlementId: string }) {
    const router = useRouter();
    const [pending, start] = useTransition();
    const [confirm, setConfirm] = useState(false);
    return confirm ? (
        <span className="flex gap-2 shrink-0">
            <button disabled={pending} onClick={() => start(async () => { await revokeEntitlement(entitlementId); router.refresh(); })} className="text-red-700 font-semibold">
                Sí, quitar
            </button>
            <button onClick={() => setConfirm(false)} className="text-neutral-500">No</button>
        </span>
    ) : (
        <button onClick={() => setConfirm(true)} className="text-neutral-500 hover:text-red-700 shrink-0">Quitar acceso</button>
    );
}
