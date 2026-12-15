import type { Metadata } from "next";
import SenadorClient from "./SenadorClient";
import { TITLE_ES, DESC_ES, KEYWORDS_ES, FAQ_ES, RISPOSTA_ES, FUENTES, faqLd } from "./dati";
import { articleLd } from "@/lib/jsonld";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.cuentas-clara.com";
const PAGE_URL = `${SITE}/cuanto-cobra-un-senador/`;

// Versión ESPAÑOLA. Búsqueda real (Search Console, 90 días): «cuanto cobra un senador
// en españa» y variantes, más de 1.000 impresiones en posición ~4 y casi cero clics.
// Cifras calculadas en ./dati.ts desde el Senado (15/09/2026): nunca a mano.
export const metadata: Metadata = {
  title: TITLE_ES,
  description: DESC_ES,
  keywords: KEYWORDS_ES,
  alternates: {
    canonical: PAGE_URL,
    languages: { "es-ES": PAGE_URL, "it-IT": `${SITE}/quanto-guadagna-un-senatore-in-spagna/` },
  },
  openGraph: {
    title: TITLE_ES,
    description: DESC_ES,
    url: PAGE_URL,
    type: "article",
    locale: "es_ES",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Cuánto cobra un senador en España" }],
  },
  twitter: { card: "summary_large_image", title: TITLE_ES, description: DESC_ES, images: ["/og.png"] },
};

const breadcrumbLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Cuentas Claras", item: `${SITE}/` },
    { "@type": "ListItem", position: 2, name: "Cuánto cobra un senador", item: PAGE_URL },
  ],
};
const artLd = articleLd({
  headline: TITLE_ES,
  lang: "es",
  url: PAGE_URL,
  source: [FUENTES.senado, FUENTES.congreso],
  about: "Sueldo de los senadores en España",
});

export default function CuantoCobraUnSenadorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd(FAQ_ES)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(artLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <SenadorClient locale="es" faq={FAQ_ES} risposta={RISPOSTA_ES} />
    </>
  );
}
