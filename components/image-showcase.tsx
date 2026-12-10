import Image from "next/image"
import { cn } from "@/lib/utils"

interface ImageShowcaseProps {
  src: string
  alt: string
  caption?: string
  className?: string
  priority?: boolean
  aspectRatio?: "video" | "square" | "wide" | "auto"
}

export function ImageShowcase({ src, alt, caption, className, priority = false, aspectRatio = "video" }: ImageShowcaseProps) {
  const aspectClasses = { video: "aspect-video", square: "aspect-square", wide: "aspect-[21/9]", auto: "min-h-64" }
  return (
    <figure className={cn("min-w-0", className)}>
      <div className={cn("relative w-full overflow-hidden rounded-sm bg-background text-ink", aspectClasses[aspectRatio])}>
        <Image src={src} alt={alt} fill className="object-contain" sizes="(max-width: 767px) 100vw, 50vw" priority={priority} />
      </div>
      {caption && <figcaption className="border-b border-border py-3 text-sm leading-relaxed text-muted-foreground">{caption}</figcaption>}
    </figure>
  )
}

interface ImageGridProps {
  images: { src: string; alt: string; caption?: string }[]
  columns?: 2 | 3
  className?: string
}

export function ImageGrid({ images, columns = 2, className }: ImageGridProps) {
  return (
    <div className={cn("grid gap-4", columns === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3", className)}>
      {images.map((img) => <ImageShowcase key={img.src} {...img} />)}
    </div>
  )
}
