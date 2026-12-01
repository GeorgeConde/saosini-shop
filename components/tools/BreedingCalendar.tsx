"use client";

import { useMemo, useState } from "react";
import { CalendarHeart, Baby, Scale, Repeat } from "lucide-react";
import { DEFAULTS, breedingCalendar } from "@/lib/tools/cuy-math";
import { NumberField, Stat, fmt } from "./Fields";

const toInput = (d: Date) => d.toISOString().slice(0, 10);
const long = (d: Date) => new Intl.DateTimeFormat("es-PE", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(d);

export default function BreedingCalendar() {
    const [date, setDate] = useState(toInput(new Date()));
    const [gestation, setGestation] = useState(DEFAULTS.gestationDays);
    const [weaning, setWeaning] = useState(DEFAULTS.weaningDays);
    const [fattening, setFattening] = useState(DEFAULTS.fatteningDays);

    const cal = useMemo(() => {
        const d = new Date(`${date}T00:00:00Z`);
        return Number.isNaN(d.getTime()) ? null : breedingCalendar(d, gestation, weaning, fattening);
    }, [date, gestation, weaning, fattening]);

    return (
        <div className="grid lg:grid-cols-[340px_1fr] gap-6">
            <div className="bg-white rounded-3xl p-6 border border-neutral-100 space-y-4 h-fit">
                <label className="block">
                    <span className="block text-sm font-semibold text-neutral-700 mb-1">Fecha de empadre</span>
                    <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-full rounded-xl border border-neutral-300 px-3 py-2.5 bg-white text-neutral-900" />
                </label>
                <NumberField label="Días de gestación" value={gestation} onChange={setGestation} suffix="días" hint="Promedio usado en nuestra granja: 67 días" />
                <NumberField label="Días al destete" value={weaning} onChange={setWeaning} suffix="días" />
                <NumberField label="Días de engorde" value={fattening} onChange={setFattening} suffix="días" />
            </div>

            {cal && (
                <div className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                        <Stat highlight label="Parto probable" value={long(cal.birth)} sub={`${gestation} días después del empadre`} />
                        <Stat label="Destete" value={long(cal.weaning)} sub={`${weaning} días después del parto`} />
                        <Stat label="Listos para venta" value={long(cal.market)} sub={`Tras ${fattening} días de engorde`} />
                        <Stat label="Partos por año" value={fmt(cal.partosPerYear, 1)} sub="Con empadre continuo (posparto)" />
                    </div>
                    <div className="bg-white rounded-3xl p-6 border border-neutral-100">
                        <h3 className="font-bold text-neutral-900 flex items-center gap-2"><Repeat className="w-5 h-5 text-primary" /> Próximos partos con empadre continuo</h3>
                        <ul className="mt-3 space-y-2 text-neutral-700">
                            {cal.nextBirths.map((d, i) => (
                                <li key={i} className="flex items-center gap-2"><CalendarHeart className="w-4 h-4 text-secondary" /> Parto {i + 2}: {long(d)}</li>
                            ))}
                        </ul>
                    </div>
                    <p className="text-sm text-neutral-500 flex gap-4 flex-wrap">
                        <span className="flex items-center gap-1"><Baby className="w-4 h-4" /> La gestación del cuy varía; usa la fecha como referencia y prepara la poza unos días antes.</span>
                        <span className="flex items-center gap-1"><Scale className="w-4 h-4" /> Pesa a las crías al destete para seleccionar reproductores.</span>
                    </p>
                </div>
            )}
        </div>
    );
}
