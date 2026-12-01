export const KIND_LABEL = { COURSE: "Curso", TOOL: "Herramienta", MEMBERSHIP: "Membresía" } as const;
export const METHOD_LABEL = { YAPE: "Yape", PLIN: "Plin", TRANSFER: "Transferencia" } as const;
export const PAYMENT_STATUS_LABEL = { PENDING: "En revisión", APPROVED: "Aprobado", REJECTED: "Rechazado" } as const;

export const formatSoles = (n: number | string | { toString(): string }) =>
    `S/ ${Number(n.toString()).toLocaleString("es-PE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export const formatDate = (d: Date) =>
    new Intl.DateTimeFormat("es-PE", { day: "numeric", month: "long", year: "numeric", timeZone: "America/Lima" }).format(d);

export const durationLabel = (days: number | null) =>
    days == null ? "Acceso de por vida" : days % 365 === 0 ? `Acceso por ${days / 365} año${days / 365 > 1 ? "s" : ""}` : days % 30 === 0 ? `Acceso por ${days / 30} mes${days / 30 > 1 ? "es" : ""}` : `Acceso por ${days} días`;
