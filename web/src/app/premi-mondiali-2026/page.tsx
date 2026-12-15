import type { Metadata } from "next";
import MundialCopaClient from "../mundial-2026/MundialCopaClient";
import { articleLd, FONTI } from "@/lib/jsonld";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.cuentas-clara.com";

// Versione ITALIANA della pagina sui premi dei Mondiali 2026.
export const metadata: Metadata = {
  title: "Mondiali 2026: la Spagna campione, quanto incassa dalla FIFA?",
  description:
    "La Spagna ha vinto i Mondiali 2026: 1-0 all'Argentina ai supplementari, il 19 luglio. Quanto le ha pagato la FIFA? Al campione 50 milioni di dollari, su un montepremi di 655 milioni per 48 nazionali. Li incassa la federazione, non i giocatori. Cifre ufficiali FIFA.",
  keywords: [
    "montepremi Mondiali 2026",
    "quanto guadagna la Spagna campione del mondo",
    "premio Spagna Mondiali 2026",
    "quanto guadagna chi vince il Mondiale",
    "premi FIFA Mondiali 2026",
    "premio Coppa del Mondo",
    "quanto paga la FIFA",
    "montepremi Coppa del Mondo 2026",
    "premi nazionali Mondiale",
    "quanto si guadagna ai Mondiali",
  ],
  alternates: {
    canonical: `${SITE}/premi-mondiali-2026/`,
    languages: { "it-IT": `${SITE}/premi-mondiali-2026/`, "es-ES": `${SITE}/mundial-2026/` },
  },
  openGraph: {
    title: "Mondiali 2026: la Spagna campione del mondo, quanto incassa dalla FIFA?",
    description: "50 milioni di dollari al campione, 655 milioni di montepremi totale. Li incassa la RFEF, non i giocatori. Cifre ufficiali FIFA.",
    url: `${SITE}/premi-mondiali-2026/`,
    type: "article",
    locale: "it_IT",
    images: [{ url: "/og-futbol.png", width: 1200, height: 630, alt: "Montepremi Mondiali 2026" }],
  },
  twitter: { card: "summary_large_image", title: "Mondiali 2026: la Spagna campione, quanto incassa dalla FIFA?", description: "Quanto ha preso la Spagna, e ogni altra nazionale, con cifre ufficiali FIFA.", images: ["/og-futbol.png"] },
};

const faqLd = {
  "@context": "https://schema.org", "@type": "FAQPage",
  mainEntity: [
    { q: "Quanto incassa la Spagna per aver vinto il Mondiale 2026?", a: "La Spagna ha vinto la finale il 19 luglio 2026: 1-0 all'Argentina ai supplementari. Da campione, la FIFA le paga 50 milioni di dollari, il premio più alto di sempre (erano 42 mln $ per l'Argentina nel 2022). Quei soldi li incassa la RFEF, la federazione spagnola, non i giocatori." },
    { q: "Qual è stato il montepremi totale dei Mondiali 2026?", a: "655 milioni di dollari di premi, più 72 milioni (1,5 mln a squadra) per le spese di preparazione: in tutto 727 milioni di dollari, ripartiti tra le 48 nazionali." },
    { q: "Quanto ha preso una squadra eliminata subito?", a: "Almeno 10,5 milioni di dollari: 9 milioni di premio (33º-48º posto) più 1,5 milioni per la preparazione." },
    { q: "La FIFA paga i giocatori?", a: "No: la FIFA paga le federazioni. Poi ogni federazione decide quanto girare a giocatori e staff." },
  ].map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};
const breadcrumbLd = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Cuentas Claras", item: `${SITE}/` }, { "@type": "ListItem", position: 2, name: "Calcio", item: `${SITE}/calcio/` }, { "@type": "ListItem", position: 3, name: "Premi Mondiali 2026", item: `${SITE}/premi-mondiali-2026/` }] };

// Dati strutturati con la CITAZIONE della fonte: è così che i motori con
// l'AI sanno da dove vengono i nostri numeri, e ci citano invece di riassumerci.
const artLd = articleLd({
  headline: (metadata.title as string) || "Premi dei Mondiali 2026",
  lang: "it",
  url: `https://www.cuentas-clara.com/premi-mondiali-2026/`,
  source: FONTI.fifa,
  about: "Premi dei Mondiali 2026",
});

export default function PremiMondialiPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(artLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <MundialCopaClient locale="it" />
    </>
  );
}
