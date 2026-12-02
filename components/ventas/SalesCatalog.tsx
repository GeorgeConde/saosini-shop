"use client";

import { useMemo, useState, useTransition } from "react";
import Image from "next/image";
import { Check, Minus, Plus, ShoppingBag, X, Scale, Tag, Loader2, Share2 } from "lucide-react";
import type { CommercialLot, EliteMale } from "@/lib/sales";
import { WHATSAPP_NUMBER } from "@/lib/site";
import { createSalesOrder } from "@/lib/actions/sales-order";

type SortKey = "jaula" | "precio" | "peso";

const soles = (n: number) => `S/ ${n.toLocaleString("es-PE", { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;

export default function SalesCatalog({
    token,
    elites,
    lots,
    prefill,
}: {
    token: string;
    elites: EliteMale[];
    lots: CommercialLot[];
    /** Name/phone of the signed-in customer, to skip typing them again. */
    prefill?: { name: string; phone: string };
}) {
    const [sort, setSort] = useState<SortKey>("jaula");
    const [selected, setSelected] = useState<Set<string>>(new Set());
    const [quantities, setQuantities] = useState<Record<string, number>>({});
    const [checkoutOpen, setCheckoutOpen] = useState(false);

    const available = elites.filter((e) => !e.sold && !e.reserved);
    const reserved = elites.filter((e) => !e.sold && e.reserved);
    const sold = elites.filter((e) => e.sold);

    const sortedAvailable = useMemo(() => {
        const list = [...available];
        if (sort === "precio") list.sort((a, b) => a.price - b.price);
        if (sort === "peso") list.sort((a, b) => (b.weightGrams ?? 0) - (a.weightGrams ?? 0));
        return list;
    }, [available, sort]);

    const toggleElite = (id: string) =>
        setSelected((prev) => {
            const next = new Set(prev);
            if (next.has(id)) next.delete(id);
            else next.add(id);
            return next;
        });

    const setQty = (lot: CommercialLot, qty: number) =>
        setQuantities((prev) => ({ ...prev, [lot.id]: Math.max(0, Math.min(qty, lot.stock)) }));

    const chosenElites = elites.filter((e) => selected.has(e.id));
    const chosenLots = lots.filter((l) => (quantities[l.id] ?? 0) > 0);
    const total =
        chosenElites.reduce((s, e) => s + e.price, 0) +
        chosenLots.reduce((s, l) => s + l.price * quantities[l.id], 0);
    const itemCount = chosenElites.length + chosenLots.reduce((s, l) => s + quantities[l.id], 0);

    return (
        <div className="pb-4">
            {/* ===== Machos Elite ===== */}
            <section className="max-w-6xl mx-auto px-4 pt-8">
                <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-5">
                    <div>
                        <p className="eyebrow">Selección individual</p>
                        <h2 className="mt-3 text-3xl md:text-4xl text-neutral-900">Machos Elite</h2>
                        <p className="text-neutral-500 text-sm">
                            Machos listos para empadre, seleccionados uno por uno. Toca una tarjeta para agregarlo a tu pedido.
                        </p>
                    </div>
                    {available.length > 1 && (
                        <label className="text-sm text-neutral-600 flex items-center gap-2">
                            Ordenar por
                            <select
                                value={sort}
                                onChange={(e) => setSort(e.target.value as SortKey)}
                                className="border border-neutral-200 rounded-lg px-2 py-1.5 bg-white"
                            >
                                <option value="jaula">Jaula</option>
                                <option value="precio">Menor precio</option>
                                <option value="peso">Mayor peso</option>
                            </select>
                        </label>
                    )}
                </div>

                {available.length === 0 && (
                    <p className="bg-white rounded-2xl p-6 text-center text-neutral-500 border border-neutral-100">
                        Por ahora no hay machos elite disponibles. Escríbenos para separar uno de la próxima selección.
                    </p>
                )}

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
                    {sortedAvailable.map((e) => (
                        <EliteCard key={e.id} token={token} elite={e} selected={selected.has(e.id)} onToggle={() => toggleElite(e.id)} />
                    ))}
                    {reserved.map((e) => (
                        <EliteCard key={e.id} token={token} elite={e} selected={false} />
                    ))}
                    {sold.map((e) => (
                        <EliteCard key={e.id} token={token} elite={e} selected={false} />
                    ))}
                </div>
            </section>

            {/* ===== Lotes comerciales ===== */}
            {lots.length > 0 && (
                <section className="max-w-6xl mx-auto px-4 pt-12">
                    <p className="eyebrow">Precio por unidad</p>
                    <h2 className="mt-3 text-3xl md:text-4xl text-neutral-900">Lotes Comerciales</h2>
                    <p className="text-neutral-500 text-sm mb-5">
                        Precio por unidad. Mira el video del corral de esta semana y elige cuántos quieres.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        {lots.map((lot) => {
                            const qty = quantities[lot.id] ?? 0;
                            return (
                                <div key={lot.id} className="bg-white rounded-2xl overflow-hidden border border-neutral-100 shadow-sm">
                                    {lot.videoUrl ? (
                                        <video
                                            src={lot.videoUrl}
                                            controls
                                            playsInline
                                            preload="metadata"
                                            className="w-full aspect-video bg-black"
                                        />
                                    ) : lot.images[0] ? (
                                        <div className="relative w-full aspect-video bg-neutral-100">
                                            <Image src={lot.images[0]} alt={lot.name} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
                                        </div>
                                    ) : null}
                                    <div className="p-5 space-y-3">
                                        <div className="flex items-start justify-between gap-3">
                                            <h3 className="font-bold text-lg text-neutral-900">{lot.name}</h3>
                                            <span className="shrink-0 font-bold text-primary text-lg">{soles(lot.price)} c/u</span>
                                        </div>
                                        <p className="text-sm text-neutral-500">{lot.description}</p>
                                        <div className="flex items-center justify-between pt-1">
                                            <span className={`text-sm font-medium ${lot.stock > 0 ? "text-neutral-600" : "text-red-600"}`}>
                                                {lot.stock > 0 ? `${lot.stock} disponibles` : "Agotado esta semana"}
                                            </span>
                                            {lot.stock > 0 && (
                                                <div className="flex items-center gap-1">
                                                    <button
                                                        onClick={() => setQty(lot, qty - 1)}
                                                        disabled={qty === 0}
                                                        aria-label="Quitar uno"
                                                        className="w-10 h-10 rounded-full border border-neutral-200 flex items-center justify-center disabled:opacity-30"
                                                    >
                                                        <Minus className="w-4 h-4" />
                                                    </button>
                                                    <input
                                                        type="number"
                                                        inputMode="numeric"
                                                        min={0}
                                                        max={lot.stock}
                                                        value={qty}
                                                        onChange={(e) => setQty(lot, Number(e.target.value) || 0)}
                                                        aria-label={`Cantidad de ${lot.name}`}
                                                        className="w-14 text-center font-bold text-lg text-neutral-900 bg-transparent border-0 focus:ring-0"
                                                    />
                                                    <button
                                                        onClick={() => setQty(lot, qty + 1)}
                                                        disabled={qty >= lot.stock}
                                                        aria-label="Agregar uno"
                                                        className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center disabled:opacity-30"
                                                    >
                                                        <Plus className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </section>
            )}

            {/* ===== Barra de pedido ===== */}
            {itemCount > 0 && !checkoutOpen && (
                <div className="fixed bottom-0 inset-x-0 z-40 bg-white border-t border-neutral-200 shadow-[0_-8px_24px_rgba(0,0,0,0.08)]">
                    <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
                        <div>
                            <p className="text-xs text-neutral-500">
                                {itemCount} {itemCount === 1 ? "reproductor" : "reproductores"}
                            </p>
                            <p className="text-xl font-bold text-neutral-900">{soles(total)}</p>
                        </div>
                        <button
                            onClick={() => setCheckoutOpen(true)}
                            className="bg-primary hover:bg-primary-light text-white font-semibold px-6 py-3 rounded-md flex items-center gap-2"
                        >
                            <ShoppingBag className="w-5 h-5" />
                            Ver mi pedido
                        </button>
                    </div>
                </div>
            )}

            {checkoutOpen && (
                <CheckoutSheet
                    token={token}
                    elites={chosenElites}
                    lots={chosenLots}
                    quantities={quantities}
                    total={total}
                    onClose={() => setCheckoutOpen(false)}
                    onRemoveElite={toggleElite}
                    prefill={prefill}
                />
            )}
        </div>
    );
}

function EliteCard({ token, elite, selected, onToggle }: { token: string; elite: EliteMale; selected: boolean; onToggle?: () => void }) {
    const status = elite.sold ? "sold" : elite.reserved ? "reserved" : "available";
    const selectable = status === "available" && Boolean(onToggle);
    const shareHref = `/v/${token}/m/${elite.id}`;

    return (
        <div className={`bg-white rounded-2xl overflow-hidden border transition-all ${selected ? "border-primary ring-2 ring-primary" : "border-neutral-100 hover:shadow-md"}`}>
            <button type="button" onClick={selectable ? onToggle : undefined} disabled={!selectable} aria-pressed={selected} aria-label={`Macho elite jaula ${elite.code}`} className="relative block w-full aspect-square bg-neutral-100 text-left">
                {elite.images[0] && (
                    <Image
                        src={elite.images[0]}
                        alt={`Macho elite jaula ${elite.code}`}
                        fill
                        className={`object-cover ${status !== "available" ? "grayscale opacity-60" : ""}`}
                        sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    />
                )}
                {status !== "available" && (
                    <span className="absolute inset-0 flex items-center justify-center">
                        <span className={`${status === "sold" ? "bg-red-600" : "bg-amber-500"} text-white font-bold tracking-widest px-4 py-1 rounded-md -rotate-12 shadow`}>
                            {status === "sold" ? "VENDIDO" : "RESERVADO"}
                        </span>
                    </span>
                )}
                {selected && (
                    <span className="absolute top-2 right-2 bg-primary text-white rounded-full p-1.5 shadow">
                        <Check className="w-4 h-4" />
                    </span>
                )}
                <span className="absolute top-2 left-2 bg-black/70 text-white text-xs font-bold px-2 py-1 rounded-md">Jaula {elite.code}</span>
            </button>
            <div className="p-3 space-y-2">
                <div className="flex items-center justify-between text-sm text-neutral-600">
                    <span className="flex items-center gap-1">
                        <Scale className="w-4 h-4" />
                        {elite.weightGrams ? `${elite.weightGrams.toLocaleString("es-PE")} g` : "—"}
                    </span>
                    <span className="flex items-center gap-1 font-bold text-neutral-900 text-base">
                        <Tag className="w-4 h-4 text-primary" />
                        {soles(elite.price)}
                    </span>
                </div>
                <div className="flex gap-2">
                    {selectable && (
                        <button type="button" onClick={onToggle} className={`flex-1 text-center text-sm font-semibold rounded-lg py-1.5 ${selected ? "bg-primary text-white" : "bg-primary/10 text-primary hover:bg-primary hover:text-white"}`}>
                            {selected ? "En tu pedido" : "Lo quiero"}
                        </button>
                    )}
                    {status === "reserved" && <p className="flex-1 text-center text-xs text-amber-700 py-1.5">Reservado por otro cliente</p>}
                    <a href={shareHref} aria-label={`Ver y compartir jaula ${elite.code}`} title="Ver y compartir" className="shrink-0 w-9 h-8 rounded-lg border border-neutral-200 flex items-center justify-center text-neutral-600 hover:text-primary">
                        <Share2 className="w-4 h-4" />
                    </a>
                </div>
            </div>
        </div>
    );
}

function CheckoutSheet({
    token,
    elites,
    lots,
    quantities,
    total,
    onClose,
    onRemoveElite,
    prefill,
}: {
    prefill?: { name: string; phone: string };
    token: string;
    elites: EliteMale[];
    lots: CommercialLot[];
    quantities: Record<string, number>;
    total: number;
    onClose: () => void;
    onRemoveElite: (id: string) => void;
}) {
    const [name, setName] = useState(prefill?.name ?? "");
    const [phone, setPhone] = useState(prefill?.phone ?? "");
    const [city, setCity] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [pending, startTransition] = useTransition();

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        startTransition(async () => {
            let result: Awaited<ReturnType<typeof createSalesOrder>>;
            try {
                result = await createSalesOrder({
                    token,
                    customerName: name,
                    customerPhone: phone,
                    city,
                    eliteIds: elites.map((x) => x.id),
                    lots: lots.map((l) => ({ id: l.id, quantity: quantities[l.id] })),
                });
            } catch {
                setError("No pudimos enviar tu pedido. Revisa tu conexión e inténtalo otra vez, o escríbenos por WhatsApp.");
                return;
            }
            if (!result.success) {
                setError(result.error);
                return;
            }
            // Same-tab navigation: a window.open after an await is blocked as a
            // popup on iOS Safari.
            window.location.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(result.message)}`;
        });
    };

    return (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-end sm:items-center justify-center" role="dialog" aria-modal="true">
            <div className="bg-white text-neutral-900 w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl max-h-[92vh] overflow-y-auto">
                <div className="flex items-center justify-between p-5 border-b border-neutral-100">
                    <h2 className="text-xl font-bold">Tu pedido</h2>
                    <button onClick={onClose} aria-label="Cerrar" className="p-2 rounded-full hover:bg-neutral-100">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <ul className="p-5 space-y-2 border-b border-neutral-100">
                    {elites.map((e) => (
                        <li key={e.id} className="flex items-center justify-between gap-3 text-sm">
                            <span>
                                Macho Elite – Jaula {e.code}
                                {e.weightGrams ? ` (${e.weightGrams} g)` : ""}
                            </span>
                            <span className="flex items-center gap-2 font-semibold">
                                {soles(e.price)}
                                <button onClick={() => onRemoveElite(e.id)} aria-label={`Quitar jaula ${e.code}`} className="text-neutral-400 hover:text-red-600">
                                    <X className="w-4 h-4" />
                                </button>
                            </span>
                        </li>
                    ))}
                    {lots.map((l) => (
                        <li key={l.id} className="flex items-center justify-between gap-3 text-sm">
                            <span>
                                {l.name} x{quantities[l.id]}
                            </span>
                            <span className="font-semibold">{soles(l.price * quantities[l.id])}</span>
                        </li>
                    ))}
                    <li className="flex items-center justify-between pt-2 text-lg font-bold">
                        <span>Total</span>
                        <span>{soles(total)}</span>
                    </li>
                    <li className="text-xs text-neutral-500">El envío y la forma de pago se coordinan por WhatsApp.</li>
                </ul>

                <form onSubmit={submit} className="p-5 space-y-3">
                    <input
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Tu nombre"
                        autoComplete="name"
                        className="w-full border border-neutral-200 rounded-xl px-4 py-3 bg-white text-neutral-900"
                    />
                    <input
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Tu número de WhatsApp"
                        type="tel"
                        autoComplete="tel"
                        className="w-full border border-neutral-200 rounded-xl px-4 py-3 bg-white text-neutral-900"
                    />
                    <input
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="Ciudad o distrito de entrega"
                        autoComplete="address-level2"
                        className="w-full border border-neutral-200 rounded-xl px-4 py-3 bg-white text-neutral-900"
                    />
                    {error && <p className="text-sm text-red-600">{error}</p>}
                    <button
                        type="submit"
                        disabled={pending || (elites.length === 0 && lots.length === 0)}
                        className="w-full bg-green-600 hover:bg-green-700 disabled:opacity-50 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2"
                    >
                        {pending ? <Loader2 className="w-5 h-5 animate-spin" /> : null}
                        Enviar pedido por WhatsApp
                    </button>
                </form>
            </div>
        </div>
    );
}
