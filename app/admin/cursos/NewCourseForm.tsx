"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Plus } from "lucide-react";
import { createCourse } from "@/lib/actions/admin-course";

export default function NewCourseForm() {
    const router = useRouter();
    const [pending, start] = useTransition();
    const [title, setTitle] = useState("");
    const [price, setPrice] = useState("");
    const [error, setError] = useState<string | null>(null);

    return (
        <form
            onSubmit={(e) => {
                e.preventDefault();
                start(async () => {
                    setError(null);
                    const r = await createCourse(title, Number(price));
                    if (!r.success) return setError(r.error);
                    router.push(`/admin/cursos/${r.id}`);
                });
            }}
            className="bg-white rounded-2xl p-5 ring-1 ring-neutral-200 flex flex-col md:flex-row gap-3 md:items-end"
        >
            <label className="flex-1">
                <span className="text-sm font-bold text-neutral-700">Título del nuevo curso</span>
                <input required value={title} onChange={(e) => setTitle(e.target.value)} className="w-full border border-neutral-300 rounded-xl px-3 py-2 text-sm" placeholder="Ej. Crianza tecnificada de cuyes desde cero" />
            </label>
            <label>
                <span className="text-sm font-bold text-neutral-700">Precio (S/)</span>
                <input required type="number" min="1" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} className="w-full md:w-32 border border-neutral-300 rounded-xl px-3 py-2 text-sm" />
            </label>
            <button disabled={pending} className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark disabled:opacity-50 text-white font-bold px-4 py-2.5 rounded-xl text-sm">
                <Plus className="w-4 h-4" /> Crear curso
            </button>
            {error && <p className="text-sm text-red-700">{error}</p>}
        </form>
    );
}
