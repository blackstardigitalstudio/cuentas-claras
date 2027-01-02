import type { Metadata } from "next";
import JubiladoClient from "./JubiladoClient";
import { TITLE_ES, DESC_ES, KEYWORDS_ES, FAQ_ES, RISPOSTA_ES, FUENTES, PUBBLICATA, faqLd } from "./dati";
import { articleLd } from "@/lib/jsonld";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.cuentas-clara.com";
const PAGE_URL = `${SITE}/cuanto-cobra-un-jubilado/`;

// Versión ESPAÑOLA. Búsquedas: «cuánto cobra un jubilado en España», «pensión media de
// jubilación». Cifras de la Seguridad Social (nómina de noviembre 2026) y del INPS,
// todas en ./dati.ts: nunca a mano. Gemela italiana: /quanto-prende-un-pensionato/.
export const metadata: Metadata = {
  title: TITLE_ES,
  description: DESC_ES,
  keywords: KEYWORDS_ES,
  alternates: {
    canonical: PAGE_URL,
    languages: { "es-ES": PAGE_URL, "it-IT": `${SITE}/quanto-prende-un-pensionato/` },
  },
  openGraph: {
    title: TITLE_ES,
    description: DESC_ES,
    url: PAGE_URL,
    type: "article",
    locale: "es_ES",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Cuánto cobra un jubilado en España" }],
  },
  twitter: { card: "summary_large_image", title: TITLE_ES, description: DESC_ES, images: ["/og.png"] },
};

const breadcrumbLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Cuentas Claras", item: `${SITE}/` },
    { "@type": "ListItem", position: 2, name: "Gasto en pensiones", item: `${SITE}/gasto-pensiones/` },
    { "@type": "ListItem", position: 3, name: "Cuánto cobra un jubilado", item: PAGE_URL },
  ],
};
const artLd = articleLd({
  headline: TITLE_ES,
  description: DESC_ES,
  lang: "es",
  url: PAGE_URL,
  source: [FUENTES.ssNota, FUENTES.ssExcel, FUENTES.ssRequisitos, FUENTES.inpsNews, FUENTES.inpsAssegno, FUENTES.inps2027],
  about: "Pensión media de jubilación en España",
  datePublished: PUBBLICATA,
  dateModified: "2027-01-02",
});

export default function CuantoCobraUnJubiladoPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd(FAQ_ES)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(artLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <JubiladoClient locale="es" faq={FAQ_ES} risposta={RISPOSTA_ES} />
    </>
  );
}
