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

export function ImageShowcase({
  src,
  alt,
  caption,
  className,
  priority = false,
  aspectRatio = "video",
}: ImageShowcaseProps) {
  const aspectClasses = {
    video: "aspect-video",
    square: "aspect-square",
    wide: "aspect-[21/9]",
    auto: "",
  }

  return (
    <figure
      className={cn(
        "overflow-hidden rounded-xl border border-border bg-card text-card-foreground",
        className
      )}
    >
      <div
        className={cn(
          "relative w-full overflow-hidden",
          aspectClasses[aspectRatio]
        )}
      >
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 800px"
          priority={priority}
        />
      </div>
      {caption && (
        <figcaption className="bg-card px-4 py-3 text-sm leading-relaxed text-muted-foreground">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}

interface ImageGridProps {
  images: {
    src: string
    alt: string
    caption?: string
  }[]
  columns?: 2 | 3
  className?: string
}

export function ImageGrid({ images, columns = 2, className }: ImageGridProps) {
  return (
    <div
      className={cn(
        "grid gap-4",
        columns === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3",
        className
      )}
    >
      {images.map((img, i) => (
        <ImageShowcase
          key={i}
          src={img.src}
          alt={img.alt}
          caption={img.caption}
        />
      ))}
    </div>
  )
}
