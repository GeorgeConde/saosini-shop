"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { cancelSale, confirmSale, extendReservation } from "@/lib/actions/admin-sales";

export default function SaleActions({ orderId, hasLots, hasReservations }: { orderId: string; hasLots: boolean; hasReservations: boolean }) {
    const router = useRouter();
    const [pending, start] = useTransition();
    const [mode, setMode] = useState<"idle" | "confirm" | "cancel">("idle");
    const [reduceStock, setReduceStock] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const run = (fn: () => Promise<{ success: boolean; error?: string }>) =>
        start(async () => {
            setError(null);
            const r = await fn();
            if (!r.success) setError(r.error ?? "Error");
            else setMode("idle");
            router.refresh();
        });

    if (mode === "confirm") {
        return (
            <div className="flex flex-wrap items-center gap-3 bg-green-50 rounded-xl p-3 text-sm">
                {hasLots && (
                    <label className="flex items-center gap-2">
                        <input type="checkbox" checked={reduceStock} onChange={(e) => setReduceStock(e.target.checked)} />
                        Descontar del stock de los lotes (desmárcalo si ya lo ajustaste en la app)
                    </label>
                )}
                <button disabled={pending} onClick={() => run(() => confirmSale(orderId, { reduceLotStock: reduceStock }))} className="bg-green-600 hover:bg-green-700 disabled:opacity-50 text-white font-bold px-4 py-2 rounded-xl">
                    Sí, confirmar venta
                </button>
                <button onClick={() => setMode("idle")} className="text-neutral-600">Volver</button>
                {error && <span className="text-red-700">{error}</span>}
            </div>
        );
    }
    if (mode === "cancel") {
        return (
            <div className="flex flex-wrap items-center gap-3 bg-red-50 rounded-xl p-3 text-sm">
                <span>Se cancela el pedido y se liberan los machos reservados.</span>
                <button disabled={pending} onClick={() => run(() => cancelSale(orderId))} className="bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white font-bold px-4 py-2 rounded-xl">
                    Sí, cancelar
                </button>
                <button onClick={() => setMode("idle")} className="text-neutral-600">Volver</button>
                {error && <span className="text-red-700">{error}</span>}
            </div>
        );
    }
    return (
        <div className="flex flex-wrap items-center gap-2 text-sm">
            <button onClick={() => setMode("confirm")} className="bg-green-600 hover:bg-green-700 text-white font-bold px-4 py-2 rounded-xl">Confirmar venta</button>
            {hasReservations && (
                <button disabled={pending} onClick={() => run(() => extendReservation(orderId))} className="border border-neutral-300 hover:bg-neutral-50 font-semibold px-4 py-2 rounded-xl">
                    +24 h de reserva
                </button>
            )}
            <button onClick={() => setMode("cancel")} className="text-neutral-500 hover:text-red-700 px-2">Cancelar pedido</button>
            {error && <span className="text-red-700">{error}</span>}
        </div>
    );
}
