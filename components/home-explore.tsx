import { Fragment, type CSSProperties } from "react"
import Image, { type StaticImageData } from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { manualSections, type ManualTopic } from "@/lib/manual-sections"
import milling from "@/img/fraisage-conv1.jpg"
import turning from "@/img/tournage-conv1.jpg"

const processPhotos: Record<string, StaticImageData | string> = {
  "/fraisage/conventionnel": milling,
  "/tournage/conventionnel": turning,
  "/rectification": "/documents/rectification.jpeg",
  "/soudure": "/documents/soudure.jpg",
}

function TopicRow({ topic }: { topic: ManualTopic }) {
  const firstLink = topic.links[0]
  const photo = processPhotos[firstLink.href]
  const single = topic.links.length === 1
  const label = (
    <div className="flex min-w-0 items-center gap-4 sm:gap-6">
      {photo && <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-sm bg-secondary sm:h-16 sm:w-24"><Image src={photo} alt="" fill sizes="96px" className="object-cover" /></div>}
      <div className="min-w-0">
        <h3 className="text-pretty text-2xl font-medium leading-tight tracking-tight sm:text-3xl">{topic.title}</h3>
        <p className="mt-1 text-pretty text-sm leading-relaxed text-muted-foreground">{topic.summary}</p>
      </div>
    </div>
  )
  return (
    <li className="border-b border-border">
      {single ? (
        <Link href={firstLink.href} className="directory-row group">
          {label}
          <span className="directory-arrow"><ArrowUpRight className="size-5" aria-hidden="true" /></span>
        </Link>
      ) : (
        <div className="directory-row flex-wrap">
          {label}
          <div className="flex flex-wrap items-center gap-x-4 sm:gap-x-6">
            {topic.links.map((link) => <Link key={link.href} href={link.href} aria-label={`${topic.title} ${link.label}`} className="directory-link">{link.label}<ArrowUpRight className="size-4" aria-hidden="true" /></Link>)}
          </div>
        </div>
      )}
    </li>
  )
}

export function HomeExplore() {
  return (
    <section id="explorer" aria-labelledby="directory-title" className="scroll-mt-20 border-t border-border bg-paper text-ink">
      <div className="manual-container py-10 sm:py-12 lg:py-16">
        <fieldset className="min-w-0">
          <legend className="sr-only">Rubrique à afficher dans l’index</legend>
          <div className="index-grid">
            <h2 id="directory-title" className="index-title text-balance text-3xl font-medium tracking-[-0.05em] sm:text-4xl lg:text-5xl">Index du manuel</h2>
            {manualSections.map((section, index) => (
              <Fragment key={section.id}>
                <input id={`filtre-${section.id}`} type="radio" name="rubrique" defaultChecked={index === 0} aria-controls={`index-${section.id}`} className="directory-choice sr-only" />
                <label htmlFor={`filtre-${section.id}`} className="directory-filter" style={{ "--slot": index + 1 } as CSSProperties}>{section.label}</label>
                <ul id={`index-${section.id}`} aria-label={section.label} className="directory-list mt-6 border-t border-border sm:mt-8">
                  {section.topics.map((topic) => <TopicRow key={topic.title} topic={topic} />)}
                </ul>
              </Fragment>
            ))}
          </div>
        </fieldset>
      </div>
    </section>
  )
}
