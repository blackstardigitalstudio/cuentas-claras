import type { Metadata } from "next";
import CarnavalClient from "./CarnavalClient";
import { FAQ_ES, FUENTES, SC, eurEs } from "./dati";
import { articleLd } from "@/lib/jsonld";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.cuentas-clara.com";
const URL = `${SITE}/cuanto-cuesta-el-carnaval/`;

// Versión ESPAÑOLA. Cifre da ./dati.ts: mai a mano.
const TITLE = "¿Cuánto cuesta el Carnaval? 7 M€ en Santa Cruz: ¿en qué?";
const DESC = `Carnaval 2027: ¿quién lo paga? ${eurEs(SC.total)} en Santa Cruz en 2026, partida a partida. Con Las Palmas, los premios del COAC de Cádiz y Badajoz.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords: [
    "cuánto cuesta el carnaval",
    "presupuesto carnaval santa cruz de tenerife",
    "presupuesto carnaval las palmas",
    "cuánto cuesta el carnaval de cádiz",
    "premios coac 2027",
    "presupuesto carnaval 2027",
    "cuánto cobró marc anthony carnaval las palmas",
    "dinero público carnaval",
  ],
  alternates: {
    canonical: URL,
    languages: { "es-ES": URL, "it-IT": `${SITE}/quanto-costa-il-carnevale/` },
  },
  openGraph: {
    title: TITLE,
    description: DESC,
    url: URL,
    type: "article",
    locale: "es_ES",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "El dinero público del Carnaval" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: ["/og.png"] },
};

const faqLd = {
  "@context": "https://schema.org", "@type": "FAQPage",
  mainEntity: FAQ_ES.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};
const breadcrumbLd = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Cuentas Claras", item: `${SITE}/` }, { "@type": "ListItem", position: 2, name: "Cuánto cuesta el Carnaval", item: URL }] };
const artLd = articleLd({
  headline: TITLE,
  lang: "es",
  url: URL,
  source: [FUENTES.santaCruz, FUENTES.coac, FUENTES.badajoz, FUENTES.sc2027, FUENTES.lpPleno, FUENTES.aguilas, FUENTES.vilanova, FUENTES.micDecreto, FUENTES.acireale],
  about: "Dinero público del Carnaval",
  description: DESC,
  datePublished: "2026-12-24",
  dateModified: "2027-01-02",
});

export default function CuantoCuestaElCarnavalPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(artLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <CarnavalClient />
    </>
  );
}
