import prisma from "@/lib/prisma";
import { activeEntitlementWhere } from "@/lib/access";
import OfferingsManager from "./OfferingsManager";

export const dynamic = "force-dynamic";

export default async function AdminOfferingsPage() {
    const offerings = await prisma.offering.findMany({
        orderBy: { createdAt: "desc" },
        include: { _count: { select: { entitlements: { where: activeEntitlementWhere() } } } },
    });

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-display font-bold text-neutral-900">Cursos y herramientas</h1>
                <p className="text-neutral-500 mt-1">
                    Todo lo que vendes como acceso. Crea una oferta, márcala como activa y el cliente podrá comprarla desde su cuenta en
                    <code className="mx-1 text-xs bg-neutral-100 px-1 rounded">/cuenta/comprar/&lt;slug&gt;</code>.
                </p>
            </div>
            <OfferingsManager
                offerings={offerings.map((o) => ({
                    id: o.id,
                    slug: o.slug,
                    kind: o.kind,
                    title: o.title,
                    summary: o.summary,
                    description: o.description ?? "",
                    price: Number(o.price),
                    durationDays: o.durationDays,
                    active: o.active,
                    activeUsers: o._count.entitlements,
                }))}
            />
        </div>
    );
}
