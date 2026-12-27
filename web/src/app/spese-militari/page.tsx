import type { Metadata } from "next";
import Aggiornato from "@/components/Aggiornato";
import DifesaClient from "./DifesaClient";
import { FAQ_IT, FONTI_DIFESA } from "./dati";
import { articleLd, FONTI } from "@/lib/jsonld";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.cuentas-clara.com";

// Il titolo usa le parole cercate e promette la tabella: la cifra NON si dà qui.
const TITLE = "Spese militari Italia 2026: tabella anno per anno e % PIL";
const DESC = "Quanto spende l'Italia per la difesa dal 2014 al 2026: miliardi di euro e % del PIL, dati NATO. Quanto va in armi e in stipendi, e cosa prevede la manovra 2027.";

// Versione ITALIANA. Le ricerche vere (suggerimenti di Google, ottobre 2026):
// "spese militari italia 2026", "spesa militare italia pil", "ultimi 10 anni",
// "quanto spende l'italia per la difesa all'anno", "5% pil difesa italia".
export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords: [
    "spese militari italia",
    "spesa militare italia pil",
    "quanto spende l'italia per la difesa",
    "spese militari italia ultimi 10 anni",
    "spese difesa italia 2026",
    "quanto spende l'italia in armi",
    "5% pil difesa italia",
    "spese militari italia 2026",
    "spese difesa italia 2027",
    "quanto guadagna un soldato italiano",
    "riarmo italia",
    "spesa nato italia",
  ],
  alternates: {
    canonical: `${SITE}/spese-militari/`,
    languages: { "it-IT": `${SITE}/spese-militari/`, "es-ES": `${SITE}/gasto-militar/` },
  },
  openGraph: {
    title: TITLE,
    description: DESC,
    url: `${SITE}/spese-militari/`,
    type: "article",
    locale: "it_IT",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Le spese militari di Italia e Spagna" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: ["/og.png"] },
};

const faqLd = {
  "@context": "https://schema.org", "@type": "FAQPage",
  mainEntity: FAQ_IT.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};
const breadcrumbLd = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Cuentas Claras", item: `${SITE}/` }, { "@type": "ListItem", position: 2, name: "Italia", item: `${SITE}/italia/` }, { "@type": "ListItem", position: 3, name: "Spese militari", item: `${SITE}/spese-militari/` }] };
// Data del DATO principale: rapporto NATO «Defence Investment of NATO Countries
// (2014-2026)», dati al 3/07/2026 (vedi il commento in testa a dati.ts).
const DATO_NATO_DATE = "2026-07-03";
// Ultima revisione della pagina (testi e dati nuovi: % del PIL per anno, DPP, manovra 2027).
const REVISIONE_DATE = "2026-12-27";
const artLd = articleLd({
  headline: metadata.title as string,
  lang: "it",
  url: `${SITE}/spese-militari/`,
  source: [FONTI.nato, FONTI.sipri, FONTI.moncloaDefensa, FONTI_DIFESA.camera, FONTI_DIFESA.prorroga, FONTI_DIFESA.moncloaNato, FONTI.difesaStipendi],
  about: "Spesa militare e per la difesa",
  description: DESC,
  dateModified: REVISIONE_DATE,
});

export default function SpeseMilitariPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(artLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <DifesaClient locale="it" aggiornato={<Aggiornato date={DATO_NATO_DATE} source="NATO" sourceUrl={FONTI.nato.url} locale="it" />} />
    </>
  );
}
