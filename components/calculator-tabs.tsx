"use client"

import { useRef, useState } from "react"
import { Wrench, Settings, Disc } from "lucide-react"
import { FraisageCalc } from "@/components/calc-fraisage"
import { TournageCalc } from "@/components/calc-tournage"
import { RectificationCalc } from "@/components/calc-rectification"

const tabs = [
  { id: "tournage", label: "Tournage", icon: Settings },
  { id: "fraisage", label: "Fraisage", icon: Wrench },
  { id: "rectification", label: "Rectification", icon: Disc },
] as const

type TabId = (typeof tabs)[number]["id"]

export function CalculatorTabs() {
  const [activeTab, setActiveTab] = useState<TabId>("tournage")
  const buttons = useRef<(HTMLButtonElement | null)[]>([])
  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-border pb-4">
        <span className="manual-label text-muted-foreground">Procédé</span>
        <div role="tablist" aria-label="Choisir un procédé" className="flex min-w-0 flex-wrap gap-1">
          {tabs.map((tab, i) => (
            <button
              key={tab.id}
              ref={(el) => {
                buttons.current[i] = el
              }}
              id={`tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              aria-controls={`panel-${tab.id}`}
              tabIndex={activeTab === tab.id ? 0 : -1}
              onClick={() => setActiveTab(tab.id)}
              onKeyDown={(event) => {
                const next =
                  event.key === "ArrowRight"
                    ? (i + 1) % tabs.length
                    : event.key === "ArrowLeft"
                      ? (i + tabs.length - 1) % tabs.length
                      : event.key === "Home"
                        ? 0
                        : event.key === "End"
                          ? tabs.length - 1
                          : null
                if (next === null) return
                event.preventDefault()
                setActiveTab(tabs[next].id)
                buttons.current[next]?.focus()
              }}
              className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-3 text-sm font-semibold sm:px-4 ${activeTab === tab.id ? "bg-ink text-paper" : "text-muted-foreground hover:bg-ink/5 hover:text-ink"}`}
            >
              <tab.icon className="hidden size-4 sm:block" aria-hidden="true" />
              {tab.label}
            </button>
          ))}
        </div>
      </div>
      {tabs.map((t) => (
        <div
          key={t.id}
          id={`panel-${t.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${t.id}`}
          hidden={activeTab !== t.id}
        >
          {t.id === "tournage" ? (
            <TournageCalc />
          ) : t.id === "fraisage" ? (
            <FraisageCalc />
          ) : (
            <RectificationCalc />
          )}
        </div>
      ))}
    </div>
  )
}
