import { cn } from "@/lib/utils"

interface FactCardProps {
  fact: string
  className?: string
  variant?: "default" | "accent" | "highlight"
}

export function FactCard({ fact, className }: FactCardProps) {
  return (
    <details className={cn("group min-w-64 flex-1 snap-start rounded-2xl border border-border bg-paper p-4 text-ink", className)}>
      <summary className="cursor-pointer list-none marker:content-none [&::-webkit-details-marker]:hidden">
        <p className="line-clamp-3 text-sm font-semibold leading-relaxed group-open:line-clamp-none">{fact}</p>
        <span className="mt-3 inline-flex font-mono text-xs font-bold uppercase tracking-wider text-primary group-open:hidden">Suite</span>
      </summary>
    </details>
  )
}

export function FactStrip({ facts, className }: { facts: FactCardProps[]; className?: string }) {
  return (
    <div className={cn("flex snap-x gap-3 overflow-x-auto", className)}>
      {facts.map((fact, i) => (
        <FactCard key={i} {...fact} />
      ))}
    </div>
  )
}
