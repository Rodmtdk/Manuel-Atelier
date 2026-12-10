import type { ReactNode } from "react"
import { Fold } from "@/components/calculator-ui"

export type Readout = { label: string; value: string; unit: string }
const millimetres = new Intl.NumberFormat("fr-FR", { minimumFractionDigits: 3, maximumFractionDigits: 9 })
export function limitReadings(minimum: number, maximum: number): Readout[] {
  return [
    { label: "Cote minimale", value: millimetres.format(minimum), unit: "mm" },
    { label: "Cote maximale", value: millimetres.format(maximum), unit: "mm" },
    { label: "Cote moyenne", value: millimetres.format((minimum + maximum) / 2), unit: "mm" },
  ]
}

export function ReferenceTool({ id, title, intro, children, legend, designation, rows, empty, note, referenceTitle, reference }: {
  id: string
  title: string
  intro: string
  children: ReactNode
  legend: string
  designation: string
  rows: Readout[]
  empty?: string
  note?: ReactNode
  referenceTitle: string
  reference: ReactNode
}) {
  return (
    <section aria-labelledby={`${id}-title`}>
      <div className="grid items-start gap-4 md:grid-cols-[minmax(0,1.35fr)_minmax(18rem,1fr)] lg:gap-6">
        <div className="min-w-0 rounded-lg border border-border bg-card p-4 text-card-foreground sm:p-6">
          <h2 id={`${id}-title`} className="text-balance text-2xl font-medium leading-tight tracking-tight">{title}</h2>
          <p className="mt-2 max-w-prose text-pretty text-sm leading-relaxed text-muted-foreground">{intro}</p>
          <div className="mt-5"><div className="flex flex-col gap-4">{children}</div></div>
        </div>
        <div id={`${id}-result`} role="status" aria-atomic="true" className="min-w-0 overflow-hidden rounded-lg border border-ink bg-card text-card-foreground">
          <div className="bg-ink px-5 py-4 text-paper">
            <p className="manual-label text-paper/80">{legend}</p>
            <h3 className="mt-1.5 break-words font-mono text-2xl font-medium leading-tight tracking-tight tabular-nums">{designation}</h3>
          </div>
          <div className="px-5">
            {rows.length ? (
              <dl className="divide-y divide-border">
                {rows.map((row) => (
                  <div key={row.label} className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 py-3">
                    <dt className="text-sm font-medium">{row.label}</dt>
                    <dd className="break-words font-mono text-xl font-semibold leading-tight tracking-tight tabular-nums">
                      {row.value}{" "}<span className="whitespace-nowrap font-sans text-sm font-normal tracking-normal text-muted-foreground">{row.unit}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            ) : <p className="py-4 text-sm leading-relaxed">{empty}</p>}
          </div>
          {note && <div className="border-t border-border bg-secondary px-5 py-3 text-sm leading-relaxed text-secondary-foreground">{note}</div>}
        </div>
      </div>
      <div className="mt-4"><Fold title={referenceTitle}>{reference}</Fold></div>
    </section>
  )
}
