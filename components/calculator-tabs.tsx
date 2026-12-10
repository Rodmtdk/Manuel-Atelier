"use client"

import { Suspense, useRef, useState } from "react"
import { useSearchParams } from "next/navigation"
import { Wrench, Settings, Disc, Ruler, Nut, Gauge, Weight } from "lucide-react"
import { TolerancesCalc } from "@/components/calc-tolerances"
import { FiletagesCalc } from "@/components/calc-filetages"
import { SerrageCalc } from "@/components/calc-serrage"
import { BarresCalc } from "@/components/calc-barres"
import { FraisageCalc } from "@/components/calc-fraisage"
import { TournageCalc } from "@/components/calc-tournage"
import { RectificationCalc } from "@/components/calc-rectification"

const tabs = [
  { id: "tournage", label: "Tournage", group: "Coupe", icon: Settings, panel: TournageCalc },
  { id: "fraisage", label: "Fraisage", group: "Coupe", icon: Wrench, panel: FraisageCalc },
  { id: "rectification", label: "Rectification", group: "Coupe", icon: Disc, panel: RectificationCalc },
  { id: "tolerances", label: "Tolérances", group: "Références", icon: Ruler, panel: TolerancesCalc },
  { id: "filetages", label: "Filetages", group: "Références", icon: Nut, panel: FiletagesCalc },
  { id: "serrage", label: "Couples de serrage", group: "Références", icon: Gauge, panel: SerrageCalc },
  { id: "barres", label: "Poids des barres", group: "Références", icon: Weight, panel: BarresCalc },
] as const

type TabId = (typeof tabs)[number]["id"]

function keyboardTab(key: string, index: number) {
  switch (key) {
    case "ArrowRight": return (index + 1) % tabs.length
    case "ArrowLeft": return (index + tabs.length - 1) % tabs.length
    case "Home": return 0
    case "End": return tabs.length - 1
    default: return null
  }
}

export function CalculatorTabs() {
  return <Suspense fallback={<ToolDeck requested={null} />}><LinkedToolDeck /></Suspense>
}

function LinkedToolDeck() {
  return <ToolDeck requested={useSearchParams().get("outil")} />
}

function ToolDeck({ requested }: { requested: string | null }) {
  const activeTab = tabs.find((tab) => tab.id === requested)?.id ?? "tournage"
  const buttons = useRef<(HTMLButtonElement | null)[]>([])
  const [opened, setOpened] = useState<readonly TabId[]>([activeTab])
  if (!opened.includes(activeTab)) setOpened([...opened, activeTab])
  function setActiveTab(id: TabId) {
    if (id === activeTab) return
    const url = new URL(window.location.href)
    url.searchParams.set("outil", id)
    url.hash = ""
    window.history.replaceState(null, "", url)
  }
  return (
    <div>
      <div role="tablist" aria-label="Choisir un calculateur" className="mb-5 border-b border-border pb-3">
        {(["Coupe", "Références"] as const).map((group) => (
          <div key={group} role="presentation" className="flex flex-col sm:flex-row sm:items-baseline">
            <span aria-hidden="true" className="manual-label py-1 text-muted-foreground sm:w-28 sm:shrink-0">{group}</span>
            <div role="presentation" className="flex min-w-0 flex-wrap gap-1">
              {tabs.map((tab, i) => tab.group === group && (
                <button
                  key={tab.id}
                  ref={(el) => { buttons.current[i] = el }}
                  id={`tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  aria-controls={`panel-${tab.id}`}
                  tabIndex={activeTab === tab.id ? 0 : -1}
                  onClick={() => setActiveTab(tab.id)}
                  onKeyDown={(event) => {
                    const next = keyboardTab(event.key, i)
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
        ))}
      </div>
      {tabs.map((t) => (
        <div
          key={t.id}
          id={`panel-${t.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${t.id}`}
          hidden={activeTab !== t.id}
        >
          {opened.includes(t.id) && <t.panel />}
        </div>
      ))}
    </div>
  )
}
