import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import prisma from "@/lib/prisma";
import { getSessionUser, hasAccess } from "@/lib/access";
import { KIND_LABEL, durationLabel, formatSoles } from "@/lib/offerings";
import { PAYMENT_INFO } from "@/lib/site";
import PaymentForm from "@/components/account/PaymentForm";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Comprar acceso", robots: { index: false, follow: false } };

export default async function BuyPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const user = await getSessionUser();
    if (!user) redirect(`/login?callbackUrl=${encodeURIComponent(`/cuenta/comprar/${slug}`)}`);

    const offering = await prisma.offering.findFirst({ where: { slug, active: true } });
    if (!offering) notFound();

    const [owned, pending] = await Promise.all([
        hasAccess(user.id, slug),
        prisma.accessPayment.findFirst({ where: { userId: user.id, offeringId: offering.id, status: "PENDING" } }),
    ]);

    return (
        <div className="bg-neutral-50 min-h-screen">
            <div className="max-w-3xl mx-auto px-4 py-12 space-y-8">
                <Link href="/cuenta" className="inline-flex items-center gap-1 text-sm text-neutral-600 hover:text-neutral-900">
                    <ArrowLeft className="w-4 h-4" /> Mi cuenta
                </Link>

                <section className="bg-white rounded-3xl p-7 border border-neutral-100">
                    <p className="text-xs font-bold uppercase tracking-wider text-secondary-dark">{KIND_LABEL[offering.kind]}</p>
                    <h1 className="text-3xl font-display font-bold text-neutral-900 mt-1">{offering.title}</h1>
                    <p className="text-neutral-600 mt-3">{offering.summary}</p>
                    {offering.description && <p className="text-neutral-700 mt-4 whitespace-pre-line">{offering.description}</p>}
                    <p className="mt-6 text-3xl font-bold text-primary">{formatSoles(offering.price)}</p>
                    <p className="text-sm text-neutral-500">{durationLabel(offering.durationDays)}</p>
                </section>

                {owned && !offering.durationDays ? (
                    <p className="bg-green-50 border border-green-200 text-green-800 rounded-2xl p-5 flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5" /> Ya tienes acceso a este {KIND_LABEL[offering.kind].toLowerCase()}.
                    </p>
                ) : pending ? (
                    <p className="bg-amber-50 border border-amber-200 text-amber-900 rounded-2xl p-5">
                        Tu pago (operación {pending.operationCode}) está en revisión. Te activaremos el acceso apenas lo confirmemos; puedes ver su estado en{" "}
                        <Link href="/cuenta" className="font-semibold underline">Mi cuenta</Link>.
                    </p>
                ) : (
                    <section className="bg-white rounded-3xl p-7 border border-neutral-100 space-y-6">
                        <div>
                            <h2 className="text-xl font-bold text-neutral-900">1. Paga {formatSoles(offering.price)}</h2>
                            <div className="grid sm:grid-cols-2 gap-3 mt-4">
                                {(["yape", "plin"] as const).map((k) => (
                                    <div key={k} className="rounded-2xl border border-neutral-200 p-4">
                                        <p className="font-bold text-neutral-900">{k === "yape" ? "Yape" : "Plin"}</p>
                                        <p className="text-2xl font-bold tracking-wide text-primary mt-1">{PAYMENT_INFO[k].number}</p>
                                        {PAYMENT_INFO[k].holder && <p className="text-sm text-neutral-600">A nombre de {PAYMENT_INFO[k].holder}</p>}
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-neutral-900 mb-4">2. Envía tu comprobante</h2>
                            <PaymentForm offeringId={offering.id} />
                        </div>
                    </section>
                )}
            </div>
        </div>
    );
}
