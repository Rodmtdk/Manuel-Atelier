"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Search, ArrowRight, X } from "lucide-react"

interface SearchEntry {
  title: string
  description: string
  href: string
  category: string
  keywords: string[]
}

const searchIndex: SearchEntry[] = [
  // Accueil
  { title: "Accueil", description: "Page d'accueil du Manuel d'Atelier", href: "/", category: "Navigation", keywords: ["accueil", "home", "manuel", "atelier"] },
  { title: "Guide de démarrage", description: "Les bases de l'usinage : outils, matériaux, métrologie", href: "/demarrage", category: "Navigation", keywords: ["démarrage", "bases", "débutant", "introduction"] },

  // Fraisage
  { title: "Fraisage conventionnel", description: "Étaux, têtes de fraiseuse, outils, opposition/concordance, ébauche/finition", href: "/fraisage/conventionnel", category: "Fraisage", keywords: ["fraisage", "conventionnel", "étau", "tête", "opposition", "concordance", "ébauche", "finition", "dégauchissage"] },
  { title: "Fraisage CNC", description: "Programmation, codes G/M, 5 axes, usinage numérique", href: "/fraisage/cnc", category: "Fraisage", keywords: ["fraisage", "cnc", "numérique", "code g", "5 axes", "programmation", "fao"] },
  { title: "Étaux de fraisage", description: "Types d'étaux, dégauchissage au comparateur, bridage", href: "/fraisage/conventionnel#etaux-fraisage", category: "Fraisage", keywords: ["étau", "dégauchir", "comparateur", "bridage", "serrage"] },
  { title: "Opposition et concordance", description: "Fraisage en opposition vs en avalant (concordance)", href: "/fraisage/conventionnel#techniques-fraisage", category: "Fraisage", keywords: ["opposition", "concordance", "avalant", "sens", "coupe"] },
  { title: "Types de fraises", description: "1 taille, 2 tailles, 3 tailles, surfacer, forme", href: "/fraisage/conventionnel#types-fraises", category: "Fraisage", keywords: ["fraise", "1 taille", "2 tailles", "3 tailles", "surfacer", "forme", "rainure"] },

  // Tournage
  { title: "Tournage conventionnel", description: "Montages, mandrins, mors, outils, ébauche/finition, épaulement", href: "/tournage/conventionnel", category: "Tournage", keywords: ["tournage", "conventionnel", "mandrin", "mors", "épaulement", "cône", "filetage"] },
  { title: "Tournage CNC", description: "Tours numériques, tourelle, programmation ISO", href: "/tournage/cnc", category: "Tournage", keywords: ["tournage", "cnc", "numérique", "tourelle", "code g", "programmation"] },
  { title: "Types de montages", description: "En l'air, mixte, entre pointes, en pince, lunette", href: "/tournage/conventionnel#montages", category: "Tournage", keywords: ["montage", "en l'air", "mixte", "entre pointes", "pince", "lunette", "contre-pointe"] },
  { title: "Mandrins et mors", description: "2/3/4 mors, mors durs, mors doux, montage", href: "/tournage/conventionnel#mandrins-et-mors", category: "Tournage", keywords: ["mandrin", "mors", "durs", "doux", "serrage", "3 mors", "4 mors"] },
  { title: "Outils de tournage", description: "Charioter, dresser, aléser, fileter, tronçonner", href: "/tournage/conventionnel#classification-outils", category: "Tournage", keywords: ["outil", "charioter", "dresser", "aléser", "fileter", "tronçonner", "saigner", "moleter"] },
  { title: "Épaulement en tournage", description: "Réalisation d'un épaulement extérieur et intérieur", href: "/tournage/conventionnel#realiser-epaulement", category: "Tournage", keywords: ["épaulement", "chariotage", "dressage", "alésage"] },

  // Rectification
  { title: "Rectification", description: "Rectification plane, cylindrique et spiroconique, meules, dressage", href: "/rectification", category: "Rectification", keywords: ["rectification", "meule", "cylindrique", "plane", "dressage", "abrasif", "spiroconique"] },

  // CAO/FAO
  { title: "CAO/FAO", description: "Conception et Fabrication Assistées par Ordinateur, logiciels, parcours d'outils", href: "/cao-fao", category: "CAO/FAO", keywords: ["cao", "fao", "cam", "cad", "conception", "fabrication", "assistée", "ordinateur", "logiciel", "parcours", "3d"] },
  { title: "Logiciels CAO", description: "SolidWorks, Fusion 360, FreeCAD, AutoCAD pour la conception 3D", href: "/cao-fao#logiciels-cao", category: "CAO/FAO", keywords: ["solidworks", "fusion", "freecad", "autocad", "logiciel", "cao", "3d", "modélisation"] },
  { title: "Logiciels FAO", description: "Mastercam, Fusion 360, HSMWorks pour la génération de parcours d'outils", href: "/cao-fao#logiciels-fao", category: "CAO/FAO", keywords: ["mastercam", "fusion", "hsmworks", "fao", "parcours", "outil", "code g", "post-processeur"] },
  { title: "Formats de fichiers", description: "STEP, IGES, STL, DXF et autres formats d'échange CAO", href: "/cao-fao#formats", category: "CAO/FAO", keywords: ["step", "iges", "stl", "dxf", "dwg", "format", "fichier", "échange", "export", "import"] },

  // Calculateur
  { title: "Tolérances dimensionnelles", description: "Cotes minimale, maximale et moyenne des arbres et alésages", href: "/calculateur?outil=tolerances", category: "Calculateurs", keywords: ["tolérance", "ajustement", "H7", "h6", "g6", "ISO 286", "diamètre"] },
  { title: "Filetages métriques", description: "Diamètres limites des vis 6g et taraudages 6H, pas gros et fins", href: "/calculateur?outil=filetages", category: "Calculateurs", keywords: ["filetage", "écrou", "taraud", "pas", "sur flancs", "ISO 965", "M8"] },
  { title: "Couples de serrage", description: "Table de serrage par vis, classe de résistance et frottement", href: "/calculateur?outil=serrage", category: "Calculateurs", keywords: ["couple", "vis", "boulon", "clé dynamométrique", "8.8", "10.9", "12.9", "Nm"] },
  { title: "Poids des barres", description: "Masse d’une barre ou d’un lot selon le matériau, la section et la longueur", href: "/calculateur?outil=barres", category: "Calculateurs", keywords: ["poids", "masse", "kg", "tube", "rond", "carré", "plat", "hexagone", "densité", "acier", "aluminium"] },
  { title: "Calculateur de vitesses", description: "Calculer Vc, n, Vf, Ra, débit de copeaux", href: "/calculateur", category: "Outils", keywords: ["calculateur", "vitesse", "coupe", "avance", "rpm", "vc", "vf", "ra"] },

  // Résistance des Matériaux
  { title: "Résistance des Matériaux", description: "RDM : contraintes, déformations, flexion, torsion, cisaillement", href: "/rdm", category: "RDM", keywords: ["rdm", "résistance", "matériaux", "contrainte", "déformation", "flexion", "torsion"] },
  { title: "Traction et Compression", description: "Contraintes normales, allongement, loi de Hooke", href: "/rdm#traction-compression", category: "RDM", keywords: ["traction", "compression", "hooke", "allongement", "module young", "contrainte normale"] },
  { title: "Flexion", description: "Moment fléchissant, flèche, contraintes de flexion", href: "/rdm#flexion", category: "RDM", keywords: ["flexion", "moment", "fléchissant", "flèche", "poutre", "appui"] },
  { title: "Torsion", description: "Moment de torsion, contraintes tangentielles, angle de rotation", href: "/rdm#torsion", category: "RDM", keywords: ["torsion", "moment", "tangentielle", "arbre", "cisaillement"] },
  { title: "Cisaillement", description: "Contraintes de cisaillement, assemblages rivetés et boulonnés", href: "/rdm#cisaillement", category: "RDM", keywords: ["cisaillement", "rivet", "boulon", "assemblage", "contrainte tangentielle"] },

  // Soudure
  { title: "Soudure", description: "Techniques de soudage MIG, MAG, TIG, MMA, positions de soudure", href: "/soudure", category: "Soudure", keywords: ["soudure", "soudage", "mig", "mag", "tig", "mma", "arc", "electrode"] },
  { title: "Soudage MIG/MAG", description: "Soudage semi-automatique sous gaz protecteur", href: "/soudure#mig-mag", category: "Soudure", keywords: ["mig", "mag", "semi-automatique", "gaz", "fil", "gmaw"] },
  { title: "Soudage TIG", description: "Soudage à l'arc avec électrode tungstène et gaz inerte", href: "/soudure#tig", category: "Soudure", keywords: ["tig", "tungstène", "argon", "gtaw", "inox", "aluminium"] },
  { title: "Soudage MMA", description: "Soudage à l'arc avec électrode enrobée", href: "/soudure#mma", category: "Soudure", keywords: ["mma", "smaw", "électrode", "enrobée", "baguette", "arc"] },
  { title: "Positions de soudure", description: "PA, PB, PC, PD, PE, PF, PG selon ISO 6947", href: "/soudure#positions", category: "Soudure", keywords: ["position", "pa", "pb", "pc", "pd", "pe", "pf", "pg", "iso", "6947"] },

  // Matériaux et Traitements Thermiques
  { title: "Matériaux et Traitements", description: "Aciers, aluminiums, traitements thermiques, désignations", href: "/materiaux", category: "Matériaux", keywords: ["matériaux", "acier", "aluminium", "traitement", "thermique", "trempe", "revenu"] },
  { title: "Désignation des aciers", description: "Normes EN, AISI, nuances courantes S235, C45, 42CrMo4", href: "/materiaux#designation-aciers", category: "Matériaux", keywords: ["acier", "désignation", "en", "aisi", "s235", "c45", "42crmo4", "norme"] },
  { title: "Traitements thermiques", description: "Trempe, revenu, recuit, cémentation, nitruration", href: "/materiaux#traitements-thermiques", category: "Matériaux", keywords: ["trempe", "revenu", "recuit", "cémentation", "nitruration", "traitement", "thermique", "dureté"] },
  { title: "Aluminium et alliages", description: "Séries 1000 à 7000, propriétés et applications", href: "/materiaux#aluminium", category: "Matériaux", keywords: ["aluminium", "alliage", "2024", "6061", "7075", "série", "léger"] },

  // Sécurité
  { title: "Sécurité en atelier", description: "EPI, précautions machines, risques, premiers secours", href: "/securite", category: "Sécurité", keywords: ["sécurité", "epi", "protection", "lunettes", "gants", "risque", "accident"] },

  // Techniques spécifiques
  { title: "Vitesse de coupe (Vc)", description: "Formule Vc = π × D × N / 1000", href: "/calculateur", category: "Formules", keywords: ["vitesse de coupe", "vc", "formule", "pi", "diamètre"] },
  { title: "Avance par tour (f)", description: "Paramètre clé pour la qualité de surface (Ra)", href: "/calculateur", category: "Formules", keywords: ["avance", "tour", "f", "ra", "rugosité", "surface"] },
  { title: "Matériaux d'outils", description: "HSS, carbure, céramique, PCD, CBN, revêtements", href: "/demarrage", category: "Matériaux", keywords: ["hss", "carbure", "céramique", "pcd", "cbn", "tialn", "tin", "revêtement", "matériau"] },
  { title: "Lubrification", description: "Rôle du lubrifiant : refroidir, lubrifier, évacuer les copeaux", href: "/fraisage/conventionnel#ebauche-finition-fraisage", category: "Technique", keywords: ["lubrifiant", "arrosage", "huile", "coupe", "refroidissement"] },
]

