"use client"

import { useState, useEffect, useRef } from "react"
import { ArrowUp, ChevronDown, X } from "lucide-react"
import { cn } from "@/lib/utils"

interface TocItem { id: string; label: string }
interface TableOfContentsProps { items: TocItem[]; className?: string }

export function TableOfContents({ items, className }: TableOfContentsProps) {
  const panel = useRef<HTMLDialogElement>(null)
  const [activeId, setActiveId] = useState("")
  const [progress, setProgress] = useState(0)
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting) setActiveId(entry.target.id)
    }, { rootMargin: "-112px 0px -55% 0px", threshold: 0 })
    for (const item of items) { const target = document.getElementById(item.id); if (target) observer.observe(target) }
    let frame = 0
    const measure = () => {
      frame = 0
      setShowTop(window.scrollY > 600)
      const length = document.documentElement.scrollHeight - window.innerHeight
      setProgress(length > 0 ? Math.max(0, Math.min(100, Math.round(window.scrollY / length * 100))) : 0)
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(measure) }
    measure()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => { observer.disconnect(); cancelAnimationFrame(frame); window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll) }
  }, [items])

  const current = items.find((item) => item.id === activeId)
  const close = () => panel.current?.close()

  return (
    <nav aria-label="Navigation dans la fiche" className={cn("sticky top-16 z-30 border-b border-border bg-paper text-ink", className)}>
      <div className="guide-container flex min-h-12 items-center justify-between gap-3">
        <button type="button" onClick={() => panel.current?.showModal()} aria-label="Ouvrir le sommaire" aria-controls="chapter-menu" aria-haspopup="dialog" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium">Sommaire <ChevronDown className="size-4" aria-hidden="true" /></button>
        {current && <span className="min-w-0 flex-1 truncate text-sm text-muted-foreground">{current.label}</span>}
        {showTop && <a href="#haut" className="icon-control" aria-label="Retour en haut"><ArrowUp aria-hidden="true" /></a>}
      </div>
      <progress max={100} value={progress} className="reading-progress" aria-label="Progression dans la page" />
      <dialog id="chapter-menu" ref={panel} className="manual-dialog" aria-labelledby="chapter-menu-title" onClick={(event) => { if (event.target === event.currentTarget) close() }}>
        <div className="dialog-surface">
          <div className="flex items-center justify-between border-b border-border px-4 py-2 sm:px-6">
            <h2 id="chapter-menu-title" className="manual-label">Sommaire de la fiche</h2>
            <button type="button" className="icon-control" onClick={close} aria-label="Fermer le sommaire"><X aria-hidden="true" /></button>
          </div>
          <ul className="px-4 py-2 sm:px-6">{items.map((item) => <li key={item.id} className="border-b border-border last:border-0"><a className="menu-link" href={`#${item.id}`} aria-current={activeId === item.id ? "location" : undefined} onClick={() => {
            close()
            const details = document.getElementById(item.id)?.closest("details")
            if (details) details.open = true
            setActiveId(item.id)
          }}>{item.label}</a></li>)}</ul>
        </div>
      </dialog>
    </nav>
  )
}
