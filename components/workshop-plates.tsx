import { InspectionFrame } from './inspection-frame'
import { Fragment } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import turning from "@/img/tournage-cnc.jpg"
import milling from "@/img/welcome-image.jpg"
import inspection from "@/img/mesure1.jpg"

const plates = [
  { image: turning, title: "Tournage CNC", alt: "Pièce cylindrique serrée dans le mandrin d’un tour, face à deux outils de coupe.", href: "/tournage/cnc" },
  { image: milling, title: "Fraisage CNC", alt: "Broche de fraisage au-dessus d’une roue métallique à denture hélicoïdale.", href: "/fraisage/cnc" },
  { image: inspection, title: "Métrologie", alt: "Pied à coulisse, pièces mécaniques et plan coté sur une table de contrôle.", href: "/demarrage#metrologie" },
]

export function WorkshopPlates() {
  return (
    <fieldset className="min-w-0">
      <legend className="sr-only">Choisir une planche photographique</legend>
      <div className="plate-viewer">
        {plates.map((plate, index) => (
          <Fragment key={plate.href}>
            <input type="radio" name="planche" id={`choix-planche-${index}`} aria-controls={`planche-${index}`} defaultChecked={index === 0} className="plate-choice sr-only" />
            <label htmlFor={`choix-planche-${index}`} className="plate-selector" style={{ gridColumn: index + 2 }}>
              <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <span className="sr-only">Planche {index + 1} sur {plates.length} : {plate.title}</span>
            </label>
            <figure id={`planche-${index}`} className="workshop-plate">
              <InspectionFrame className="col-span-full row-start-1 aspect-[3/2]" label={`PLANCHE / ${String(index + 1).padStart(2, '0')}`}>
                <Image src={plate.image} alt={plate.alt} fill sizes="(min-width: 1440px) 740px, (min-width: 768px) 55vw, 100vw" priority={index === 0} className="object-cover" />
              </InspectionFrame>
              <figcaption className="col-start-1 row-start-2 flex min-w-0 items-center">
                <Link href={plate.href} className="inline-flex min-h-11 items-center gap-1 text-sm font-medium underline-offset-4 hover:underline">{plate.title}<ArrowUpRight className="size-4" aria-hidden="true" /></Link>
              </figcaption>
            </figure>
          </Fragment>
        ))}
      </div>
    </fieldset>
  )
}
