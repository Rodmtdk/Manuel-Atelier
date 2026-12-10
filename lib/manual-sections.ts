export type ManualLink = { label: string; href: string }

export type ManualTopic = {
  title: string
  summary: string
  links: ManualLink[]
}

export type ManualSection = {
  id: string
  label: string
  topics: ManualTopic[]
}

export const manualSections: ManualSection[] = [
  {
    id: "procedes",
    label: "Procédés",
    topics: [
      { title: "Fraisage", summary: "Surfaces planes, rainures et poches.", links: [{ label: "Conventionnel", href: "/fraisage/conventionnel" }, { label: "CNC", href: "/fraisage/cnc" }] },
      { title: "Tournage", summary: "Pièces de révolution et filetages.", links: [{ label: "Conventionnel", href: "/tournage/conventionnel" }, { label: "CNC", href: "/tournage/cnc" }] },
      { title: "Rectification", summary: "Meules, tolérances et états de surface.", links: [{ label: "Rectification", href: "/rectification" }] },
      { title: "Soudure", summary: "Assemblages MIG/MAG, TIG et MMA.", links: [{ label: "Soudure", href: "/soudure" }] },
    ],
  },
  {
    id: "references",
    label: "Références",
    topics: [
      { title: "Matériaux", summary: "Nuances, traitements et usinabilité.", links: [{ label: "Matériaux", href: "/materiaux" }] },
      { title: "Résistance des matériaux", summary: "Traction, compression, flexion et torsion.", links: [{ label: "Résistance des matériaux", href: "/rdm" }] },
      { title: "CAO / FAO", summary: "Du modèle numérique au parcours d’outil.", links: [{ label: "CAO / FAO", href: "/cao-fao" }] },
    ],
  },
  {
    id: "atelier",
    label: "En atelier",
    topics: [
      { title: "Guide de démarrage", summary: "Choisir ses outils et contrôler une pièce.", links: [{ label: "Guide de démarrage", href: "/demarrage" }] },
      { title: "Calculateurs d’atelier", summary: "Coupe, tolérances, filetages, serrage et masse des barres.", links: [{ label: "Calculateurs d’atelier", href: "/calculateur" }] },
      { title: "Sécurité", summary: "Protections, précautions et premiers secours.", links: [{ label: "Sécurité", href: "/securite" }] },
    ],
  },
]

export function linksForSection(section: ManualSection): ManualLink[] {
  return section.topics.flatMap((topic) => topic.links.map((link) => ({
    href: link.href,
    label: topic.links.length === 1 ? topic.title : `${topic.title} ${link.label === "CNC" ? link.label : link.label.toLocaleLowerCase("fr")}`,
  })))
}
