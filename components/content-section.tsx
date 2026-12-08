import { cn } from "@/lib/utils"

interface ContentSectionProps {
  title: string
  children: React.ReactNode
  className?: string
  id?: string
}

export function ContentSection({
  title,
  children,
  className,
  id,
}: ContentSectionProps) {
  return (
    <section id={id} className={cn("scroll-mt-24 border-b border-border py-12 md:py-16", className)}>
      <h2 className="mb-8 max-w-3xl text-balance text-2xl font-bold tracking-tight text-foreground md:text-3xl">
        {title}
      </h2>
      {children}
    </section>
  )
}
