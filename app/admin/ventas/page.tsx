import prisma from "@/lib/prisma";
import { formatDate, formatSoles } from "@/lib/offerings";
import SaleActions from "./SaleActions";

export const dynamic = "force-dynamic";

const STATUS: Record<string, { label: string; cls: string }> = {
    PENDING: { label: "Por coordinar", cls: "bg-amber-100 text-amber-800" },
    PROCESSING: { label: "Venta confirmada", cls: "bg-green-100 text-green-800" },
    SHIPPED: { label: "Enviado", cls: "bg-blue-100 text-blue-800" },
    DELIVERED: { label: "Entregado", cls: "bg-neutral-100 text-neutral-700" },
    CANCELLED: { label: "Cancelado", cls: "bg-red-100 text-red-700" },
};

const timeLeft = (d: Date) => {
    const ms = d.getTime() - Date.now();
    if (ms <= 0) return "vencida";
    const h = Math.floor(ms / 3600000);
    return h >= 1 ? `${h} h restantes` : `${Math.max(1, Math.round(ms / 60000))} min restantes`;
};

export default async function SalesPage() {
    const orders = await prisma.order.findMany({
        where: { paymentMethod: "WhatsApp" },
        include: { items: true, reservations: true, user: { select: { email: true } } },
        orderBy: { createdAt: "desc" },
        take: 100,
    });
    const open = orders.filter((o) => o.status === "PENDING");
    const rest = orders.filter((o) => o.status !== "PENDING");

    const card = (o: (typeof orders)[number]) => {
        const s = STATUS[o.status] ?? STATUS.PENDING;
        const active = o.reservations.filter((r) => r.status === "ACTIVE");
        const soonest = active.map((r) => r.expiresAt).sort((a, b) => a.getTime() - b.getTime())[0];
        const addr = o.shippingAddress as { city?: string } | null;
        const digits = o.customerPhone.replace(/\D/g, "");
        const wa = `https://wa.me/${digits.length === 9 ? `51${digits}` : digits}?text=${encodeURIComponent(`Hola ${o.customerName}, te escribimos de Granja Saosini por tu pedido ${o.orderNumber}.`)}`;
        return (
            <article key={o.id} className="bg-white rounded-2xl p-5 ring-1 ring-neutral-200 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-bold text-neutral-900">
                        {o.orderNumber} <span className={`ml-2 text-xs font-semibold px-2 py-0.5 rounded-full ${s.cls}`}>{s.label}</span>
                    </p>
                    <p className="text-sm text-neutral-500">{formatDate(o.createdAt)}</p>
                </div>
                <p className="text-sm text-neutral-700">
                    <strong>{o.customerName}</strong> · {o.customerPhone} · {addr?.city ?? "—"}
                    {o.user?.email ? <span className="text-neutral-500"> · cuenta {o.user.email}</span> : null}
                </p>
                <ul className="text-sm text-neutral-700 list-disc pl-5">
                    {o.items.map((i) => {
                        const snap = i.productSnapshot as { name?: string } | null;
                        return <li key={i.id}>{snap?.name ?? "Producto"} × {i.quantity} — {formatSoles(i.subtotal)}</li>;
                    })}
                </ul>
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="font-bold text-neutral-900">Total {formatSoles(o.total)}</p>
                    {o.status === "PENDING" && active.length > 0 && soonest && (
                        <p className="text-sm text-amber-800">Reserva de {active.length} macho(s): {timeLeft(soonest)}</p>
                    )}
                </div>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                    <a href={wa} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-green-700">WhatsApp del cliente</a>
                    {o.status === "PENDING" && <SaleActions orderId={o.id} hasLots={o.items.some((i) => !(i.productSnapshot as { codigoJaula?: string } | null)?.codigoJaula)} hasReservations={active.length > 0} />}
                </div>
            </article>
        );
    };

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-display font-bold text-neutral-900">Ventas de reproductores</h1>
                <p className="text-neutral-500 mt-1">
                    Pedidos enviados desde tu catálogo privado. Los machos elite quedan reservados 24 h al hacer el pedido. Al confirmar la venta, el macho queda como &quot;Vendido&quot; también en la app.
                </p>
            </div>
            <section className="space-y-4">
                <h2 className="text-xl font-bold text-neutral-900">Por coordinar ({open.length})</h2>
                {open.length === 0 ? <p className="bg-white rounded-2xl p-6 ring-1 ring-neutral-200 text-neutral-500">No hay pedidos pendientes.</p> : open.map(card)}
            </section>
            {rest.length > 0 && (
                <section className="space-y-4">
                    <h2 className="text-xl font-bold text-neutral-900">Historial</h2>
                    {rest.map(card)}
                </section>
            )}
        </div>
    );
}
