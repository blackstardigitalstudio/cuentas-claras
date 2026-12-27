import type { Metadata } from "next";
import SanitaClient from "./SanitaClient";
import { FAQ_IT, FUENTES } from "./dati";
import { articleLd } from "@/lib/jsonld";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.cuentas-clara.com";

// Versione ITALIANA. Il capitolo di spesa pubblica più grosso del Paese.
const TITLE = "Quanto spende l'Italia per la sanità: tabella per regione";
const DESC =
  "Cerca la tua regione: quanto spende per la sanità. E poi quanto costa a testa, quanto paghi di tasca tua e le previsioni fino al 2029. Dati ufficiali.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords: [
    "quanto spende l'Italia per la sanità",
    "quanto spende l'Italia per la sanità pubblica",
    "spesa sanitaria per regione",
    "spesa sanitaria pro capite",
    "quanto costa la sanità a ogni cittadino",
    "spesa sanitaria PIL",
    "spesa sanitaria 2025",
  ],
  alternates: {
    canonical: `${SITE}/spesa-sanita/`,
    languages: { "it-IT": `${SITE}/spesa-sanita/`, "es-ES": `${SITE}/gasto-sanidad/` },
  },
  openGraph: {
    title: TITLE,
    description: DESC,
    url: `${SITE}/spesa-sanita/`,
    type: "article",
    locale: "it_IT",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "La spesa sanitaria in Italia e Spagna" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: ["/og.png"] },
};

const faqLd = {
  "@context": "https://schema.org", "@type": "FAQPage",
  mainEntity: FAQ_IT.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};
const breadcrumbLd = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Cuentas Claras", item: `${SITE}/` }, { "@type": "ListItem", position: 2, name: "Italia", item: `${SITE}/italia/` }, { "@type": "ListItem", position: 3, name: "Spesa sanitaria", item: `${SITE}/spesa-sanita/` }] };

// Dati strutturati con la CITAZIONE della fonte: è così che i motori con
// l'AI sanno da dove vengono i nostri numeri, e ci citano invece di riassumerci.
const artLd = articleLd({
  headline: TITLE,
  lang: "it",
  url: `https://www.cuentas-clara.com/spesa-sanita/`,
  source: [FUENTES.dpfp, FUENTES.rgs, FUENTES.istat],
  about: "Spesa sanitaria pubblica",
  description: DESC,
  datePublished: "2026-08-08",
  dateModified: "2026-12-27",
});

export default function SpesaSanitaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(artLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <SanitaClient locale="it" />
    </>
  );
}
