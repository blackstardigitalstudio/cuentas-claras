import type { Metadata } from "next";
import GobiernoClient from "./GobiernoClient";
import { articleLd } from "@/lib/jsonld";
import { DATI, DESC_ES, FAQ_ES, FUENTES, RISPOSTA_ES, TITLE_ES, faqLd } from "./dati";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.cuentas-clara.com";

// GSC (90 días): «cuanto cobra un ministro en españa» en posición 21 y «sueldo
// presidente del gobierno» en 32, sin una página dedicada. Esta es la página.
export const metadata: Metadata = {
  title: TITLE_ES,
  description: DESC_ES,
  keywords: [
    "cuánto cobra un ministro en España",
    "sueldo ministro",
    "sueldo presidente del Gobierno",
    "cuánto cobra el presidente del Gobierno",
    "cuánto cobra un vicepresidente del Gobierno",
  ],
  alternates: {
    canonical: `${SITE}/cuanto-cobra-un-ministro/`,
    languages: { "es-ES": `${SITE}/cuanto-cobra-un-ministro/`, "it-IT": `${SITE}/quanto-guadagna-un-ministro/` },
  },
  openGraph: {
    title: TITLE_ES,
    description: DESC_ES,
    url: `${SITE}/cuanto-cobra-un-ministro/`,
    type: "article",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Cuánto cobra un ministro y el presidente del Gobierno" }],
  },
  twitter: { card: "summary_large_image", title: TITLE_ES, description: DESC_ES, images: ["/og.png"] },
};

const faqJsonLd = faqLd(FAQ_ES);
const breadcrumbLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Cuentas Claras", item: `${SITE}/` },
    { "@type": "ListItem", position: 2, name: "Cuánto cobra un ministro", item: `${SITE}/cuanto-cobra-un-ministro/` },
  ],
};

// Dati strutturati con la CITAZIONE della fonte: è così che i motori con
// l'AI sanno da dove vengono i nostri numeri, e ci citano invece di riassumerci.
const artLd = articleLd({
  headline: TITLE_ES,
  description: DESC_ES,
  lang: "es",
  url: `${SITE}/cuanto-cobra-un-ministro/`,
  source: [FUENTES.transparenciaAltosCargos, FUENTES.transparenciaPresidencia, FUENTES.boeLey31, FUENTES.boeRdl14],
  about: "Retribuciones del presidente, los vicepresidentes y los ministros del Gobierno de España",
});

export default function MinistroPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(artLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <GobiernoClient faq={FAQ_ES} risposta={RISPOSTA_ES} dati={DATI} />
    </>
  );
}
