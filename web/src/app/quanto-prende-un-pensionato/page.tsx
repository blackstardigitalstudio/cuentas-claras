import type { Metadata } from "next";
import JubiladoClient from "../cuanto-cobra-un-jubilado/JubiladoClient";
import { TITLE_IT, DESC_IT, KEYWORDS_IT, FAQ_IT, RISPOSTA_IT, FUENTES, PUBBLICATA, faqLd } from "../cuanto-cobra-un-jubilado/dati";
import { articleLd } from "@/lib/jsonld";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.cuentas-clara.com";
const PAGE_URL = `${SITE}/quanto-prende-un-pensionato/`;

// Versione ITALIANA (gemella di /cuanto-cobra-un-jubilado/). Ricerche: «quanto prende un
// pensionato», «pensione media Italia», «quanto prende un pensionato sociale».
// Cifre INPS (pensioni vigenti al 1° gennaio 2026) e Seguridad Social in ../cuanto-cobra-un-jubilado/dati.ts.
// openGraph.locale "it_IT" è obbligatorio: scripts/fix-lang.mjs lo usa per mettere lang="it".
export const metadata: Metadata = {
  title: TITLE_IT,
  description: DESC_IT,
  keywords: KEYWORDS_IT,
  alternates: {
    canonical: PAGE_URL,
    languages: { "es-ES": `${SITE}/cuanto-cobra-un-jubilado/`, "it-IT": PAGE_URL },
  },
  openGraph: {
    title: TITLE_IT,
    description: DESC_IT,
    url: PAGE_URL,
    type: "article",
    locale: "it_IT",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Quanto prende un pensionato in Italia" }],
  },
  twitter: { card: "summary_large_image", title: TITLE_IT, description: DESC_IT, images: ["/og.png"] },
};

const breadcrumbLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Cuentas Claras", item: `${SITE}/` },
    { "@type": "ListItem", position: 2, name: "Spesa per le pensioni", item: `${SITE}/spesa-pensioni/` },
    { "@type": "ListItem", position: 3, name: "Quanto prende un pensionato", item: PAGE_URL },
  ],
};
const artLd = articleLd({
  headline: TITLE_IT,
  description: DESC_IT,
  lang: "it",
  url: PAGE_URL,
  source: [FUENTES.inpsNews, FUENTES.inpsPdf, FUENTES.inps2027, FUENTES.inpsCasellario, FUENTES.inpsAssegno, FUENTES.inpsMinimo, FUENTES.inpsVecchiaia, FUENTES.ssNota],
  about: "Pensione media in Italia",
  datePublished: PUBBLICATA,
  dateModified: "2027-01-02",
});

export default function QuantoPrendeUnPensionatoPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd(FAQ_IT)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(artLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <JubiladoClient locale="it" faq={FAQ_IT} risposta={RISPOSTA_IT} />
    </>
  );
}
