import type { Metadata } from "next";
import JuegoClient from "./JuegoClient";
import { FAQ } from "./testi";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.cuentas-clara.com";
const PAGE_URL = `${SITE}/juego-dinero-publico/`;
const TITLE = "5 duelos al día: ¿qué ciudad gasta más por vecino?";
const DESCRIPTION =
  "Dos ciudades y una pregunta: ¿cuál gasta más, cuál debe más, cuál le paga más a su alcalde? Elige y mira caer las monedas. Gratis, sin registro y con cifras oficiales.";
const OG = { url: "/og-duelo.png", width: 1200, height: 630, alt: "Dos montones de monedas: ¿qué ciudad gasta más?" };

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["juego dinero público", "juego de ciudades de España", "qué ciudad gasta más", "qué ayuntamiento debe más", "gioco soldi pubblici"],
  alternates: {
    canonical: PAGE_URL,
    languages: { "es-ES": `${SITE}/juego-dinero-publico/`, "it-IT": `${SITE}/gioco-soldi-pubblici/` },
  },
  openGraph: { title: "El duelo de las monedas", description: "Dos ciudades y dinero público de verdad. ¿Cuántas aciertas de cinco?", url: PAGE_URL, type: "website", locale: "es_ES", images: [OG] },
  twitter: { card: "summary_large_image", title: "El duelo de las monedas", description: "Dos ciudades y dinero público de verdad. ¿Cuántas aciertas de cinco?", images: [OG.url] },
};

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  inLanguage: "es",
  mainEntity: FAQ.es.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};
const breadcrumbLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Cuentas Claras", item: `${SITE}/` },
    { "@type": "ListItem", position: 2, name: "El duelo de las monedas", item: PAGE_URL },
  ],
};

export default function JuegoPage() {
  return (
    <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 pb-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <JuegoClient locale="es" />
    </main>
  );
}
