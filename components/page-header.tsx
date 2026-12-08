import Image from "next/image"

interface PageHeaderProps {
  title: string
  subtitle: string
  badge?: string
  backgroundImage?: string
}

export function PageHeader({
  title,
  subtitle,
  badge,
  backgroundImage,
}: PageHeaderProps) {
  return (
    <section className="border-b border-border bg-paper px-5 py-12 text-ink md:px-8 md:py-20">
      <div className={`mx-auto max-w-6xl ${backgroundImage ? "grid items-center gap-10 lg:grid-cols-[1fr_0.8fr] lg:gap-16" : ""}`}>
        <div>
          {badge && (
            <p className="mb-8 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em]">
              <span className="h-2 w-2 bg-highlight" aria-hidden="true" />
              {badge}
            </p>
          )}
          <h1 className="max-w-3xl text-balance text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            {subtitle}
          </p>
        </div>
        {backgroundImage && (
          <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
            <Image
              src={backgroundImage}
              alt=""
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 45vw"
              priority
            />
          </div>
        )}
      </div>
    </section>
  )
}
