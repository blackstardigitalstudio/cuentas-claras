import type { Metadata } from "next";
import CarnavalClient from "../cuanto-cuesta-el-carnaval/CarnavalClient";
import { FAQ_IT, FUENTES, STATO } from "../cuanto-cuesta-el-carnaval/dati";
import { articleLd } from "@/lib/jsonld";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.cuentas-clara.com";
const URL = `${SITE}/quanto-costa-il-carnevale/`;

// Versione ITALIANA. Cifre da ../cuanto-cuesta-el-carnaval/dati.ts: mai a mano.
const TITLE = "Quanto costa il Carnevale? 1,4 milioni dallo Stato: a chi?";
const DESC = `Lo Stato aiuta ${STATO.ammessi} carnevali storici: Viareggio, Putignano, Fano, Cento, Ivrea. Quanto prende il tuo? E un carro quanto costa? Con le date del 2027.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords: [
    "quanto costa il carnevale",
    "contributi carnevali storici",
    "fondo carnevali storici 2026",
    "quanto costa un carro di carnevale",
    "quanto costa il carnevale di viareggio",
    "carnevale di viareggio contributi",
    "quanto costa il carnevale di venezia",
    "soldi pubblici carnevale",
  ],
  alternates: {
    canonical: URL,
    languages: { "it-IT": URL, "es-ES": `${SITE}/cuanto-cuesta-el-carnaval/` },
  },
  openGraph: {
    title: TITLE,
    description: DESC,
    url: URL,
    type: "article",
    locale: "it_IT",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "I soldi pubblici del Carnevale" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: ["/og.png"] },
};

const faqLd = {
  "@context": "https://schema.org", "@type": "FAQPage",
  mainEntity: FAQ_IT.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};
const breadcrumbLd = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Cuentas Claras", item: `${SITE}/` }, { "@type": "ListItem", position: 2, name: "Italia", item: `${SITE}/italia/` }, { "@type": "ListItem", position: 3, name: "Quanto costa il Carnevale", item: URL }] };
const artLd = articleLd({
  headline: TITLE,
  lang: "it",
  url: URL,
  source: [FUENTES.micDecreto, FUENTES.micDecreto2025, FUENTES.micPagamenti, FUENTES.micAvviso2026, FUENTES.acireale, FUENTES.putignano, FUENTES.putignano2025, FUENTES.vela, FUENTES.ivrea, FUENTES.cento, FUENTES.sciacca, FUENTES.santaCruz],
  about: "Soldi pubblici del Carnevale",
  description: DESC,
  datePublished: "2026-12-24",
  dateModified: "2027-01-02",
});

export default function QuantoCostaIlCarnevalePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(artLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <CarnavalClient locale="it" />
    </>
  );
}
