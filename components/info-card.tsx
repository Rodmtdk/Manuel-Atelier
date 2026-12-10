"use client"

import { cn } from "@/lib/utils"
import type { ReactNode } from "react"

interface InfoCardProps {
  title: string
  items?: string[]
  children?: ReactNode
  variant?: "default" | "accent"
  className?: string
}

export function InfoCard({
  title,
  items,
  children,
  variant = "default",
  className,
}: InfoCardProps) {
  const renderItems = () => {
    if (!items || !Array.isArray(items) || items.length === 0) {
      return null
    }
    
    return (
      <ul className="flex flex-col gap-2.5">
        {items.map((item, i) => (
          <li
            key={i}
            className="flex items-start gap-2 text-sm leading-relaxed text-muted-foreground"
          >
            <span
              className={cn(
                "mt-1.5 h-1.5 w-1.5 shrink-0",
                variant === "accent" ? "bg-accent" : "bg-primary"
              )}
            />
            {item}
          </li>
        ))}
      </ul>
    )
  }

  const renderChildren = () => {
    if (items && Array.isArray(items) && items.length > 0) {
      return null
    }
    if (!children) {
      return null
    }
    return (
      <div className="text-sm leading-relaxed text-muted-foreground">
        {children}
      </div>
    )
  }

  return (
    <div className={cn("rounded-xl border border-border bg-card p-6 text-card-foreground shadow-sm sm:p-7", className)}>
      <h3 className="mb-4 text-lg font-bold tracking-tight text-card-foreground">
        {title}
      </h3>
      {renderItems()}
      {renderChildren()}
    </div>
  )
}
