import type { ReactNode } from "react"
import {
  ArrowDown,
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  ClipboardList,
  Download,
  RotateCcw,
} from "lucide-react"
import { isIntegerQuantity, readNumber, type Quantity, type RotationPlan } from "@/lib/machining"

export function formatNumber(value: number, decimals = 3) {
  return new Intl.NumberFormat("fr-FR", { maximumFractionDigits: decimals }).format(value)
}
export type CsvRow = [string, string | number, string]
export function exportCsv(filename: string, rows: CsvRow[]) {
  const escape = (value: string | number) => {
    const text =
      typeof value === "number"
        ? value.toLocaleString("fr-FR", { useGrouping: false, maximumFractionDigits: 6 })
        : value
    return `"${(/^[\s]*[=+\-@]/.test(text) ? "'" + text : text).replaceAll('"', '""')}"`
  }
  const csv = [["Paramètre", "Valeur", "Unité"], ...rows]
    .map((row) => row.map(escape).join(";"))
    .join("\r\n")
  const url = URL.createObjectURL(new Blob(["\ufeff", csv], { type: "text/csv;charset=utf-8" }))
  const link = document.createElement("a")
  link.href = url
  link.download = filename
  link.click()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export function NumberField({
  id,
  label,
  unit,
  value,
  onChange,
  kind,
  hint,
  issue,
  placeholder,
}: {
  id: string
  label: string
  unit: string
  value: string
  onChange: (v: string) => void
  kind: Quantity
  hint?: string
  issue?: string
  placeholder?: string
}) {
  const error = readNumber(value, kind).error || issue
  const integer = isIntegerQuantity(kind)
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold">
        {label}
        <span className="sr-only"> ({unit})</span>
      </label>
      <div
        className={`flex min-h-11 items-center overflow-hidden rounded-md border bg-card text-card-foreground focus-within:border-ink focus-within:ring-1 focus-within:ring-ink ${error ? "border-accent" : "border-border"}`}
      >
        <input
          id={id}
          type="text"
          inputMode={integer ? "numeric" : "decimal"}
          autoComplete="off"
          spellCheck={false}
          maxLength={32}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          aria-invalid={!!error}
          aria-describedby={
            [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined
          }
          className="min-w-0 flex-1 bg-transparent px-3 py-2 font-mono text-base text-foreground outline-none focus-visible:outline-none"
        />
        <span aria-hidden="true" className="pr-3 text-sm text-muted-foreground">
          {unit}
        </span>
      </div>
      {hint && (
        <p id={`${id}-hint`} className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm font-medium text-accent">
          {error}
        </p>
      )}
    </div>
  )
}

export function SelectField({
  id,
  label,
  value,
  onChange,
  children,
  hint,
}: {
  id: string
  label: string
  value: string
  onChange: (v: string) => void
  children: ReactNode
  hint?: string
}) {
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-describedby={hint ? `${id}-hint` : undefined}
        className="min-h-11 w-full min-w-0 truncate rounded-md border border-border bg-card px-2 py-2 text-base text-card-foreground"
      >
        {children}
      </select>
      {hint && (
        <p id={`${id}-hint`} className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
          {hint}
        </p>
      )}
    </div>
  )
}

export function Step({
  n,
  title,
  children,
  hint,
}: {
  n: string
  title: string
  children: ReactNode
  hint?: string
}) {
  return (
    <section className="border-b border-border pb-6">
      <div className="mb-5 flex items-baseline gap-3">
        <span aria-hidden="true" className="font-mono text-sm font-medium text-accent">
          {n} /
        </span>
        <h2 className="text-balance text-2xl font-medium leading-tight tracking-tight">{title}</h2>
      </div>
      {hint && <p className="mb-4 max-w-prose text-sm leading-relaxed text-muted-foreground">{hint}</p>}
      <div className="flex flex-col gap-4">{children}</div>
    </section>
  )
}
export function FieldGrid({ children }: { children: ReactNode }) {
  return <div className="grid gap-x-4 gap-y-4 sm:grid-cols-2">{children}</div>
}
export function Note({ children }: { children: ReactNode }) {
  return <p className="text-sm leading-relaxed text-muted-foreground">{children}</p>
}
export function Fold({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details className="group/fold border-b border-border">
      <summary className="flex min-h-12 list-none items-center justify-between gap-3 text-sm font-semibold marker:content-none [&::-webkit-details-marker]:hidden">
        {title}
        <ChevronDown
          aria-hidden="true"
          className="size-4 shrink-0 transition-transform group-open/fold:rotate-180"
        />
      </summary>
      <div className="flex flex-col gap-3 pb-4 text-sm leading-relaxed text-muted-foreground">
        {children}
      </div>
    </details>
  )
}
export function SourceLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="font-medium text-ink underline decoration-ink/35 underline-offset-4 hover:decoration-current"
    >
      {children}
      <ArrowUpRight className="ml-1 inline size-3.5" aria-hidden="true" />
      <span className="sr-only"> (nouvel onglet)</span>
    </a>
  )
}
export function ReferenceLine({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-start gap-2 rounded-md bg-secondary px-3 py-3 text-sm leading-relaxed text-secondary-foreground">
      <BookOpen aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
      <div className="min-w-0">{children}</div>
    </div>
  )
}

