"use client";

import { useMemo, useState } from "react";
import { DEFAULTS, feedNeeds } from "@/lib/tools/cuy-math";
import { NumberField, Stat, fmt } from "./Fields";

export default function FeedCalculator() {
    const [d, setD] = useState({ ...DEFAULTS, totalMothers: 50, totalMales: 7 });
    const set = (k: keyof typeof d) => (v: number) => setD((p) => ({ ...p, [k]: v }));
    const r = useMemo(() => feedNeeds(d), [d]);

    return (
        <div className="grid lg:grid-cols-[360px_1fr] gap-6">
            <div className="bg-white rounded-3xl p-6 border border-neutral-100 space-y-4 h-fit">
                <div className="grid grid-cols-2 gap-3">
                    <NumberField label="Madres" value={d.totalMothers} onChange={set("totalMothers")} suffix="cuyes" />
                    <NumberField label="Machos" value={d.totalMales} onChange={set("totalMales")} suffix="cuyes" />
                </div>
                <NumberField label="Peso del saco de concentrado" value={d.concentrateWeightKg} onChange={set("concentrateWeightKg")} suffix="kg" />
                <p className="text-sm font-semibold text-neutral-700 pt-2">Ración diaria por animal (gramos)</p>
                {[
                    ["Reproductores", "motherConcGrams", "motherForageGrams"],
                    ["Crías (lactancia)", "pupConcGrams", "pupForageGrams"],
                    ["Engorde", "fatteningConcGrams", "fatteningForageGrams"],
                ].map(([label, c, f]) => (
                    <div key={label} className="grid grid-cols-2 gap-3">
                        <NumberField label={`${label}: concentrado`} value={d[c as keyof typeof d] as number} onChange={set(c as keyof typeof d)} suffix="g" />
                        <NumberField label="Forraje" value={d[f as keyof typeof d] as number} onChange={set(f as keyof typeof d)} suffix="g" />
                    </div>
                ))}
                <p className="text-xs text-neutral-500">Raciones de referencia de nuestra granja; ajústalas a tu sistema de alimentación.</p>
            </div>

            <div className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                    <Stat highlight label="Concentrado al mes" value={`${fmt(r.monthly.concentrateKg)} kg`} sub={`≈ ${fmt(r.bagsPerMonth, 1)} sacos de ${fmt(d.concentrateWeightKg)} kg`} />
                    <Stat label="Forraje al mes" value={`${fmt(r.monthly.forageKg)} kg`} sub={`${fmt(r.daily.forageKg, 1)} kg por día`} />
                    <Stat label="Concentrado por día" value={`${fmt(r.daily.concentrateKg, 1)} kg`} />
                    <Stat label="Animales a alimentar" value={fmt(r.herd.population.total)} sub="Incluye crías y engorde en población estable" />
                </div>
            </div>
        </div>
    );
}
