import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

interface ContentSectionProps {
  title: string
  children: React.ReactNode
  className?: string
  id?: string
}

export function ContentSection({ title, children, className, id }: ContentSectionProps) {
  const initiallyOpen = /^(présentation|introduction)/i.test(title) || /sécurité|protection|premiers secours/i.test(title)

  return (
    <section className={cn("border-b border-border", className)}>
      <details open={initiallyOpen} className="group">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-6 text-left marker:content-none hover:text-primary [&::-webkit-details-marker]:hidden md:py-8">
          <span className="flex min-w-0 flex-col gap-2">
            <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Explorer le chapitre</span>
            <span role="heading" aria-level={2} className="text-balance text-2xl font-bold leading-tight tracking-tight sm:text-3xl">{title}</span>
          </span>
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors group-hover:border-primary group-hover:text-primary">
            <ChevronDown className="h-5 w-5 transition-transform duration-200 group-open:rotate-180" aria-hidden="true" />
          </span>
        </summary>
        <div id={id} className="scroll-mt-48 pb-12 md:pb-16">
          {children}
        </div>
      </details>
    </section>
  )
}
