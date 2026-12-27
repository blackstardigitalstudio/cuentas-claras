import type { Metadata } from "next";
import Aggiornato from "@/components/Aggiornato";
import DifesaClient from "../spese-militari/DifesaClient";
import { FAQ_ES, FONTI_DIFESA } from "../spese-militari/dati";
import { articleLd, FONTI } from "@/lib/jsonld";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.cuentas-clara.com";

// Versión ESPAÑOLA. Búsquedas reales (Search Console, diciembre 2026): "cuánto gasta españa
// en defensa (al año)", "gasto militar españa", "gasto en defensa españa por años", "pib",
// "españa vs marruecos". El título usa esas palabras y NO da la cifra: con la cifra dentro
// (472 impresiones) hubo 1 clic.
const TITLE = "Cuánto gasta España en defensa: tabla por años y % del PIB";
const DESC = "Gasto militar de España de 2014 a 2026: millones de euros y % del PIB, datos OTAN. Cuánto va a armas y a sueldos, España vs Marruecos y qué se sabe de 2027.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords: [
    "cuánto gasta españa en defensa",
    "cuánto gasta españa en defensa al año",
    "gasto militar españa",
    "gasto en defensa españa",
    "gasto en defensa españa por años",
    "gasto militar españa pib",
    "presupuesto defensa españa 2026",
    "gasto militar españa vs marruecos",
    "5% pib defensa españa",
    "presupuesto defensa españa 2027",
    "cuánto cobra un militar en españa",
  ],
  alternates: {
    canonical: `${SITE}/gasto-militar/`,
    languages: { "es-ES": `${SITE}/gasto-militar/`, "it-IT": `${SITE}/spese-militari/` },
  },
  openGraph: {
    title: TITLE,
    description: DESC,
    url: `${SITE}/gasto-militar/`,
    type: "article",
    locale: "es_ES",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "El gasto militar de España e Italia" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: ["/og.png"] },
};

const faqLd = {
  "@context": "https://schema.org", "@type": "FAQPage",
  mainEntity: FAQ_ES.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};
const breadcrumbLd = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Cuentas Claras", item: `${SITE}/` }, { "@type": "ListItem", position: 2, name: "Gasto militar", item: `${SITE}/gasto-militar/` }] };
// Data del DATO principale: rapporto NATO «Defence Investment of NATO Countries
// (2014-2026)», dati al 3/07/2026 (vedi il commento in testa a dati.ts).
const DATO_NATO_DATE = "2026-07-03";
// Última revisión de la página (textos y datos nuevos: % del PIB por años, Marruecos, 2027).
const REVISION_DATE = "2026-12-27";
const artLd = articleLd({
  headline: metadata.title as string,
  lang: "es",
  url: `${SITE}/gasto-militar/`,
  source: [FONTI.nato, FONTI.moncloaDefensa, FONTI.sipri, FONTI_DIFESA.bancaMondiale, FONTI_DIFESA.prorroga, FONTI_DIFESA.camera, FONTI_DIFESA.moncloaNato, FONTI.sepg2026, FONTI.rd248],
  about: "Gasto militar y en defensa",
  description: DESC,
  dateModified: REVISION_DATE,
});

export default function GastoMilitarPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(artLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <DifesaClient aggiornato={<Aggiornato date={DATO_NATO_DATE} source="OTAN" sourceUrl={FONTI.nato.url} locale="es" />} />
    </>
  );
}
