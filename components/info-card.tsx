"use client"

import { cn } from "@/lib/utils"
import { ChevronDown } from "lucide-react"

interface InfoCardProps {
  title: string
  items: string[]
  icon?: React.ReactNode
  variant?: "default" | "primary" | "accent"
  className?: string
}

export function InfoCard({ title, items, icon, variant = "default", className }: InfoCardProps) {
  const visible = items.slice(0, 3)
  const hidden = items.slice(3)
  const tones = {
    default: "bg-ink text-paper",
    primary: "bg-primary text-primary-foreground",
    accent: "bg-accent text-ink",
  }

  return (
    <article className={cn("overflow-hidden rounded-2xl border border-ink/10 bg-card text-card-foreground", className)}>
      <header className={cn("flex items-center justify-between gap-3 px-4 py-3", tones[variant])}>
        <h3 className="text-balance text-base font-bold leading-tight">{title}</h3>
        {icon && <span className="shrink-0" aria-hidden="true">{icon}</span>}
      </header>
      <ul className="flex flex-col gap-2 px-4 py-4">
        {visible.map((item) => (
          <li key={item} className="text-sm leading-relaxed text-foreground">{item}</li>
        ))}
      </ul>
      {hidden.length > 0 && (
        <details className="group border-t border-border">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between px-4 py-3 font-mono text-xs font-bold uppercase tracking-wider text-primary marker:content-none [&::-webkit-details-marker]:hidden">
            {hidden.length} point{hidden.length > 1 ? "s" : ""} de plus
            <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" aria-hidden="true" />
          </summary>
          <ul className="flex flex-col gap-3 px-4 pb-4">
            {hidden.map((item) => (
              <li key={item} className="text-sm leading-relaxed text-foreground">{item}</li>
            ))}
          </ul>
        </details>
      )}
    </article>
  )
}
