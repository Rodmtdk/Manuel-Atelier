import Link from "next/link"
import Image from "next/image"
import { InspectionFrame } from './inspection-frame'
import { cn } from "@/lib/utils"

interface PageHeaderProps {
  title: string
  subtitle?: string
  badge?: string
  backgroundImage?: string
}

export function PageHeader({ title, subtitle, badge, backgroundImage }: PageHeaderProps) {
  const [heading, ...qualifier] = title.split(" - ")

  return (
    <header className="border-b border-border bg-background text-ink">
      <div className={cn("guide-container guide-cover", backgroundImage && "guide-cover-illustrated")}>
        <div className="min-w-0">
          <nav aria-label="Fil d’Ariane" className="mb-5 font-mono text-sm leading-relaxed text-muted-foreground">
            <ol className="flex flex-wrap items-center gap-x-2">
              <li><Link href="/#explorer" className="underline-offset-4 hover:underline">Index du manuel</Link></li>
              {badge && <li aria-current="page"><span aria-hidden="true" className="mr-2">/</span>{badge}</li>}
            </ol>
          </nav>
          <h1 className="guide-title text-balance font-medium">{heading}{qualifier.length > 0 && <span className="mt-2 block text-2xl leading-tight tracking-tight sm:text-3xl">{qualifier.join(" – ")}</span>}</h1>
          {subtitle && <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground">{subtitle}</p>}
        </div>
        {backgroundImage && (
          <InspectionFrame className="guide-photo">
            <Image src={backgroundImage} alt="" fill sizes="(max-width: 767px) 100vw, (max-width: 1152px) 38vw, 420px" priority className="object-cover" />
          </InspectionFrame>
        )}
      </div>
    </header>
  )
}
