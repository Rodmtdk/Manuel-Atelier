import Image from "next/image"
import Link from "next/link"

export function HomeHero() {
  return (
    <section className="relative flex min-h-96 items-end overflow-hidden bg-ink text-paper md:min-h-[32rem]">
      <Image src="/images/atelier-precision.png" alt="Pièce métallique montée sur un tour de précision" fill priority className="object-cover object-[60%_center]" sizes="100vw" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/10" aria-hidden="true" />
      <div className="relative mx-auto flex w-full max-w-7xl flex-col items-start px-4 pb-12 pt-24 sm:px-8 lg:px-12">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-paper/80">Manuel d&apos;atelier</p>
        <h1 className="mt-4 max-w-3xl text-balance text-4xl font-bold leading-[1.05] tracking-[-0.04em] sm:text-6xl">Manuel d&apos;usinage</h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-paper/85">Fraisage, tournage, rectification, matériaux et calculs de coupe.</p>
        <div className="mt-6 flex flex-wrap gap-2">
          <Link href="#explorer" className="inline-flex min-h-12 items-center bg-paper px-4 font-mono text-xs font-bold uppercase tracking-wider text-ink">Voir les procédés</Link>
          <Link href="/demarrage" className="inline-flex min-h-12 items-center border border-paper/70 px-4 font-mono text-xs font-bold uppercase tracking-wider text-paper">Premiers réglages</Link>
        </div>
      </div>
    </section>
  )
}
