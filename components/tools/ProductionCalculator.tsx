"use client";

import { useMemo, useState } from "react";
import { DEFAULTS, herd } from "@/lib/tools/cuy-math";
import { NumberField, Stat, fmt } from "./Fields";

export default function ProductionCalculator() {
    const [d, setD] = useState({
        totalMothers: 50,
        totalMales: 7,
        pupsPerBirth: DEFAULTS.pupsPerBirth,
        gestationDays: DEFAULTS.gestationDays,
        weaningDays: DEFAULTS.weaningDays,
        fatteningDays: DEFAULTS.fatteningDays,
        birthMortalityPct: DEFAULTS.birthMortalityPct,
        lactationMortalityPct: DEFAULTS.lactationMortalityPct,
        fatteningMortalityPct: DEFAULTS.fatteningMortalityPct,
    });
    const set = (k: keyof typeof d) => (v: number) => setD((p) => ({ ...p, [k]: v }));
    const r = useMemo(() => herd(d), [d]);

    return (
        <div className="grid lg:grid-cols-[340px_1fr] gap-6">
            <div className="bg-white rounded-3xl p-6 border border-neutral-100 space-y-4 h-fit">
                <div className="grid grid-cols-2 gap-3">
                    <NumberField label="Madres" value={d.totalMothers} onChange={set("totalMothers")} suffix="cuyes" />
                    <NumberField label="Machos" value={d.totalMales} onChange={set("totalMales")} suffix="cuyes" hint="1 macho cada 7 hembras" />
                </div>
                <NumberField label="Crías por parto" value={d.pupsPerBirth} onChange={set("pupsPerBirth")} step={0.1} suffix="crías" />
                <div className="grid grid-cols-3 gap-3">
                    <NumberField label="Gestación" value={d.gestationDays} onChange={set("gestationDays")} suffix="d" />
                    <NumberField label="Destete" value={d.weaningDays} onChange={set("weaningDays")} suffix="d" />
                    <NumberField label="Engorde" value={d.fatteningDays} onChange={set("fatteningDays")} suffix="d" />
                </div>
                <p className="text-sm font-semibold text-neutral-700 pt-2">Mortalidad</p>
                <div className="grid grid-cols-3 gap-3">
                    <NumberField label="Al nacer" value={d.birthMortalityPct} onChange={set("birthMortalityPct")} suffix="%" />
                    <NumberField label="Lactancia" value={d.lactationMortalityPct} onChange={set("lactationMortalityPct")} suffix="%" />
                    <NumberField label="Engorde" value={d.fatteningMortalityPct} onChange={set("fatteningMortalityPct")} suffix="%" />
                </div>
            </div>

            <div className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                    <Stat highlight label="Cuyes para venta al año" value={fmt(r.perYear.market)} sub={`≈ ${fmt(r.perMonth.market)} por mes`} />
                    <Stat label="Partos al año" value={fmt(r.perYear.births)} sub={`${fmt(r.partosPerYear, 1)} partos por madre`} />
                    <Stat label="Crías destetadas al año" value={fmt(r.perYear.weaned)} sub={`${fmt(r.weanedPups, 2)} destetadas por parto`} />
                    <Stat label="Crías nacidas vivas al año" value={fmt(r.perYear.pupsBorn)} />
                </div>
                <div className="bg-white rounded-3xl p-6 border border-neutral-100">
                    <h3 className="font-bold text-neutral-900 mb-3">Población estable de tu granja</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                        {[
                            ["Reproductores", r.population.breeders],
                            ["Crías en lactancia", r.population.lactating],
                            ["En engorde", r.population.fattening],
                            ["Total", r.population.total],
                        ].map(([k, v]) => (
                            <div key={k as string} className="rounded-xl bg-neutral-50 p-3">
                                <p className="text-xl font-bold text-neutral-900">{fmt(v as number)}</p>
                                <p className="text-xs text-neutral-500">{k}</p>
                            </div>
                        ))}
                    </div>
                    <p className="text-xs text-neutral-500 mt-3">Te sirve para dimensionar pozas, jaulas y el consumo de alimento.</p>
                </div>
            </div>
        </div>
    );
}
