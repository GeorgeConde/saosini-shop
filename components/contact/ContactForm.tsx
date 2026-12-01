"use client";

import { useState } from "react";
import { waLink } from "@/lib/site";

/** Composes a WhatsApp message from the form; nothing is stored server-side. */
export default function ContactForm() {
    const [form, setForm] = useState({ name: "", place: "", topic: "Comprar reproductores", message: "" });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        const text = `Hola Granja Saosini, soy ${form.name}${form.place ? ` (${form.place})` : ""}.\nTema: ${form.topic}\n\n${form.message}`;
        window.open(waLink(text), "_blank", "noopener,noreferrer");
    };

    const input = "w-full px-4 py-3 rounded-xl border border-neutral-200 bg-white text-neutral-900 focus:ring-2 focus:ring-primary outline-none transition";

    return (
        <form className="space-y-5" onSubmit={submit}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <label className="block">
                    <span className="block text-sm font-medium text-neutral-700 mb-2">Nombre</span>
                    <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={input} placeholder="Tu nombre" autoComplete="name" />
                </label>
                <label className="block">
                    <span className="block text-sm font-medium text-neutral-700 mb-2">Ciudad o distrito</span>
                    <input value={form.place} onChange={(e) => setForm({ ...form, place: e.target.value })} className={input} placeholder="Ej. Sicuani" autoComplete="address-level2" />
                </label>
            </div>
            <label className="block">
                <span className="block text-sm font-medium text-neutral-700 mb-2">¿En qué te ayudamos?</span>
                <select value={form.topic} onChange={(e) => setForm({ ...form, topic: e.target.value })} className={input}>
                    <option>Comprar reproductores</option>
                    <option>Visitar la granja</option>
                    <option>Asesoría técnica</option>
                    <option>Otro</option>
                </select>
            </label>
            <label className="block">
                <span className="block text-sm font-medium text-neutral-700 mb-2">Mensaje</span>
                <textarea rows={4} required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className={input} placeholder="Cuéntanos qué necesitas" />
            </label>
            <button type="submit" className="w-full bg-green-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-green-700 transition">
                Enviar por WhatsApp
            </button>
        </form>
    );
}