export function Workspace({
  prefix,
  children,
  sheet,
  references,
}: {
  prefix: string
  children: ReactNode
  sheet: ReactNode
  references: ReactNode
}) {
  return (
    <div>
      <a
        href={`#${prefix}-sheet`}
        className="mb-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline underline-offset-4 md:hidden"
      >
        Voir ma fiche
        <ArrowDown aria-hidden="true" className="size-4" />
      </a>
      <div className="grid items-start gap-x-6 gap-y-6 md:grid-cols-[minmax(0,1.5fr)_minmax(17rem,1fr)] lg:gap-x-10">
        <div className="min-w-0 rounded-lg border border-border bg-card p-4 text-card-foreground sm:p-6">
          <div className="flex flex-col gap-6">{children}</div>
          {references}
        </div>
        <aside
          id={`${prefix}-sheet`}
          tabIndex={-1}
          aria-label="Fiche de réglage"
          className="min-w-0 scroll-mt-20 self-start md:sticky md:top-20"
        >
          {sheet}
        </aside>
      </div>
    </div>
  )
}
export type Measure = { label: string; value: string }
export function SettingSheet({
  prefix,
  context,
  plan,
  metrics,
  primaryLabel,
  note,
  onReset,
  onExport,
}: {
  prefix: string
  context: string
  plan: RotationPlan
  metrics: Measure[]
  primaryLabel?: string
  note?: ReactNode
  onReset: () => void
  onExport: () => void
}) {
  const complete = plan.status === "complete",
    blocked = plan.status === "blocked"
  const displayed = plan.actual ?? plan.target
  const label = complete
    ? (primaryLabel ?? "Rotation retenue")
    : blocked
      ? "Aucun réglage retenu"
      : displayed === null
        ? "Rotation en attente"
        : "Cible indicative · non validée"
  const status = complete
    ? "Calcul complet"
    : blocked
      ? "À corriger"
      : displayed === null
        ? "À compléter"
        : "Simulation"
  return (
    <div className="overflow-hidden rounded-lg border border-ink bg-card text-card-foreground">
      <div className="bg-ink p-5 text-paper">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="flex items-center gap-2 font-mono text-sm uppercase tracking-wide">
            <ClipboardList aria-hidden="true" className="size-4" />
            Fiche de réglage
          </p>
          <span className="rounded-full border border-paper/40 px-2 py-0.5 text-sm">{status}</span>
        </div>
        <p className="mt-6 text-sm leading-relaxed text-paper/80">{label}</p>
        <p
          id={`${prefix}-rotation`}
          data-status={plan.status}
          className="mt-1 break-words font-mono text-4xl font-semibold leading-tight tracking-tighter tabular-nums lg:text-5xl"
        >
          {displayed === null ? "—" : formatNumber(displayed, 0)}{" "}
          <span className="whitespace-nowrap font-sans text-base font-normal tracking-normal text-paper/80">
            tr/min
          </span>
        </p>
        <p className="mt-3 border-t border-paper/25 pt-3 text-sm text-paper/85">{context}</p>
      </div>
      <div className="p-4 sm:p-5">
        <p
          className={`text-sm leading-relaxed ${blocked ? "font-semibold text-accent" : "text-foreground"}`}
        >
          {plan.message}
        </p>
        {plan.capped && !blocked && (
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{`La cible dépasse ${formatNumber(plan.ceiling!, 0)} tr/min (${plan.limiting}). Vérifiez que la vitesse de coupe réduite convient toujours à l’outil.`}</p>
        )}
        <dl className="my-4 divide-y divide-border border-y border-border text-sm">
          {metrics.map((m) => (
            <div
              key={m.label}
              className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 py-2"
            >
              <dt className="text-muted-foreground">{m.label}</dt>
              <dd className="font-mono font-semibold tabular-nums">{m.value}</dd>
            </div>
          ))}
        </dl>
        {plan.theoretical !== null && (
          <Fold title="Pourquoi cette rotation ?">
            <p>
              La formule donne <strong>{formatNumber(plan.theoretical, 2)} tr/min théoriques</strong> avant
              toute limite. Ce n’est pas une consigne à reporter sur la machine.
            </p>
            {plan.ceiling !== null && (
              <p>
                Le plus petit plafond connu est de <strong>{formatNumber(plan.ceiling, 0)} tr/min</strong> (
                {plan.limiting}).{" "}
                {plan.actual !== null
                  ? `La fiche utilise ${formatNumber(plan.actual, 0)} tr/min pour les calculs suivants.`
                  : "Aucune rotation de travail n’est validée pour l’instant."}
              </p>
            )}
          </Fold>
        )}
        {note && <div className="my-4 text-sm leading-relaxed text-muted-foreground">{note}</div>}
        <button
          type="button"
          disabled={!complete}
          onClick={() => {
            if (complete) onExport()
          }}
          className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-md bg-primary px-3 text-sm font-semibold text-primary-foreground disabled:cursor-not-allowed disabled:bg-secondary disabled:text-muted-foreground"
        >
          <Download aria-hidden="true" className="size-4" />
          Exporter la fiche CSV
        </button>
        <button
          type="button"
          onClick={onReset}
          className="mt-1 inline-flex min-h-11 w-full items-center justify-center gap-2 text-sm font-medium text-muted-foreground underline-offset-4 hover:text-ink hover:underline"
        >
          <RotateCcw aria-hidden="true" className="size-4" />
          Réinitialiser ce procédé
        </button>
      </div>
      <span
        className="sr-only"
        role="status"
        aria-atomic="true"
      >{`${status}. ${label} : ${displayed === null ? "non disponible" : `${displayed} tours par minute`}. ${plan.message}`}</span>
    </div>
  )
}
