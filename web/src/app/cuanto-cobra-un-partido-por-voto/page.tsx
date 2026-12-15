import type { Metadata } from "next";
import EleccionesClient from "./EleccionesClient";
import { FAQ_ES, FUENTES, GENERALES, eurEs } from "./dati";
import { articleLd } from "@/lib/jsonld";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.cuentas-clara.com";
const URL = `${SITE}/cuanto-cobra-un-partido-por-voto/`;

// Versión ESPAÑOLA. Búsquedas reales (Search Console, 90 días): "cuánto cobra un partido
// por voto", "subvención por escaño", "cuánto cuestan las elecciones", "municipales 2027".
// Cifras desde ./dati.ts (BOE): nunca a mano.
const TITLE = "¿Cuánto cobra un partido por cada voto?";
const DESC = `${eurEs(GENERALES.votoCongreso)} por voto y ${eurEs(GENERALES.escano)} por escaño en las generales. ¿Y en las municipales del 23 de mayo de 2027? Lo que paga el Estado, con el BOE en la mano.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords: [
    "cuánto cobra un partido por voto",
    "subvención por escaño",
    "cuánto recibe un partido por concejal",
    "cuánto cuestan las elecciones",
    "elecciones municipales 2027",
    "financiación electoral",
  ],
  alternates: {
    canonical: URL,
    languages: { "es-ES": URL, "it-IT": `${SITE}/quanto-costano-le-elezioni/` },
  },
  openGraph: {
    title: TITLE,
    description: DESC,
    url: URL,
    type: "article",
    locale: "es_ES",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Lo que paga el Estado a los partidos por cada voto" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: ["/og.png"] },
};

const faqLd = {
  "@context": "https://schema.org", "@type": "FAQPage",
  mainEntity: FAQ_ES.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};
const breadcrumbLd = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Cuentas Claras", item: `${SITE}/` }, { "@type": "ListItem", position: 2, name: "Cuánto cobra un partido por voto", item: URL }] };
const artLd = articleLd({
  headline: TITLE,
  lang: "es",
  url: URL,
  source: [FUENTES.ordenGenerales2026, FUENTES.ordenMunicipales2023, FUENTES.ordenEuropeas2024, FUENTES.ineMunicipales2027, FUENTES.hacienda2023, FUENTES.hacienda2024, FUENTES.rd809, FUENTES.cameraRef2025],
  about: "Subvenciones electorales a los partidos",
  description: DESC,
});

export default function CuantoCobraPartidoPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(artLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <EleccionesClient />
    </>
  );
}
