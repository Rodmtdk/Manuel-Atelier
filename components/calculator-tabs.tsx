"use client"

import { useState } from "react"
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
  return <div><div className="mb-8 flex gap-1 border-b border-border" aria-label="Choisir un procédé">{tabs.map((tab) => <button key={tab.id} type="button" onClick={() => setActiveTab(tab.id)} aria-pressed={activeTab === tab.id} className={`flex min-w-0 flex-1 items-center justify-center gap-2 border-b-4 px-1 py-4 text-xs font-bold transition-colors sm:px-4 sm:text-sm ${activeTab === tab.id ? "border-highlight text-foreground" : "border-transparent text-muted-foreground hover:bg-secondary hover:text-foreground"}`}><tab.icon className="h-4 w-4" aria-hidden="true" />{tab.label}</button>)}</div>{activeTab === "tournage" && <TournageCalc />}{activeTab === "fraisage" && <FraisageCalc />}{activeTab === "rectification" && <RectificationCalc />}</div>
}
