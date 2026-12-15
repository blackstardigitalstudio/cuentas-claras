import type { Metadata } from "next";
import GobiernoClient from "../cuanto-cobra-un-ministro/GobiernoClient";
import { articleLd } from "@/lib/jsonld";
import { DATI, DESC_IT, FAQ_IT, FUENTES, RISPOSTA_IT, TITLE_IT, faqLd } from "../cuanto-cobra-un-ministro/dati";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.cuentas-clara.com";

// Versione ITALIANA: URL e metadati in italiano, Italia per prima. Fino a oggi
// sul sito non c'era una riga su ministri e premier italiani.
export const metadata: Metadata = {
  title: TITLE_IT,
  description: DESC_IT,
  keywords: [
    "quanto guadagna un ministro",
    "stipendio ministro",
    "quanto guadagna il presidente del Consiglio",
    "stipendio premier",
    "quanto guadagna un sottosegretario",
  ],
  alternates: {
    canonical: `${SITE}/quanto-guadagna-un-ministro/`,
    languages: { "it-IT": `${SITE}/quanto-guadagna-un-ministro/`, "es-ES": `${SITE}/cuanto-cobra-un-ministro/` },
  },
  openGraph: {
    title: TITLE_IT,
    description: DESC_IT,
    url: `${SITE}/quanto-guadagna-un-ministro/`,
    type: "article",
    locale: "it_IT",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Quanto guadagna un ministro e il presidente del Consiglio" }],
  },
  twitter: { card: "summary_large_image", title: TITLE_IT, description: DESC_IT, images: ["/og.png"] },
};

const faqJsonLd = faqLd(FAQ_IT);
const breadcrumbLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Cuentas Claras", item: `${SITE}/` },
    { "@type": "ListItem", position: 2, name: "Italia", item: `${SITE}/italia/` },
    { "@type": "ListItem", position: 3, name: "Quanto guadagna un ministro", item: `${SITE}/quanto-guadagna-un-ministro/` },
  ],
};

// Dati strutturati con la CITAZIONE della fonte: è così che i motori con
// l'AI sanno da dove vengono i nostri numeri, e ci citano invece di riassumerci.
const artLd = articleLd({
  headline: TITLE_IT,
  description: DESC_IT,
  lang: "it",
  url: `${SITE}/quanto-guadagna-un-ministro/`,
  source: [FUENTES.governoMinistro, FUENTES.governoPremier, FUENTES.gazzettaDl54, FUENTES.camera],
  about: "Quanto guadagnano i ministri, i sottosegretari e il presidente del Consiglio",
});

export default function MinistroItPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(artLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <GobiernoClient locale="it" faq={FAQ_IT} risposta={RISPOSTA_IT} dati={DATI} />
    </>
  );
}
