import prisma from "@/lib/prisma";
import { LEAD_INTERESTS } from "@/lib/leads";
import { formatDate } from "@/lib/offerings";
import ContactedToggle from "./ContactedToggle";

export const dynamic = "force-dynamic";

const waFor = (phone: string, interest: string) => {
    const digits = phone.replace(/\D/g, "");
    const intl = digits.length === 9 ? `51${digits}` : digits;
    const label = LEAD_INTERESTS[interest as keyof typeof LEAD_INTERESTS] ?? interest;
    return `https://wa.me/${intl}?text=${encodeURIComponent(`Hola, te escribimos de Granja Saosini. Nos pediste que te avisemos sobre ${label.toLowerCase()}.`)}`;
};

export default async function LeadsPage() {
    const leads = await prisma.lead.findMany({ orderBy: { createdAt: "desc" }, take: 300 });
    const pending = leads.filter((l) => !l.contactedAt);

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-display font-bold text-neutral-900">Interesados</h1>
                <p className="text-neutral-500 mt-1">
                    Personas que pidieron que les avises (formularios &quot;Avísame&quot;). {pending.length} por contactar.
                </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {Object.entries(LEAD_INTERESTS).map(([k, label]) => (
                    <div key={k} className="bg-white rounded-2xl p-4 ring-1 ring-neutral-200">
                        <p className="text-xs font-bold uppercase tracking-wider text-neutral-400">{label}</p>
                        <p className="text-2xl font-bold text-neutral-900">{pending.filter((l) => l.interest === k).length}</p>
                        <p className="text-xs text-neutral-400">por contactar</p>
                    </div>
                ))}
            </div>
            <ul className="bg-white rounded-2xl ring-1 ring-neutral-200 divide-y divide-neutral-100">
                {leads.length === 0 && <li className="p-5 text-neutral-500">Aún no hay interesados.</li>}
                {leads.map((l) => (
                    <li key={l.id} className={`p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3 ${l.contactedAt ? "opacity-60" : ""}`}>
                        <div className="text-sm">
                            <p className="font-bold text-neutral-900">
                                {l.name} · {l.phone}
                                {l.place ? <span className="font-normal text-neutral-500"> · {l.place}</span> : null}
                            </p>
                            <p className="text-neutral-500">
                                {LEAD_INTERESTS[l.interest as keyof typeof LEAD_INTERESTS] ?? l.interest} · {formatDate(l.createdAt)}
                                {l.source ? ` · desde ${l.source}` : ""}
                            </p>
                        </div>
                        <div className="flex items-center gap-4 text-sm">
                            <a href={waFor(l.phone, l.interest)} target="_blank" rel="noopener noreferrer" className="bg-green-600 hover:bg-green-700 text-white font-bold px-4 py-2 rounded-xl">
                                Escribir por WhatsApp
                            </a>
                            <ContactedToggle id={l.id} contacted={Boolean(l.contactedAt)} />
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}
