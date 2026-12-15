import type { Metadata } from "next";
import PartidosClient from "./PartidosClient";
import { articleLd } from "@/lib/jsonld";
import { FAQ_ES, FUENTES, TITLE_ES, DESC_ES, ES_MLN, faqLd } from "./dati";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.cuentas-clara.com";
const URL_ES = `${SITE}/subvenciones-partidos-politicos/`;
const URL_IT = `${SITE}/due-per-mille-partiti/`;

// ⚠️ Pagina sensibile (partiti): approvata da Matteo il 15/12/2026. Neutralità: solo cifre
// ufficiali con la fonte, nessun giudizio (AGENTS.md §2-bis).
// Versione SPAGNOLA. Ricerche reali (GSC 90 gg): «cuanto cobra un politico en españa»,
// e nessuna pagina sui partiti finora. Cifre da ./dati.ts (BOE): mai a mano.
export const metadata: Metadata = {
  title: TITLE_ES,
  description: DESC_ES,
  keywords: [
    "subvenciones partidos políticos",
    "cuánto dinero recibe un partido",
    "financiación de los partidos políticos",
    "cuánto recibe el PP del Estado",
    "cuánto recibe el PSOE del Estado",
    "cuánto recibe VOX del Estado",
    "subvenciones partidos BOE",
  ],
  alternates: {
    canonical: URL_ES,
    languages: { "es-ES": URL_ES, "it-IT": URL_IT },
  },
  openGraph: {
    title: TITLE_ES,
    description: `${ES_MLN} millones en 2025 para los partidos con escaño en el Congreso. La tabla completa del BOE, partido a partido.`,
    url: URL_ES,
    type: "article",
    locale: "es_ES",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Subvenciones públicas a los partidos políticos en España e Italia" }],
  },
  twitter: { card: "summary_large_image", title: TITLE_ES, description: "La tabla completa del BOE, partido a partido. Solo cifras oficiales.", images: ["/og.png"] },
};

const faqJsonLd = faqLd(FAQ_ES);
const breadcrumbLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Cuentas Claras", item: `${SITE}/` },
    { "@type": "ListItem", position: 2, name: "Subvenciones a partidos", item: URL_ES },
  ],
};
const artLd = articleLd({
  headline: TITLE_ES,
  lang: "es",
  url: URL_ES,
  source: [FUENTES.boeQ4_2025, FUENTES.boeQ1_2025, FUENTES.boeQ2_2025, FUENTES.boeQ3_2025, FUENTES.boeSeg_Q3_2026, FUENTES.lo8_2007, FUENTES.mef2xmille],
  about: "Subvenciones públicas a los partidos políticos",
  description: DESC_ES,
});

export default function SubvencionesPartidosPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(artLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <PartidosClient />
    </>
  );
}
