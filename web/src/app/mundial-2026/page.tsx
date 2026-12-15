import type { Metadata } from "next";
import MundialCopaClient from "./MundialCopaClient";
import { articleLd, FONTI } from "@/lib/jsonld";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.cuentas-clara.com";

export const metadata: Metadata = {
  title: "Mundial 2026: España campeona, ¿cuánto cobra de la FIFA?",
  description:
    "España ganó el Mundial 2026: 1-0 a Argentina en la prórroga, el 19 de julio. ¿Cuánto le pagó la FIFA? El campeón se llevó 50 millones de dólares, de un total de 655 millones para las 48 selecciones. Los cobra la federación, no los jugadores. Cifras oficiales.",
  keywords: [
    "premios Mundial 2026",
    "cuánto cobra España por ganar el Mundial",
    "premio España campeona del mundo",
    "cuánto gana el ganador del Mundial",
    "premio campeón Mundial FIFA",
    "montante Mundial 2026",
    "montepremi Mondiali 2026",
    "quanto guadagna chi vince il Mondiale",
    "premio Coppa del Mondo 2026",
    "premi FIFA Mondiali",
  ],
  alternates: {
    canonical: `${SITE}/mundial-2026/`,
    languages: { "es-ES": `${SITE}/mundial-2026/`, "it-IT": `${SITE}/premi-mondiali-2026/` },
  },
  openGraph: {
    title: "España campeona del Mundial 2026: ¿cuánto cobra de la FIFA?",
    description: "El campeón se llevó 50 mln $; total 655 mln $ entre 48 selecciones. Lo cobra la RFEF, no los jugadores. Cifras oficiales de la FIFA.",
    url: `${SITE}/mundial-2026/`,
    type: "article",
    images: [{ url: "/og-futbol.png", width: 1200, height: 630, alt: "Premios del Mundial 2026" }],
  },
  twitter: { card: "summary_large_image", title: "Mundial 2026: España campeona, ¿cuánto cobra de la FIFA?", description: "Cuánto se llevó España y cada selección, con cifras oficiales de la FIFA.", images: ["/og-futbol.png"] },
};

const faqLd = {
  "@context": "https://schema.org", "@type": "FAQPage",
  mainEntity: [
    { q: "¿Cuánto cobra España por ganar el Mundial 2026?", a: "España ganó la final el 19 de julio de 2026: 1-0 a Argentina en la prórroga. Como campeona, la FIFA le paga 50 millones de dólares, el premio más alto de la historia (fueron 42 mln $ para Argentina en 2022). Ese dinero lo cobra la RFEF, la federación, no los jugadores." },
    { q: "¿Cuál fue el montante total del Mundial 2026?", a: "655 millones de dólares en premios, más 72 millones (1,5 mln por equipo) para gastos de preparación: en total 727 millones de dólares, repartidos entre las 48 selecciones." },
    { q: "¿Cuánto cobró una selección eliminada pronto?", a: "Al menos 10,5 millones de dólares: 9 millones de premio (puesto 33º-48º) más 1,5 millones para la preparación." },
    { q: "¿La FIFA paga a los jugadores?", a: "No: la FIFA paga a las federaciones. Luego cada federación decide cuánto da a jugadores y cuerpo técnico." },
  ].map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};
const breadcrumbLd = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Cuentas Claras", item: `${SITE}/` }, { "@type": "ListItem", position: 2, name: "Fútbol", item: `${SITE}/futbol/` }, { "@type": "ListItem", position: 3, name: "Mundial 2026", item: `${SITE}/mundial-2026/` }] };

// Dati strutturati con la CITAZIONE della fonte: è così che i motori con
// l'AI sanno da dove vengono i nostri numeri, e ci citano invece di riassumerci.
const artLd = articleLd({
  headline: (metadata.title as string) || "Premios del Mundial 2026",
  lang: "es",
  url: `https://www.cuentas-clara.com/mundial-2026/`,
  source: FONTI.fifa,
  about: "Premios del Mundial 2026",
});

export default function MundialCopaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(artLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <MundialCopaClient />
    </>
  );
}
