import type { Metadata } from "next";
import FondosClient from "../fondos-europeos/FondosClient";
import { articleLd, FONTI } from "@/lib/jsonld";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.cuentas-clara.com";

// Versione ITALIANA della pagina sui fondi europei / PNRR.
export const metadata: Metadata = {
  title: "PNRR: 194,4 miliardi all'Italia, dove sono finiti?",
  description:
    "Quanti soldi riceve l'Italia con il PNRR? 194,4 miliardi di euro: 71,8 a fondo perduto e 122,6 in prestiti. Prima dell'ultima rata ne era arrivato circa l'85%. Il 30 novembre 2026 Bruxelles ha detto sì, in via preliminare, agli ultimi 28,4 miliardi. Cifre ufficiali della Commissione europea.",
  keywords: [
    "PNRR quanti soldi",
    "PNRR miliardi Italia",
    "fondi Next Generation EU",
    "PNRR a che punto siamo",
    "fondi europei Italia",
    "PNRR fondo perduto",
    "Recovery Fund Italia",
    "dove sono finiti i soldi del PNRR",
  ],
  alternates: {
    canonical: `${SITE}/fondi-europei-pnrr/`,
    languages: { "it-IT": `${SITE}/fondi-europei-pnrr/`, "es-ES": `${SITE}/fondos-europeos/` },
  },
  openGraph: {
    title: "PNRR: 194,4 miliardi all'Italia, dove sono finiti?",
    description: "I soldi che l'Europa manda a Italia e Spagna dopo la pandemia. Cifre ufficiali.",
    url: `${SITE}/fondi-europei-pnrr/`,
    type: "article",
    locale: "it_IT",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "PNRR e fondi europei per Italia e Spagna" }],
  },
  twitter: { card: "summary_large_image", title: "PNRR: 194,4 miliardi all'Italia", description: "Quanti soldi arrivano dall'Europa e a che punto siamo. Cifre ufficiali.", images: ["/og.png"] },
};

const faqLd = {
  "@context": "https://schema.org", "@type": "FAQPage",
  mainEntity: [
    { q: "Quanti soldi riceve l'Italia con il PNRR?", a: "194,4 miliardi di euro: 71,8 a fondo perduto (regalati) e 122,6 in prestiti a basso costo. Prima dell'ultima rata l'Italia aveva ricevuto circa l'85%. Il 30 novembre 2026 la Commissione europea ha detto sì, in via preliminare, agli ultimi 28,4 miliardi. Fonte: Commissione europea." },
    { q: "Questi soldi vanno restituiti?", a: "Una parte no (le sovvenzioni «a fondo perduto»); l'altra sì (i prestiti, ma a condizioni vantaggiose). Dipende da quanto ogni Paese chiede come prestito." },
    { q: "Entro quando andavano spesi i soldi del PNRR?", a: "Il fondo europeo si chiude a fine 2026. I traguardi andavano raggiunti entro il 31 agosto 2026 e le ultime richieste di pagamento andavano presentate entro fine settembre 2026. L'Europa fa gli ultimi pagamenti entro il 31 dicembre 2026." },
  ].map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};
const breadcrumbLd = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Cuentas Claras", item: `${SITE}/` }, { "@type": "ListItem", position: 2, name: "Italia", item: `${SITE}/italia/` }, { "@type": "ListItem", position: 3, name: "Fondi europei e PNRR", item: `${SITE}/fondi-europei-pnrr/` }] };

// Dati strutturati con la CITAZIONE della fonte: è così che i motori con
// l'AI sanno da dove vengono i nostri numeri, e ci citano invece di riassumerci.
const artLd = articleLd({
  headline: (metadata.title as string) || "Fondi Next Generation EU e PNRR",
  lang: "it",
  url: `https://www.cuentas-clara.com/fondi-europei-pnrr/`,
  source: FONTI.comisionUE,
  about: "Fondi Next Generation EU e PNRR",
});

export default function FondiEuropeiPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(artLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <FondosClient locale="it" />
    </>
  );
}
