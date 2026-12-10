"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { BookOpen, Calculator, List } from "lucide-react"

const shortcuts = [
  { label: "Index", href: "/#explorer", icon: List },
  { label: "Débuter", href: "/demarrage", icon: BookOpen },
  { label: "Calculer", href: "/calculateur", icon: Calculator },
]

export function QuickActions() {
  const pathname = usePathname()
  return (
    <nav aria-label="Accès rapides" className="mobile-shortcuts fixed inset-x-0 bottom-0 z-40 flex items-center justify-around border-t border-border bg-paper text-ink md:hidden">
      {shortcuts.map(({ label, href, icon: Icon }) => <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} className="flex min-h-14 flex-1 items-center justify-center gap-2 text-sm font-medium aria-[current=page]:text-accent hover:bg-secondary"><Icon className="size-4" aria-hidden="true" />{label}</Link>)}
    </nav>
  )
}
