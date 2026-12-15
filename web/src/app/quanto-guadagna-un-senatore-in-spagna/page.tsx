import type { Metadata } from "next";
import SenadorClient from "../cuanto-cobra-un-senador/SenadorClient";
import { TITLE_IT, DESC_IT, KEYWORDS_IT, FAQ_IT, RISPOSTA_IT, FUENTES, faqLd } from "../cuanto-cobra-un-senador/dati";
import { articleLd } from "@/lib/jsonld";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.cuentas-clara.com";
const PAGE_URL = `${SITE}/quanto-guadagna-un-senatore-in-spagna/`;

// Versione ITALIANA della pagina sul Senado spagnolo (gemella di /cuanto-cobra-un-senador/).
// Cifre calcolate in ../cuanto-cobra-un-senador/dati.ts: mai scritte a mano.
// openGraph.locale "it_IT" è obbligatorio: scripts/fix-lang.mjs lo usa per mettere lang="it".
export const metadata: Metadata = {
  title: TITLE_IT,
  description: DESC_IT,
  keywords: KEYWORDS_IT,
  alternates: {
    canonical: PAGE_URL,
    languages: { "es-ES": `${SITE}/cuanto-cobra-un-senador/`, "it-IT": PAGE_URL },
  },
  openGraph: {
    title: TITLE_IT,
    description: DESC_IT,
    url: PAGE_URL,
    type: "article",
    locale: "it_IT",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Quanto guadagna un senatore in Spagna" }],
  },
  twitter: { card: "summary_large_image", title: TITLE_IT, description: DESC_IT, images: ["/og.png"] },
};

const breadcrumbLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Cuentas Claras", item: `${SITE}/` },
    { "@type": "ListItem", position: 2, name: "Italia", item: `${SITE}/italia/` },
    { "@type": "ListItem", position: 3, name: "Quanto guadagna un senatore in Spagna", item: PAGE_URL },
  ],
};
const artLd = articleLd({
  headline: TITLE_IT,
  lang: "it",
  url: PAGE_URL,
  source: [FUENTES.senado, FUENTES.congreso, FUENTES.camera],
  about: "Stipendio dei senatori in Spagna",
});

export default function QuantoGuadagnaUnSenatoreInSpagnaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd(FAQ_IT)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(artLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <SenadorClient locale="it" faq={FAQ_IT} risposta={RISPOSTA_IT} />
    </>
  );
}
