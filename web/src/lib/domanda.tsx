import type { Metadata } from "next";
import PaginaDomanda from "@/components/PaginaDomanda";
import { articleLd, type Fonte } from "@/lib/jsonld";

// Pagine «una domanda, una risposta» (dal 2/01/2027). Ogni tema ha un dati.ts con le costanti,
// le fonti e due oggetti Domanda, ES e IT. I due page.tsx chiamano solo metaDomanda e VistaDomanda:
// metadata, hreflang, FAQ, briciole e fonti escono da qui, uguali per tutte.

export type Faq = { q: string; a: string };
export type Blocco = {
  titolo: string;
  sotto?: string;
  /** La prima colonna è il nome della riga; l'ultima è la cifra che conta (in verde). */
  tabella?: { testa: string[]; righe: string[][] };
  testi?: string[];
  punti?: string[];
  fonti?: Fonte[];
  /** Con il tono diventa un riquadro. */
  tono?: "cyan" | "amber" | "rose" | "violet";
  link?: { href: string; t: string };
};
export type Domanda = {
  lang: "es" | "it";
  /** Percorsi con la barra finale. `gemella` è la stessa pagina nell'altra lingua. */
  path: string;
  gemella: string;
  title: string;
  description: string;
  keywords: string[];
  /** Tema, per i dati strutturati e il testo dell'immagine. */
  tema: string;
  /** Hub nelle briciole. */
  hub: { nome: string; path: string };
  hero: { foto: string; alt: string; kicker: string; title: string; highlight: string; stat: string; statLabel: string };
  /** Data e fonte del DATO principale, mai la data di oggi. */
  dato: { data: string; fonte: Fonte };
  pubblicata: string;
  rivista?: string;
  risposta: string;
  spiega: string[];
  blocchi: Blocco[];
  condividi: string;
  faq: Faq[];
  altre: { href: string; t: string }[];
};

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.cuentas-clara.com";

// Stesso punto delle migliaia in tutte e due le lingue: 1.427,87.
export const num = (n: number, dec = 0) => n.toLocaleString("de-DE", { minimumFractionDigits: dec, maximumFractionDigits: dec });
/** Euro: con i centesimi solo se ci sono. Lo spazio prima di € non va a capo. */
export const eur = (n: number) => `${num(n, Number.isInteger(n) ? 0 : 2)}\u00a0€`;
export const r2 = (n: number) => Math.round(n * 100) / 100;

export function metaDomanda(d: Domanda): Metadata {
  const url = `${SITE}${d.path}`;
  const altra = `${SITE}${d.gemella}`;
  return {
    title: d.title,
    description: d.description,
    keywords: d.keywords,
    alternates: {
      canonical: url,
      languages: d.lang === "es" ? { "es-ES": url, "it-IT": altra } : { "it-IT": url, "es-ES": altra },
    },
    openGraph: {
      title: d.title,
      description: d.description,
      url,
      type: "article",
      // it_IT è obbligatorio: scripts/fix-lang.mjs lo usa per mettere lang="it".
      locale: d.lang === "es" ? "es_ES" : "it_IT",
      images: [{ url: "/og.png", width: 1200, height: 630, alt: d.tema }],
    },
    twitter: { card: "summary_large_image", title: d.title, description: d.description, images: ["/og.png"] },
  };
}

export function VistaDomanda({ d }: { d: Domanda }) {
  const url = `${SITE}${d.path}`;
  const fonti = [d.dato.fonte, ...d.blocchi.flatMap((b) => b.fonti ?? [])].filter((f, i, a) => a.findIndex((x) => x.url === f.url) === i);
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: d.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Cuentas Claras", item: `${SITE}/` },
      { "@type": "ListItem", position: 2, name: d.hub.nome, item: `${SITE}${d.hub.path}` },
      { "@type": "ListItem", position: 3, name: d.tema, item: url },
    ],
  };
  const artLd = articleLd({
    headline: d.title,
    description: d.description,
    lang: d.lang,
    url,
    source: fonti,
    about: d.tema,
    datePublished: d.pubblicata,
    dateModified: d.rivista ?? d.pubblicata,
  });
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(artLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <PaginaDomanda d={d} />
    </>
  );
}
