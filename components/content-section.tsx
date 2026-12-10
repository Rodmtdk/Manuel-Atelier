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
    <section id={id} className={cn("scroll-mt-24 border-b border-border py-14 md:py-20", className)}>
      <h2 className="mb-8 max-w-3xl text-balance text-3xl font-bold leading-tight tracking-tight text-foreground md:mb-10 md:text-4xl">
        {title}
      </h2>
      {children}
    </section>
  )
}
