import type { Metadata } from "next";
import PensioniClient from "../subida-pensiones-2027/PensioniClient";
import { TITLE_IT, DESC_IT, KEYWORDS_IT, FAQ_IT, RISPOSTA_IT, FUENTES, PUBBLICATA, RIVISTA, faqLd } from "../subida-pensiones-2027/dati";
import { articleLd } from "@/lib/jsonld";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.cuentas-clara.com";
const PAGE_URL = `${SITE}/aumento-pensioni-2027/`;

// Versione ITALIANA (gemella di /subida-pensiones-2027/). Ricerche vere (autocompletamento
// Google, 15/12/2026): «aumento pensioni 2027 tabella», «rivalutazione pensioni 2027 tabella»,
// «pensione minima 2027». Cifre in ../subida-pensiones-2027/dati.ts.
// Aggiornata il 2/01/2027 con la legge di Bilancio (242/2026) e la circolare INPS 134/2026.
// Manca il messaggio INPS sul ricalcolo per chi sta tra 4 e 6 volte il minimo.
// openGraph.locale "it_IT" è obbligatorio: scripts/fix-lang.mjs lo usa per mettere lang="it".
export const metadata: Metadata = {
  title: TITLE_IT,
  description: DESC_IT,
  keywords: KEYWORDS_IT,
  alternates: {
    canonical: PAGE_URL,
    languages: { "es-ES": `${SITE}/subida-pensiones-2027/`, "it-IT": PAGE_URL },
  },
  openGraph: {
    title: TITLE_IT,
    description: DESC_IT,
    url: PAGE_URL,
    type: "article",
    locale: "it_IT",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Aumento pensioni 2027" }],
  },
  twitter: { card: "summary_large_image", title: TITLE_IT, description: DESC_IT, images: ["/og.png"] },
};

const breadcrumbLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Cuentas Claras", item: `${SITE}/` },
    { "@type": "ListItem", position: 2, name: "Spesa per le pensioni", item: `${SITE}/spesa-pensioni/` },
    { "@type": "ListItem", position: 3, name: "Aumento pensioni 2027", item: PAGE_URL },
  ],
};
// Rivista il 2/01/2027: fasce della legge 242/2026 e minimo della circolare INPS 134/2026.
const artLd = articleLd({
  headline: TITLE_IT,
  lang: "it",
  url: PAGE_URL,
  description: DESC_IT,
  source: [FUENTES.manovra, FUENTES.inps2027, FUENTES.gu, FUENTES.inpsCedolino, FUENTES.inps2026, FUENTES.camera, FUENTES.boe, FUENTES.boeConv],
  about: "Rivalutazione delle pensioni nel 2027",
  datePublished: PUBBLICATA,
  dateModified: RIVISTA,
});

export default function AumentoPensioni2027Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd(FAQ_IT)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(artLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <PensioniClient locale="it" faq={FAQ_IT} risposta={RISPOSTA_IT} />
    </>
  );
}
