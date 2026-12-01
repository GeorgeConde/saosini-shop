import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight, CheckCircle2, Clock, KeyRound, XCircle } from "lucide-react";
import prisma from "@/lib/prisma";
import { activeEntitlementWhere, getSessionUser } from "@/lib/access";
import { KIND_LABEL, METHOD_LABEL, PAYMENT_STATUS_LABEL, durationLabel, formatDate, formatSoles } from "@/lib/offerings";
import { waLink } from "@/lib/site";
import SignOutButton from "@/components/auth/SignOutButton";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Mi cuenta", robots: { index: false, follow: false } };

export default async function AccountPage() {
    const user = await getSessionUser();
    if (!user) redirect("/login?callbackUrl=/cuenta");

    const [entitlements, payments, offerings, orders] = await Promise.all([
        prisma.entitlement.findMany({
            where: { userId: user.id, ...activeEntitlementWhere() },
            include: { offering: { include: { course: { select: { slug: true, published: true } } } } },
            orderBy: { createdAt: "desc" },
        }),
        prisma.accessPayment.findMany({
            where: { userId: user.id },
            include: { offering: { select: { title: true } } },
            orderBy: { createdAt: "desc" },
            take: 20,
        }),
        prisma.offering.findMany({ where: { active: true }, include: { course: { select: { slug: true, published: true } } }, orderBy: { createdAt: "desc" } }),
        prisma.order.findMany({ where: { userId: user.id }, include: { items: true }, orderBy: { createdAt: "desc" }, take: 20 }),
    ]);
    const owned = new Set(entitlements.map((e) => e.offeringId));
    const available = offerings.filter((o) => !owned.has(o.id));

    return (
        <div className="bg-neutral-50 min-h-screen">
            <div className="max-w-5xl mx-auto px-4 py-12 space-y-12">
                <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <p className="text-sm text-neutral-500">Mi cuenta</p>
                        <h1 className="text-3xl font-display font-bold text-neutral-900">Hola, {user.name?.split(" ")[0] || "productor"}</h1>
                    </div>
                    <SignOutButton />
                </header>

                <section>
                    <h2 className="text-xl font-bold text-neutral-900 mb-4">Mis accesos</h2>
                    {entitlements.length === 0 ? (
                        <p className="bg-white rounded-2xl p-6 border border-neutral-100 text-neutral-600">
                            Todavía no tienes cursos ni herramientas. Cuando compres uno, aparecerá aquí.
                        </p>
                    ) : (
                        <div className="grid sm:grid-cols-2 gap-4">
                            {entitlements.map((e) => (
                                <div key={e.id} className="bg-white rounded-2xl p-6 border border-neutral-100 flex flex-col gap-2">
                                    <p className="text-xs font-bold uppercase tracking-wider text-secondary-dark">{KIND_LABEL[e.offering.kind]}</p>
                                    <h3 className="text-lg font-bold text-neutral-900">{e.offering.title}</h3>
                                    <p className="text-sm text-neutral-500 flex items-center gap-1">
                                        <KeyRound className="w-4 h-4" /> {e.expiresAt ? `Activo hasta el ${formatDate(e.expiresAt)}` : "Acceso de por vida"}
                                    </p>
                                    {e.offering.course && (
                                        <Link href={`/cursos/${e.offering.course.slug}`} className="mt-2 inline-flex items-center justify-center gap-1 bg-primary hover:bg-primary-dark text-white font-bold px-4 py-2.5 rounded-xl text-sm">
                                            Ir al curso <ArrowRight className="w-4 h-4" />
                                        </Link>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </section>

                {available.length > 0 && (
                    <section>
                        <h2 className="text-xl font-bold text-neutral-900 mb-4">Disponibles</h2>
                        <div className="grid sm:grid-cols-2 gap-4">
                            {available.map((o) => (
                                <Link key={o.id} href={o.course?.published ? `/cursos/${o.course.slug}` : `/cuenta/comprar/${o.slug}`} className="bg-white rounded-2xl p-6 border border-neutral-100 hover:border-primary transition-colors flex flex-col gap-2">
                                    <p className="text-xs font-bold uppercase tracking-wider text-secondary-dark">{KIND_LABEL[o.kind]}</p>
                                    <h3 className="text-lg font-bold text-neutral-900">{o.title}</h3>
                                    <p className="text-sm text-neutral-600">{o.summary}</p>
                                    <p className="mt-auto pt-2 flex items-center justify-between">
                                        <span className="font-bold text-primary">{formatSoles(o.price)} · <span className="font-normal text-neutral-500 text-sm">{durationLabel(o.durationDays)}</span></span>
                                        <ArrowRight className="w-4 h-4 text-primary" />
                                    </p>
                                </Link>
                            ))}
                        </div>
                    </section>
                )}

                {orders.length > 0 && (
                    <section>
                        <h2 className="text-xl font-bold text-neutral-900 mb-4">Mis pedidos de reproductores</h2>
                        <ul className="bg-white rounded-2xl border border-neutral-100 divide-y divide-neutral-100">
                            {orders.map((o) => (
                                <li key={o.id} className="p-4">
                                    <div className="flex flex-wrap justify-between gap-2">
                                        <p className="font-semibold text-neutral-900">{o.orderNumber} · {formatSoles(o.total)}</p>
                                        <span className={`text-sm font-semibold ${o.status === "CANCELLED" ? "text-red-700" : o.status === "PENDING" ? "text-amber-700" : "text-green-700"}`}>
                                            {o.status === "PENDING" ? "Por coordinar" : o.status === "CANCELLED" ? "Cancelado" : o.status === "DELIVERED" ? "Entregado" : o.status === "SHIPPED" ? "Enviado" : "Confirmado"}
                                        </span>
                                    </div>
                                    <p className="text-sm text-neutral-500">
                                        {formatDate(o.createdAt)} · {o.items.map((i) => `${(i.productSnapshot as { name?: string } | null)?.name ?? "Producto"}${i.quantity > 1 ? ` ×${i.quantity}` : ""}`).join(", ")}
                                    </p>
                                </li>
                            ))}
                        </ul>
                    </section>
                )}

                {payments.length > 0 && (
                    <section>
                        <h2 className="text-xl font-bold text-neutral-900 mb-4">Mis pagos</h2>
                        <ul className="bg-white rounded-2xl border border-neutral-100 divide-y divide-neutral-100">
                            {payments.map((p) => (
                                <li key={p.id} className="p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                                    <div>
                                        <p className="font-semibold text-neutral-900">{p.offering.title}</p>
                                        <p className="text-sm text-neutral-500">
                                            {formatDate(p.createdAt)} · {METHOD_LABEL[p.method]} · Op. {p.operationCode} · {formatSoles(p.amount)}
                                        </p>
                                        {p.status === "REJECTED" && p.reviewNote && <p className="text-sm text-red-700 mt-1">Motivo: {p.reviewNote}</p>}
                                    </div>
                                    <span
                                        className={`inline-flex items-center gap-1 text-sm font-semibold ${
                                            p.status === "APPROVED" ? "text-green-700" : p.status === "REJECTED" ? "text-red-700" : "text-amber-700"
                                        }`}
                                    >
                                        {p.status === "APPROVED" ? <CheckCircle2 className="w-4 h-4" /> : p.status === "REJECTED" ? <XCircle className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
                                        {PAYMENT_STATUS_LABEL[p.status]}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </section>
                )}

                <p className="text-sm text-neutral-500">
                    ¿Dudas con un pago?{" "}
                    <a href={waLink("Hola Granja Saosini, tengo una consulta sobre mi cuenta.")} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary">
                        Escríbenos por WhatsApp
                    </a>
                </p>
            </div>
        </div>
    );
}