function normalize(value: string): string {
  return value.toLocaleLowerCase("fr").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim()
}

export function SearchDialog() {
  const dialog = useRef<HTMLDialogElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState("")
  const router = useRouter()
  const words = normalize(query).split(" ").filter(Boolean)
  const results = words.length ? searchIndex.filter((entry) => {
    const text = normalize([entry.title, entry.category, entry.description, ...entry.keywords].join(" "))
    return words.every((word) => text.includes(word))
  }).slice(0, 8) : []

  const open = useCallback(() => {
    if (document.querySelector("dialog[open]")) return
    dialog.current?.showModal()
    input.current?.focus()
  }, [])
  const close = () => dialog.current?.close()

  useEffect(() => {
    const keydown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault()
        open()
      }
    }
    window.addEventListener("keydown", keydown)
    return () => window.removeEventListener("keydown", keydown)
  }, [open])

  return (
    <>
      <button type="button" aria-label="Rechercher" aria-keyshortcuts="Control+K Meta+K" aria-haspopup="dialog" aria-controls="manual-search" title="Rechercher (Ctrl ou ⌘ + K)" className="icon-control" onClick={open}><Search aria-hidden="true" /></button>
      <dialog id="manual-search" ref={dialog} aria-labelledby="search-title" className="manual-dialog" onClose={() => setQuery("")} onClick={(event) => { if (event.target === event.currentTarget) close() }}>
        <div className="dialog-surface">
          <div className="flex items-center justify-between px-4 pt-2 sm:px-6">
            <h2 id="search-title" className="manual-label">Recherche dans le manuel</h2>
            <button type="button" onClick={close} className="icon-control" aria-label="Fermer la recherche"><X aria-hidden="true" /></button>
          </div>
          <div className="px-4 pb-4 sm:px-6">
            <label className="sr-only" htmlFor="manual-query">Rechercher une fiche ou une technique</label>
            <input id="manual-query" ref={input} value={query} type="search" maxLength={160} autoComplete="off" placeholder="Une technique, un outil, une matière…" onChange={(event) => setQuery(event.target.value)} onKeyDown={(event) => {
              if (event.nativeEvent.isComposing || event.nativeEvent.keyCode === 229) return
              if (event.key === "Enter" && results[0]) { event.preventDefault(); close(); router.push(results[0].href) }
            }} className="min-h-12 w-full border-b border-ink bg-transparent text-base text-ink placeholder:text-muted-foreground" />
          </div>
          {words.length === 0 ? <p className="px-4 pb-6 text-sm text-muted-foreground sm:px-6">Par exemple : mandrin, fraisage CNC ou vitesse de coupe.</p> : (
            <>
              <p role="status" className="px-4 pb-2 font-mono text-sm text-muted-foreground sm:px-6">{results.length ? `${results.length} résultat${results.length > 1 ? "s" : ""} affiché${results.length > 1 ? "s" : ""}` : `Aucun résultat pour « ${query.trim()} »`}</p>
              <ul className="px-4 pb-4 sm:px-6">{results.map((entry) => <li key={entry.title} className="border-t border-border"><Link href={entry.href} onClick={close} className="flex min-h-12 items-center justify-between gap-4 py-3 text-sm font-medium text-ink underline-offset-4 hover:underline">{entry.title}<ArrowRight className="size-4 shrink-0" aria-hidden="true" /></Link></li>)}</ul>
            </>
          )}
        </div>
      </dialog>
    </>
  )
}
