"use client";

export function NumberField({
    label,
    value,
    onChange,
    suffix,
    step = 1,
    min = 0,
    hint,
}: {
    label: string;
    value: number;
    onChange: (v: number) => void;
    suffix?: string;
    step?: number;
    min?: number;
    hint?: string;
}) {
    return (
        <label className="block">
            <span className="block text-sm font-semibold text-neutral-700 mb-1">{label}</span>
            <span className="flex items-center rounded-xl border border-neutral-300 bg-white focus-within:ring-2 focus-within:ring-primary">
                <input
                    type="number"
                    inputMode="decimal"
                    min={min}
                    step={step}
                    value={Number.isFinite(value) ? value : ""}
                    onChange={(e) => onChange(e.target.value === "" ? 0 : Number(e.target.value))}
                    className="w-full rounded-xl px-3 py-2.5 text-neutral-900 bg-transparent outline-none"
                />
                {suffix && <span className="pr-3 text-sm text-neutral-500 whitespace-nowrap">{suffix}</span>}
            </span>
            {hint && <span className="block text-xs text-neutral-500 mt-1">{hint}</span>}
        </label>
    );
}

export function Stat({ label, value, sub, highlight = false }: { label: string; value: string; sub?: string; highlight?: boolean }) {
    return (
        <div className={`rounded-2xl p-5 ${highlight ? "bg-primary text-white" : "bg-white border border-neutral-100"}`}>
            <p className={`text-xs font-bold uppercase tracking-wider ${highlight ? "text-white/80" : "text-neutral-500"}`}>{label}</p>
            <p className={`text-2xl md:text-3xl font-bold mt-1 ${highlight ? "text-white" : "text-neutral-900"}`}>{value}</p>
            {sub && <p className={`text-sm mt-1 ${highlight ? "text-white/80" : "text-neutral-500"}`}>{sub}</p>}
        </div>
    );
}

export const fmt = (n: number, digits = 0) => n.toLocaleString("es-PE", { minimumFractionDigits: digits, maximumFractionDigits: digits });
export const soles = (n: number) => `S/ ${fmt(n, 2)}`;
