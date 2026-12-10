"use client"

import { useEffect, useRef, type ReactNode } from "react"
import { cn } from "@/lib/utils"

interface ContentSectionProps {
  title: string
  children: ReactNode
  className?: string
  id?: string
}

export function ContentSection({ title, children, className, id }: ContentSectionProps) {
  const detailsRef = useRef<HTMLDetailsElement>(null)
  const initiallyOpen = /sécurité|premiers secours/i.test(title)

  useEffect(() => {
    const details = detailsRef.current
    if (!details) return
    if (initiallyOpen) details.open = true
    if (!id) return
    const openFromHash = () => {
      if (window.location.hash === `#${id}`) details.open = true
    }
    openFromHash()
    window.addEventListener("hashchange", openFromHash)
    return () => window.removeEventListener("hashchange", openFromHash)
  }, [id, initiallyOpen])

  return (
    <section className={cn("chapter overflow-hidden rounded-2xl", className)}>
      <details ref={detailsRef} id={id} className="group h-full scroll-mt-24">
        <summary
          className="chapter-summary grid cursor-pointer list-none grid-cols-[3rem_1fr_auto] items-center gap-4 px-6 py-4 marker:content-none [&::-webkit-details-marker]:hidden"
          onClick={(event) => {
            event.preventDefault()
            if (detailsRef.current) detailsRef.current.open = !detailsRef.current.open
          }}
        >
          <span className="chapter-index font-mono text-2xl font-bold leading-none tracking-tight text-primary" aria-hidden="true" />
          <span className="text-balance text-lg font-bold leading-tight tracking-tight">{title}</span>
          <span className="inline-flex h-8 items-center font-mono text-xs font-bold uppercase tracking-wider text-primary">
            <span className="group-open:hidden">Ouvrir</span>
            <span className="hidden group-open:inline">Fermer</span>
          </span>
        </summary>
        <div className="chapter-body border-t border-border bg-paper px-6 py-6 text-ink">{children}</div>
      </details>
    </section>
  )
}
