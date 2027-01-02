import type { Metadata } from "next";
import PensioniClient from "./PensioniClient";
import { TITLE_ES, DESC_ES, KEYWORDS_ES, FAQ_ES, RISPOSTA_ES, FUENTES, PUBBLICATA, RIVISTA, faqLd } from "./dati";
import { articleLd } from "@/lib/jsonld";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.cuentas-clara.com";
const PAGE_URL = `${SITE}/subida-pensiones-2027/`;

// Versión ESPAÑOLA. Búsquedas reales (autocompletar de Google, 15/12/2026):
// «subida pensiones 2027 tabla», «subida pensiones mínimas 2027», «pensión mínima 2027».
// Cifras en ./dati.ts, leídas en la Seguridad Social y el Consejo de Ministros del 15/12/2026.
// 26/12/2026: importes del BOE (Real Decreto-ley 46/2026) ya puestos.
export const metadata: Metadata = {
  title: TITLE_ES,
  description: DESC_ES,
  keywords: KEYWORDS_ES,
  alternates: {
    canonical: PAGE_URL,
    languages: { "es-ES": PAGE_URL, "it-IT": `${SITE}/aumento-pensioni-2027/` },
  },
  openGraph: {
    title: TITLE_ES,
    description: DESC_ES,
    url: PAGE_URL,
    type: "article",
    locale: "es_ES",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Subida de las pensiones en 2027" }],
  },
  twitter: { card: "summary_large_image", title: TITLE_ES, description: DESC_ES, images: ["/og.png"] },
};

const breadcrumbLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Cuentas Claras", item: `${SITE}/` },
    { "@type": "ListItem", position: 2, name: "Gasto en pensiones", item: `${SITE}/gasto-pensiones/` },
    { "@type": "ListItem", position: 3, name: "Subida de las pensiones 2027", item: PAGE_URL },
  ],
};
const artLd = articleLd({
  headline: TITLE_ES,
  lang: "es",
  url: PAGE_URL,
  description: DESC_ES,
  source: [FUENTES.boe, FUENTES.boeConv, FUENTES.ssAprobada, FUENTES.moncloa, FUENTES.ss27nov, FUENTES.ine, FUENTES.ley21, FUENTES.gu, FUENTES.manovra, FUENTES.inps2027],
  about: "Revalorización de las pensiones en 2027",
  datePublished: PUBBLICATA,
  dateModified: RIVISTA,
});

export default function SubidaPensiones2027Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd(FAQ_ES)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(artLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <PensioniClient locale="es" faq={FAQ_ES} risposta={RISPOSTA_ES} />
    </>
  );
}
