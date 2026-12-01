"use client";

import { useEffect, useMemo, useState } from "react";
import { RotateCcw } from "lucide-react";
import { DEFAULTS, calculateAll, type CuyInputs } from "@/lib/tools/cuy-math";
import { NumberField, Stat, fmt, soles } from "./Fields";

const STORAGE_KEY = "saosini-costos-v1";

type FieldDef = [keyof CuyInputs, string, string?, number?];

const SECTIONS: { title: string; fields: FieldDef[] }[] = [
    {
        title: "1. Parámetros biológicos",
        fields: [
            ["totalMothers", "Total madres", "cuyes"],
            ["totalMales", "Total machos", "cuyes"],
            ["matingRatio", "Ratio de empadre", "H/M"],
            ["pupsPerBirth", "Crías por parto", "crías", 0.1],
            ["gestationDays", "Días de gestación", "días"],
            ["weaningDays", "Días al destete", "días"],
            ["fatteningDays", "Días de engorde", "días"],
            ["birthMortalityPct", "Mortalidad al nacimiento", "%", 0.5],
            ["lactationMortalityPct", "Mortalidad en lactancia", "%", 0.5],
            ["fatteningMortalityPct", "Mortalidad en engorde", "%", 0.5],
        ],
    },
    {
        title: "2. Alimentación",
        fields: [
            ["concentratePrice", "Precio saco de concentrado", "S/", 0.5],
            ["concentrateWeightKg", "Peso del saco", "kg"],
            ["foragePrice", "Precio atado de forraje", "S/", 0.1],
            ["forageWeightKg", "Peso del atado", "kg", 0.1],
            ["motherConcGrams", "Reproductores: concentrado", "g/día"],
            ["motherForageGrams", "Reproductores: forraje", "g/día"],
            ["pupConcGrams", "Crías: concentrado", "g/día"],
            ["pupForageGrams", "Crías: forraje", "g/día"],
            ["fatteningConcGrams", "Engorde: concentrado", "g/día"],
            ["fatteningForageGrams", "Engorde: forraje", "g/día"],
        ],
    },
    {
        title: "3. Costos fijos (mensuales e inversión)",
        fields: [
            ["monthlySalary", "Sueldo mano de obra", "S/ mes"],
            ["monthlyBiosecurity", "Bioseguridad y medicinas", "S/ mes"],
            ["monthlyBedding", "Viruta y mantenimiento", "S/ mes"],
            ["monthlyUtilities", "Servicios (agua/luz)", "S/ mes"],
            ["shedCost", "Costo del galpón", "S/"],
            ["shedYears", "Vida útil del galpón", "años"],
            ["equipmentCost", "Equipos (jaulas, etc.)", "S/"],
            ["equipmentYears", "Vida útil de equipos", "años"],
            ["replacementCost", "Costo por reproductora", "S/"],
            ["replacementLifeMonths", "Vida útil de reproductora", "meses"],
        ],
    },
    {
        title: "4. Venta",
        fields: [
            ["salePrice", "Precio de venta por cuy", "S/", 0.5],
            ["avgWeightKg", "Peso promedio de venta", "kg", 0.05],
        ],
    },
];

export default function CostCalculator() {
    const [d, setD] = useState<CuyInputs>(DEFAULTS);
    const [loaded, setLoaded] = useState(false);

    // Restore the last inputs (per browser) so the farmer can come back later.
    useEffect(() => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time hydration from storage
            if (saved) setD({ ...DEFAULTS, ...JSON.parse(saved) });
        } catch {}
        setLoaded(true);
    }, []);
    useEffect(() => {
        if (loaded) localStorage.setItem(STORAGE_KEY, JSON.stringify(d));
    }, [d, loaded]);

    const r = useMemo(() => calculateAll(d), [d]);
    const set = (k: keyof CuyInputs) => (v: number) => setD((p) => ({ ...p, [k]: v }));
    const hasPrices = d.concentratePrice > 0 || d.foragePrice > 0;

    return (
        <div className="grid xl:grid-cols-[1fr_420px] gap-6 items-start">
            <div className="space-y-5">
                {SECTIONS.map((s) => (
                    <section key={s.title} className="bg-white rounded-3xl p-6 border border-neutral-100">
                        <h2 className="font-bold text-neutral-900 mb-4">{s.title}</h2>
                        <div className="grid sm:grid-cols-2 gap-4">
                            {s.fields.map(([k, label, suffix, step]) => (
                                <NumberField key={k} label={label} value={d[k]} onChange={set(k)} suffix={suffix} step={step ?? 1} />
                            ))}
                        </div>
                    </section>
                ))}
                <button type="button" onClick={() => setD(DEFAULTS)} className="inline-flex items-center gap-2 text-sm text-neutral-600 hover:text-neutral-900">
                    <RotateCcw className="w-4 h-4" /> Restablecer valores de referencia
                </button>
            </div>

            <aside className="space-y-4 xl:sticky xl:top-24">
                {!hasPrices && (
                    <p className="bg-amber-50 border border-amber-200 text-amber-900 rounded-2xl p-4 text-sm">Ingresa el precio de tu concentrado y forraje para calcular tus costos.</p>
                )}
                <Stat highlight label="Costo de producir un cuy" value={soles(r.totalMarketCost)} sub={`${soles(r.costPerKg)} por kg · precio mínimo para no perder`} />
                <div className="grid grid-cols-2 gap-4">
                    <Stat label="Costo al destete" value={soles(r.weaningCost)} />
                    <Stat label="Producción anual" value={fmt(r.annualProduction)} sub="cuyes para venta" />
                    <Stat label="Ganancia por cuy" value={d.salePrice > 0 ? soles(r.profitPerUnit) : "—"} sub={d.salePrice > 0 ? `Margen ${fmt(r.profitMargin, 1)}%` : "Ingresa tu precio de venta"} />
                    <Stat label="Ganancia mensual" value={d.salePrice > 0 ? soles(r.monthlyProfit) : "—"} sub="Estimada" />
                </div>
                <div className="bg-white rounded-2xl p-5 border border-neutral-100">
                    <p className="text-xs font-bold uppercase tracking-wider text-neutral-500 mb-3">¿En qué se va tu costo?</p>
                    <div className="space-y-3">
                        {r.costDistribution.map((c) => (
                            <div key={c.name}>
                                <div className="flex justify-between text-sm"><span className="text-neutral-700">{c.name}</span><span className="font-semibold">{c.value}%</span></div>
                                <div className="h-2 rounded-full bg-neutral-100 mt-1 overflow-hidden"><div className="h-full bg-primary" style={{ width: `${Math.min(100, Math.max(0, c.value))}%` }} /></div>
                            </div>
                        ))}
                    </div>
                </div>
                <p className="text-xs text-neutral-500">
                    {fmt(r.herd.partosPerYear, 1)} partos por madre al año · {fmt(r.herd.weanedPups, 2)} crías destetadas por parto · población estable de {fmt(r.herd.population.total)} animales.
                </p>
            </aside>
        </div>
    );
}
