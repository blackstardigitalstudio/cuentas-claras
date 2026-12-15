import type { Metadata } from "next";
import DiputadoClient from "./DiputadoClient";
import { FAQ_ES, FUENTES, TITLE_ES, DESC_ES, DIP_ASIG, DIP_IND_FUERA, eurEs } from "./dati";
import { articleLd } from "@/lib/jsonld";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.cuentas-clara.com";
const URL_ES = `${SITE}/cuanto-gana-un-diputado/`;
const URL_IT = `${SITE}/quanto-guadagna-un-deputato/`;

// Versión ESPAÑOLA. Búsquedas reales (Search Console, 90 días a 15/12/2026):
// "cuanto gana un diputado en españa" (376 + 154 impresiones, posición 8-9),
// "cuanto gana un parlamentario en españa", "cuanto cobra un politico en españa".
// Cifras calculadas desde ./dati.ts (Congreso, 1/12/2026): nunca a mano.
export const metadata: Metadata = {
  title: TITLE_ES,
  description: DESC_ES,
  keywords: [
    "cuánto gana un diputado en España",
    "cuánto cobra un diputado",
    "sueldo diputado",
    "cuánto gana un parlamentario en España",
    "sueldo diputado neto",
    "indemnización diputado",
  ],
  alternates: {
    canonical: URL_ES,
    languages: { "es-ES": URL_ES, "it-IT": URL_IT },
  },
  openGraph: {
    title: TITLE_ES,
    description: `${eurEs(DIP_ASIG)} brutos al mes de base y ${eurEs(DIP_IND_FUERA)} para gastos sin IRPF si viene de fuera de Madrid. Cifras del Congreso.`,
    url: URL_ES,
    type: "article",
    locale: "es_ES",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Cuánto gana un diputado en España" }],
  },
  twitter: { card: "summary_large_image", title: TITLE_ES, description: "Base, indemnización sin IRPF y lo que cobra al dejar el escaño. Cifras del Congreso.", images: ["/og.png"] },
};

const faqLd = {
  "@context": "https://schema.org", "@type": "FAQPage",
  mainEntity: FAQ_ES.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};
const breadcrumbLd = {
  "@context": "https://schema.org", "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Cuentas Claras", item: `${SITE}/` },
    { "@type": "ListItem", position: 2, name: "Cuánto gana un diputado", item: URL_ES },
  ],
};
const artLd = articleLd({
  headline: TITLE_ES,
  description: DESC_ES,
  lang: "es",
  url: URL_ES,
  source: [FUENTES.congreso, FUENTES.congresoCese],
  about: "Sueldo de los diputados del Congreso",
});

export default function CuantoGanaUnDiputadoPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(artLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <DiputadoClient locale="es" />
    </>
  );
}
