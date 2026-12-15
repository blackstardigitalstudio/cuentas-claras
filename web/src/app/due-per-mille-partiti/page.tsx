import type { Metadata } from "next";
import PartidosClient from "../subvenciones-partidos-politicos/PartidosClient";
import { articleLd } from "@/lib/jsonld";
import { FAQ_IT, FUENTES, TITLE_IT, DESC_IT, IT_MLN, UNO_SU, faqLd } from "../subvenciones-partidos-politicos/dati";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.cuentas-clara.com";
const URL_IT = `${SITE}/due-per-mille-partiti/`;
const URL_ES = `${SITE}/subvenciones-partidos-politicos/`;

// ⚠️ Pagina sensibile (partiti): approvata da Matteo il 15/12/2026. Neutralità: solo cifre
// ufficiali con la fonte, nessun giudizio (AGENTS.md §2-bis).
// Versione ITALIANA, con URL e metadati in italiano: il testo tradotto lato client
// Google non lo vede. Cifre da ../subvenciones-partidos-politicos/dati.ts (MEF).
export const metadata: Metadata = {
  title: TITLE_IT,
  description: DESC_IT,
  keywords: [
    "2 per mille partiti",
    "due per mille ai partiti",
    "finanziamento pubblico ai partiti",
    "quanto prende il PD dal 2 per mille",
    "rimborsi elettorali aboliti",
    "2 per mille partiti 2025",
  ],
  alternates: {
    canonical: URL_IT,
    languages: { "it-IT": URL_IT, "es-ES": URL_ES },
  },
  openGraph: {
    title: TITLE_IT,
    description: `${IT_MLN} milioni ai partiti dal 2 per mille, scelti da 1 contribuente su ${UNO_SU}. La tabella completa del MEF.`,
    url: URL_IT,
    type: "article",
    locale: "it_IT",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Il 2 per mille ai partiti in Italia e i soldi ai partiti in Spagna" }],
  },
  twitter: { card: "summary_large_image", title: TITLE_IT, description: "La tabella completa del MEF, partito per partito. Solo cifre ufficiali.", images: ["/og.png"] },
};

const faqJsonLd = faqLd(FAQ_IT);
const breadcrumbLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Cuentas Claras", item: `${SITE}/` },
    { "@type": "ListItem", position: 2, name: "Italia", item: `${SITE}/italia/` },
    { "@type": "ListItem", position: 3, name: "2 per mille ai partiti", item: URL_IT },
  ],
};
const artLd = articleLd({
  headline: TITLE_IT,
  lang: "it",
  url: URL_IT,
  source: [FUENTES.mef2xmille, FUENTES.dl149_2013, FUENTES.boeQ4_2025],
  about: "Due per mille IRPEF ai partiti politici",
  description: DESC_IT,
});

export default function DuePerMillePartitiPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(artLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <PartidosClient locale="it" />
    </>
  );
}
