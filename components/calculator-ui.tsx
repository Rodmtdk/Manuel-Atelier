import type { ReactNode } from "react"

export function NumberField({ id, label, unit, value, onChange, hint }: { id: string; label: string; unit: string; value: string; onChange: (value: string) => void; hint?: string }) {
  return <div className="min-w-0"><label htmlFor={id} className="mb-2 block text-sm font-semibold text-foreground">{label} <span className="font-normal text-muted-foreground">({unit})</span></label><input id={id} type="number" inputMode="decimal" min="0" step="any" value={value} onChange={(event) => onChange(event.target.value)} aria-describedby={hint ? `${id}-hint` : undefined} className="w-full rounded-lg border border-border bg-card px-4 py-3 text-base text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />{hint && <p id={`${id}-hint`} className="mt-2 text-xs leading-relaxed text-muted-foreground">{hint}</p>}</div>
}

export function Result({ label, value, unit }: { label: string; value: string; unit: string }) {
  return <div className="rounded-xl border border-border bg-card p-5 text-card-foreground shadow-sm"><p className="text-sm font-medium text-muted-foreground">{label}</p><p className="mt-3 font-mono text-2xl font-bold tracking-tight text-foreground">{value} <span className="font-sans text-sm font-medium text-muted-foreground">{unit}</span></p></div>
}

export function Notice({ children }: { children: ReactNode }) {
  return <div className="rounded-xl border border-border bg-secondary p-4 text-sm leading-relaxed text-secondary-foreground">{children}</div>
}

export function formatNumber(value: number, decimals = 0) {
  return new Intl.NumberFormat("fr-FR", { maximumFractionDigits: decimals }).format(value)
}

export function exportCsv(filename: string, rows: [string, string | number, string][]) {
  const escape = (value: string | number) => `"${String(value).replaceAll('"', '""')}"`
  const csv = [["Paramètre", "Valeur", "Unité"], ...rows].map((row) => row.map(escape).join(";")).join("\r\n")
  const url = URL.createObjectURL(new Blob(["\ufeff", csv], { type: "text/csv;charset=utf-8" }))
  const link = document.createElement("a")
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}

export function CalculatorActions({ onExport, onReset, canExport }: { onExport: () => void; onReset: () => void; canExport: boolean }) {
  return <div className="flex flex-wrap gap-3"><button type="button" onClick={onExport} disabled={!canExport} className="rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground disabled:cursor-not-allowed disabled:opacity-50">Exporter le réglage CSV</button><button type="button" onClick={onReset} className="rounded-lg border border-border bg-card px-5 py-3 text-sm font-semibold text-card-foreground hover:bg-secondary">Réinitialiser</button></div>
}
