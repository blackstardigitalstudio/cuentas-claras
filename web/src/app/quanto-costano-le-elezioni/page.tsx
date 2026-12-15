import type { Metadata } from "next";
import EleccionesClient from "../cuanto-cobra-un-partido-por-voto/EleccionesClient";
import { FAQ_IT, FUENTES, REF_2025, SEZIONE, fIt, mlnIt } from "../cuanto-cobra-un-partido-por-voto/dati";
import { articleLd } from "@/lib/jsonld";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.cuentas-clara.com";
const URL = `${SITE}/quanto-costano-le-elezioni/`;

// Versione ITALIANA. Ricerche vere: "quanto costano le elezioni", "quanto costa un referendum",
// "costo referendum 2025", "prossime elezioni politiche", "quando scade la legislatura".
// Cifre da ../cuanto-cobra-un-partido-por-voto/dati.ts (relazione tecnica alla Camera): mai a mano.
const TITLE = `Quanto costa votare? Almeno ${mlnIt(REF_2025.totale)} milioni`;
const DESC = `Il referendum del 2025: almeno ${mlnIt(REF_2025.totale)} milioni solo per seggi e cartoline. Una sezione costa ${fIt(SEZIONE.referendum)} €. E nel 2027 si torna alle urne. I conti della Camera.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords: [
    "quanto costano le elezioni",
    "quanto costa un referendum",
    "costo referendum 2025",
    "quanto costa una sezione elettorale",
    "prossime elezioni politiche",
    "quando scade la legislatura",
  ],
  alternates: {
    canonical: URL,
    languages: { "it-IT": URL, "es-ES": `${SITE}/cuanto-cobra-un-partido-por-voto/` },
  },
  openGraph: {
    title: TITLE,
    description: DESC,
    url: URL,
    type: "article",
    locale: "it_IT",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Quanto costa allo Stato un voto in Italia" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: ["/og.png"] },
};

const faqLd = {
  "@context": "https://schema.org", "@type": "FAQPage",
  mainEntity: FAQ_IT.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};
const breadcrumbLd = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Cuentas Claras", item: `${SITE}/` }, { "@type": "ListItem", position: 2, name: "Italia", item: `${SITE}/italia/` }, { "@type": "ListItem", position: 3, name: "Quanto costano le elezioni", item: URL }] };
const artLd = articleLd({
  headline: TITLE,
  lang: "it",
  url: URL,
  source: [FUENTES.cameraRef2025, FUENTES.cameraEuropee2024, FUENTES.cameraRef2026, FUENTES.cameraSeduta1, FUENTES.senatoArt61, FUENTES.dl149, FUENTES.ordenGenerales2026],
  about: "Costo delle elezioni in Italia",
  description: DESC,
});

export default function QuantoCostanoLeElezioniPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(artLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <EleccionesClient locale="it" />
    </>
  );
}
