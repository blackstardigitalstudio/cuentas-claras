import type { Metadata } from "next";
import SanitaClient from "../spesa-sanita/SanitaClient";
import { FAQ_ES, FUENTES } from "../spesa-sanita/dati";
import { articleLd } from "@/lib/jsonld";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.cuentas-clara.com";

// Versión ESPAÑOLA. El mayor gasto público del país, con el detalle por comunidad.
const TITLE = "Cuánto gasta España en sanidad: tabla por comunidades";
const DESC =
  "Busca tu comunidad: cuánto gasta en sanidad en total, por habitante y sobre su PIB. Las 17, en orden, y en qué se va el dinero. Último dato oficial: 2024.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords: [
    "cuánto gasta España en sanidad al año",
    "gasto sanidad España 2024",
    "gasto sanitario por comunidades",
    "gasto sanitario por habitante comunidades autónomas",
    "cuánto cuesta la sanidad pública por persona",
    "inversión en sanidad por comunidades autónomas",
    "gasto sanidad España PIB",
  ],
  alternates: {
    canonical: `${SITE}/gasto-sanidad/`,
    languages: { "es-ES": `${SITE}/gasto-sanidad/`, "it-IT": `${SITE}/spesa-sanita/` },
  },
  openGraph: {
    title: TITLE,
    description: DESC,
    url: `${SITE}/gasto-sanidad/`,
    type: "article",
    locale: "es_ES",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "El gasto sanitario en España e Italia" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: ["/og.png"] },
};

const faqLd = {
  "@context": "https://schema.org", "@type": "FAQPage",
  mainEntity: FAQ_ES.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};
const breadcrumbLd = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Cuentas Claras", item: `${SITE}/` }, { "@type": "ListItem", position: 2, name: "Gasto sanitario", item: `${SITE}/gasto-sanidad/` }] };

// Dati strutturati con la CITAZIONE della fonte: è così che i motori con
// l'AI sanno da dove vengono i nostri numeri, e ci citano invece di riassumerci.
const artLd = articleLd({
  headline: TITLE,
  lang: "es",
  url: `https://www.cuentas-clara.com/gasto-sanidad/`,
  source: [FUENTES.egsp, FUENTES.scs],
  about: "Gasto sanitario público",
  description: DESC,
  datePublished: "2026-08-08",
  dateModified: "2026-12-27",
});

export default function GastoSanidadPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(artLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <SanitaClient locale="es" />
    </>
  );
}
