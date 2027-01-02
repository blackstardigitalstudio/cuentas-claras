import type { Metadata } from "next";
import DiputadoClient from "../cuanto-gana-un-diputado/DiputadoClient";
import { FAQ_IT, FUENTES, TITLE_IT, DESC_IT, IT_LORDO, IT_NETTO, eurIt } from "../cuanto-gana-un-diputado/dati";
import { articleLd } from "@/lib/jsonld";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.cuentas-clara.com";
const URL_IT = `${SITE}/quanto-guadagna-un-deputato/`;
const URL_ES = `${SITE}/cuanto-gana-un-diputado/`;

// Versione ITALIANA. Le ricerche vere: «quanto guadagna un deputato», «stipendio deputato netto»,
// «quanto guadagna un parlamentare», «diaria parlamentari». Il sito finora non dava il netto.
// Cifre calcolate da ../cuanto-gana-un-diputado/dati.ts (Camera; bloccate fino al 31/12/2027).
export const metadata: Metadata = {
  title: TITLE_IT,
  description: DESC_IT,
  keywords: [
    "quanto guadagna un deputato",
    "stipendio deputato netto",
    "quanto guadagna un parlamentare",
    "diaria parlamentari",
    "assegno di fine mandato",
    "vitalizio parlamentari",
  ],
  alternates: {
    canonical: URL_IT,
    languages: { "it-IT": URL_IT, "es-ES": URL_ES },
  },
  openGraph: {
    title: TITLE_IT,
    description: `${eurIt(IT_LORDO)} lordi al mese, ${eurIt(IT_NETTO)} netti prima delle addizionali. Poi diaria e rimborsi, che non sono stipendio. Dati della Camera.`,
    url: URL_IT,
    type: "article",
    locale: "it_IT",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Quanto guadagna un deputato in Italia" }],
  },
  twitter: { card: "summary_large_image", title: TITLE_IT, description: "Lordo, netto, diaria e rimborsi, voce per voce. Dati della Camera.", images: ["/og.png"] },
};

const faqLd = {
  "@context": "https://schema.org", "@type": "FAQPage",
  mainEntity: FAQ_IT.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};
const breadcrumbLd = {
  "@context": "https://schema.org", "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Cuentas Claras", item: `${SITE}/` },
    { "@type": "ListItem", position: 2, name: "Italia", item: `${SITE}/italia/` },
    { "@type": "ListItem", position: 3, name: "Quanto guadagna un deputato", item: URL_IT },
  ],
};
const artLd = articleLd({
  headline: TITLE_IT,
  description: DESC_IT,
  lang: "it",
  url: URL_IT,
  source: [FUENTES.camera, FUENTES.cameraBoc, FUENTES.cameraTabella4],
  about: "Stipendio dei deputati della Camera",
});

export default function QuantoGuadagnaUnDeputatoPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(artLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <DiputadoClient locale="it" />
    </>
  );
}
