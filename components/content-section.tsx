"use client"

import { useEffect, useRef, type ReactNode } from "react"
import { Minus, Plus } from "lucide-react"
import { cn } from "@/lib/utils"

interface ContentSectionProps {
  title: string
  children: ReactNode
  className?: string
  id?: string
}

export function ContentSection({ title, children, className, id }: ContentSectionProps) {
  const details = useRef<HTMLDetailsElement>(null)
  const initiallyOpen = /sécurité|premiers secours/i.test(title)

  useEffect(() => {
    if (!id) return
    const openFromHash = () => {
      if (window.location.hash === `#${id}` && details.current) details.current.open = true
    }
    openFromHash()
    window.addEventListener("hashchange", openFromHash)
    return () => window.removeEventListener("hashchange", openFromHash)
  }, [id])

  return (
    <section className={cn("chapter min-w-0 border-b border-border bg-paper text-ink", className)}>
      <details ref={details} id={id} open={initiallyOpen || undefined} className="group scroll-mt-32">
        <summary className="grid min-h-16 cursor-pointer list-none grid-cols-[2ch_minmax(0,1fr)_auto] items-center gap-4 px-4 py-3 marker:content-none sm:gap-6 sm:px-6 [&::-webkit-details-marker]:hidden">
          <span className="chapter-index font-mono text-sm tabular-nums text-muted-foreground group-open:text-accent" aria-hidden="true" />
          <span className="text-pretty text-lg font-medium leading-tight tracking-tight sm:text-xl">{title}</span>
          <span aria-hidden="true"><Plus className="size-5 group-open:hidden" /><Minus className="hidden size-5 group-open:block" /></span>
        </summary>
        <div className="chapter-body border-t border-border px-4 py-6 sm:px-6">{children}</div>
      </details>
    </section>
  )
}
