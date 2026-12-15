import type { Metadata } from "next";
import Aggiornato from "@/components/Aggiornato";
import DifesaClient from "./DifesaClient";
import { FAQ_IT, IT_TOT, IT_TESTA, IT_SERIE, IT_SALTO, PIL, mldIt, numIt } from "./dati";
import { articleLd, FONTI } from "@/lib/jsonld";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.cuentas-clara.com";

// Cifre calcolate da ./dati.ts (NATO 2026, stima): mai scritte a mano.
const TITLE = `Spese militari Italia: ${Math.round(IT_TOT / 1000)} miliardi. Dove vanno?`;

// Versione ITALIANA. Le ricerche vere (suggerimenti di Google, ottobre 2026):
// "spese militari italia 2026", "spesa militare italia pil", "ultimi 10 anni",
// "quanto spende l'italia per la difesa all'anno", "5% pil difesa italia".
export const metadata: Metadata = {
  title: TITLE,
  description:
    `Quanto spende l'Italia per la difesa? ${mldIt(IT_TOT)} miliardi di euro nel 2026 (stima NATO), il ${PIL.it[2026]} del PIL: circa ${numIt(IT_TESTA)} € a testa. Nel 2014 erano ${mldIt(IT_SERIE[0])} miliardi. Anno per anno, per cosa si spende e cosa vuol dire il 5% della NATO. Dati ufficiali NATO e SIPRI.`,
  keywords: [
    "quanto guadagna un soldato italiano",
    "spese militari italia",
    "spesa militare italia pil",
    "quanto spende l'italia per la difesa",
    "spese militari italia ultimi 10 anni",
    "spese difesa italia 2026",
    "quanto spende l'italia in armi",
    "5% pil difesa italia",
    "riarmo italia",
    "spesa nato italia",
  ],
  alternates: {
    canonical: `${SITE}/spese-militari/`,
    languages: { "it-IT": `${SITE}/spese-militari/`, "es-ES": `${SITE}/gasto-militar/` },
  },
  openGraph: {
    title: TITLE,
    description: `Il ${PIL.it[2026]} del PIL nel 2026 (stima NATO), circa ${numIt(IT_TESTA)} € a testa. Tra il 2024 e il 2025, ${mldIt(IT_SALTO)} miliardi in più in un anno. Dati ufficiali NATO.`,
    url: `${SITE}/spese-militari/`,
    type: "article",
    locale: "it_IT",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Le spese militari di Italia e Spagna" }],
  },
  twitter: { card: "summary_large_image", title: `Spese militari Italia: ${mldIt(IT_TOT)} miliardi (stima NATO)`, description: "Dove finiscono i soldi della difesa, con dati ufficiali.", images: ["/og.png"] },
};

const faqLd = {
  "@context": "https://schema.org", "@type": "FAQPage",
  mainEntity: FAQ_IT.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};
const breadcrumbLd = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Cuentas Claras", item: `${SITE}/` }, { "@type": "ListItem", position: 2, name: "Italia", item: `${SITE}/italia/` }, { "@type": "ListItem", position: 3, name: "Spese militari", item: `${SITE}/spese-militari/` }] };
// Data del DATO principale: rapporto NATO «Defence Investment of NATO Countries
// (2014-2026)», dati al 3/07/2026 (vedi il commento in testa a dati.ts).
const DATO_NATO_DATE = "2026-07-03";
const artLd = articleLd({
  headline: metadata.title as string,
  lang: "it",
  url: `${SITE}/spese-militari/`,
  source: [FONTI.nato, FONTI.sipri, FONTI.moncloaDefensa, FONTI.difesaStipendi],
  about: "Spesa militare e per la difesa",
  dateModified: DATO_NATO_DATE,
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
