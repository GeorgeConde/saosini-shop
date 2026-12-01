"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Plus } from "lucide-react";
import { saveOffering } from "@/lib/actions/admin-access";
import { KIND_LABEL, durationLabel } from "@/lib/offerings";

type Kind = "COURSE" | "TOOL" | "MEMBERSHIP";
type OfferingRow = {
    id: string;
    slug: string;
    kind: Kind;
    title: string;
    summary: string;
    description: string;
    price: number;
    durationDays: number | null;
    active: boolean;
    activeUsers: number;
};

const empty = { id: "", slug: "", kind: "COURSE" as Kind, title: "", summary: "", description: "", price: "", durationDays: "", active: false };
const field = "w-full border border-neutral-300 rounded-xl px-3 py-2 text-sm bg-white text-neutral-900";

const slugify = (s: string) =>
    s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "").slice(0, 80);

export default function OfferingsManager({ offerings }: { offerings: OfferingRow[] }) {
    const router = useRouter();
    const [pending, start] = useTransition();
    const [form, setForm] = useState<typeof empty | null>(null);
    const [error, setError] = useState<string | null>(null);

    const edit = (o: OfferingRow) =>
        setForm({ ...o, price: String(o.price), durationDays: o.durationDays ? String(o.durationDays) : "" });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!form) return;
        start(async () => {
            setError(null);
            const r = await saveOffering({ ...form, id: form.id || undefined });
            if (!r.success) return setError(r.error);
            setForm(null);
            router.refresh();
        });
    };

    return (
        <div className="space-y-6">
            {!form && (
                <button onClick={() => setForm({ ...empty })} className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold px-4 py-2.5 rounded-xl text-sm">
                    <Plus className="w-4 h-4" /> Nueva oferta
                </button>
            )}

            {form && (
                <form onSubmit={submit} className="bg-white rounded-2xl p-6 ring-1 ring-neutral-200 grid md:grid-cols-2 gap-4">
                    <label className="md:col-span-2">
                        <span className="text-sm font-bold text-neutral-700">Título</span>
                        <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value, slug: form.id ? form.slug : slugify(e.target.value) })} className={field} />
                    </label>
                    <label>
                        <span className="text-sm font-bold text-neutral-700">Slug (dirección)</span>
                        <input required value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} className={field} />
                    </label>
                    <label>
                        <span className="text-sm font-bold text-neutral-700">Tipo</span>
                        <select value={form.kind} onChange={(e) => setForm({ ...form, kind: e.target.value as Kind })} className={field}>
                            <option value="COURSE">Curso</option>
                            <option value="TOOL">Herramienta</option>
                            <option value="MEMBERSHIP">Membresía</option>
                        </select>
                    </label>
                    <label className="md:col-span-2">
                        <span className="text-sm font-bold text-neutral-700">Resumen (1–2 líneas)</span>
                        <input required value={form.summary} onChange={(e) => setForm({ ...form, summary: e.target.value })} className={field} />
                    </label>
                    <label className="md:col-span-2">
                        <span className="text-sm font-bold text-neutral-700">Descripción</span>
                        <textarea rows={4} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className={field} />
                    </label>
                    <label>
                        <span className="text-sm font-bold text-neutral-700">Precio (S/)</span>
                        <input required type="number" min="1" step="0.01" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className={field} />
                    </label>
                    <label>
                        <span className="text-sm font-bold text-neutral-700">Duración del acceso (días)</span>
                        <input type="number" min="1" value={form.durationDays} onChange={(e) => setForm({ ...form, durationDays: e.target.value })} className={field} placeholder="Vacío = de por vida" />
                    </label>
                    <label className="flex items-center gap-2 md:col-span-2">
                        <input type="checkbox" checked={form.active} onChange={(e) => setForm({ ...form, active: e.target.checked })} />
                        <span className="text-sm font-semibold text-neutral-800">Activa (se puede comprar)</span>
                    </label>
                    {error && <p className="md:col-span-2 text-sm text-red-700">{error}</p>}
                    <div className="md:col-span-2 flex gap-3">
                        <button disabled={pending} className="bg-primary hover:bg-primary-dark disabled:opacity-50 text-white font-bold px-5 py-2.5 rounded-xl text-sm">Guardar</button>
                        <button type="button" onClick={() => setForm(null)} className="text-sm text-neutral-600">Cancelar</button>
                    </div>
                </form>
            )}

            <ul className="bg-white rounded-2xl ring-1 ring-neutral-200 divide-y divide-neutral-100">
                {offerings.length === 0 && <li className="p-5 text-neutral-500">Aún no hay cursos ni herramientas.</li>}
                {offerings.map((o) => (
                    <li key={o.id} className="p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                        <div>
                            <p className="font-bold text-neutral-900">
                                {o.title}{" "}
                                <span className={`ml-2 text-xs font-semibold px-2 py-0.5 rounded-full ${o.active ? "bg-green-100 text-green-800" : "bg-neutral-100 text-neutral-600"}`}>
                                    {o.active ? "Activa" : "Inactiva"}
                                </span>
                            </p>
                            <p className="text-sm text-neutral-500">
                                {KIND_LABEL[o.kind]} · S/ {o.price.toFixed(2)} · {durationLabel(o.durationDays)} · {o.activeUsers} con acceso · /{o.slug}
                            </p>
                        </div>
                        <button onClick={() => edit(o)} className="text-sm font-semibold text-primary">Editar</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}
