import prisma from "@/lib/prisma";
import { receiptUrl } from "@/lib/cloudinary";
import { activeEntitlementWhere } from "@/lib/access";
import { KIND_LABEL, METHOD_LABEL, PAYMENT_STATUS_LABEL, formatDate, formatSoles } from "@/lib/offerings";
import PaymentReviewActions, { GrantAccessForm, RevokeButton } from "./PaymentActions";

export const dynamic = "force-dynamic";

export default async function AdminPaymentsPage() {
    const [pending, reviewed, offerings, entitlements] = await Promise.all([
        prisma.accessPayment.findMany({
            where: { status: "PENDING" },
            include: { user: { select: { name: true, email: true, phone: true } }, offering: { select: { title: true, kind: true } } },
            orderBy: { createdAt: "asc" },
        }),
        prisma.accessPayment.findMany({
            where: { status: { not: "PENDING" } },
            include: { user: { select: { name: true, email: true } }, offering: { select: { title: true } } },
            orderBy: { reviewedAt: "desc" },
            take: 30,
        }),
        prisma.offering.findMany({ select: { id: true, title: true, kind: true }, orderBy: { title: "asc" } }),
        prisma.entitlement.findMany({
            where: activeEntitlementWhere(),
            include: { user: { select: { name: true, email: true } }, offering: { select: { title: true } } },
            orderBy: { createdAt: "desc" },
            take: 50,
        }),
    ]);

    return (
        <div className="space-y-10">
            <div>
                <h1 className="text-3xl font-display font-bold text-neutral-900">Pagos de acceso</h1>
                <p className="text-neutral-500 mt-1">Pagos por Yape/Plin de cursos y herramientas. Revisa el comprobante en tu app de Yape antes de aprobar.</p>
            </div>

            <section className="space-y-4">
                <h2 className="text-xl font-bold text-neutral-900">Por revisar ({pending.length})</h2>
                {pending.length === 0 && <p className="bg-white rounded-2xl p-6 ring-1 ring-neutral-200 text-neutral-500">No hay pagos pendientes.</p>}
                {pending.map((p) => (
                    <article key={p.id} className="bg-white rounded-2xl p-5 ring-1 ring-neutral-200 grid md:grid-cols-[1fr_auto] gap-4">
                        <div className="space-y-1">
                            <p className="font-bold text-neutral-900">
                                {p.offering.title} <span className="text-xs font-semibold text-neutral-400">({KIND_LABEL[p.offering.kind]})</span>
                            </p>
                            <p className="text-sm text-neutral-700">
                                {p.user.name} · {p.user.email} {p.user.phone ? `· ${p.user.phone}` : ""}
                            </p>
                            <p className="text-sm text-neutral-700">
                                <strong>{formatSoles(p.amount)}</strong> por {METHOD_LABEL[p.method]} · Operación <strong>{p.operationCode}</strong> · {formatDate(p.createdAt)}
                            </p>
                            {p.receiptPublicId && (
                                <a href={receiptUrl(p.receiptPublicId)} target="_blank" rel="noopener noreferrer" className="inline-block text-sm font-semibold text-primary underline">
                                    Ver comprobante
                                </a>
                            )}
                        </div>
                        <PaymentReviewActions paymentId={p.id} />
                    </article>
                ))}
            </section>

            <section className="space-y-4">
                <h2 className="text-xl font-bold text-neutral-900">Dar acceso manual</h2>
                <p className="text-sm text-neutral-500">Para pagos en efectivo, regalos o cortesías. El cliente debe tener cuenta.</p>
                <GrantAccessForm offerings={offerings.map((o) => ({ id: o.id, label: `${o.title} (${KIND_LABEL[o.kind]})` }))} />
            </section>

            <section className="space-y-3">
                <h2 className="text-xl font-bold text-neutral-900">Accesos activos ({entitlements.length})</h2>
                <ul className="bg-white rounded-2xl ring-1 ring-neutral-200 divide-y divide-neutral-100">
                    {entitlements.length === 0 && <li className="p-4 text-neutral-500">Aún no hay accesos.</li>}
                    {entitlements.map((e) => (
                        <li key={e.id} className="p-4 flex items-center justify-between gap-4 text-sm">
                            <span>
                                <strong>{e.offering.title}</strong> · {e.user.name || e.user.email} · {e.expiresAt ? `hasta ${formatDate(e.expiresAt)}` : "de por vida"} ·{" "}
                                <span className="text-neutral-500">{e.source === "manual" ? "manual" : "pago"}</span>
                            </span>
                            <RevokeButton entitlementId={e.id} />
                        </li>
                    ))}
                </ul>
            </section>

            <section className="space-y-3">
                <h2 className="text-xl font-bold text-neutral-900">Historial</h2>
                <ul className="bg-white rounded-2xl ring-1 ring-neutral-200 divide-y divide-neutral-100">
                    {reviewed.length === 0 && <li className="p-4 text-neutral-500">Sin pagos revisados.</li>}
                    {reviewed.map((p) => (
                        <li key={p.id} className="p-4 text-sm flex justify-between gap-4">
                            <span>
                                <strong>{p.offering.title}</strong> · {p.user.name || p.user.email} · {formatSoles(p.amount)} · Op. {p.operationCode}
                                {p.reviewNote ? ` · ${p.reviewNote}` : ""}
                            </span>
                            <span className={p.status === "APPROVED" ? "text-green-700 font-semibold" : "text-red-700 font-semibold"}>{PAYMENT_STATUS_LABEL[p.status]}</span>
                        </li>
                    ))}
                </ul>
            </section>
        </div>
    );
}
