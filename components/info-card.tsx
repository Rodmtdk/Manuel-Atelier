import type { ReactNode } from "react"
import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

type InfoCardProps = {
  title: string
  icon?: ReactNode
  variant?: "default" | "primary" | "accent"
  className?: string
} & ({ items: string[]; children?: never } | { children: ReactNode; items?: never })

const tones = {
  default: "bg-secondary text-secondary-foreground",
  primary: "bg-ink text-paper",
  accent: "bg-secondary text-accent",
}

export function InfoCard({ title, items, children, icon, variant = "default", className }: InfoCardProps) {
  const visible = items?.slice(0, 3) ?? []
  const hidden = items?.slice(3) ?? []
  return (
    <article className={cn("min-w-0 overflow-hidden rounded-md border border-border bg-card text-card-foreground", className)}>
      <header className={cn("flex items-center justify-between gap-3 px-4 py-3", tones[variant])}>
        <h3 className="text-balance text-base font-semibold leading-tight">{title}</h3>
        {icon && <span className="shrink-0" aria-hidden="true">{icon}</span>}
      </header>
      {items ? <ul className="flex flex-col gap-2 p-4">{visible.map((item) => <li key={item} className="text-sm leading-relaxed">{item}</li>)}</ul> : <div className="p-4 text-sm leading-relaxed">{children}</div>}
      {hidden.length > 0 && (
        <details className="group border-t border-border">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between px-4 py-3 text-sm font-medium marker:content-none [&::-webkit-details-marker]:hidden">
            {hidden.length} point{hidden.length > 1 ? "s" : ""} de plus
            <ChevronDown className="size-4 transition-transform group-open:rotate-180" aria-hidden="true" />
          </summary>
          <ul className="flex flex-col gap-3 px-4 pb-4">{hidden.map((item) => <li key={item} className="text-sm leading-relaxed">{item}</li>)}</ul>
        </details>
      )}
    </article>
  )
}
