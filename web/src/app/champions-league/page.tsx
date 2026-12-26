import type { Metadata } from "next";
import ChampionsClient from "./ChampionsClient";
import { FAQ_ES } from "./faq";
import { articleLd, FONTI } from "@/lib/jsonld";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.cuentas-clara.com";

export const metadata: Metadata = {
  // Dic 2026: 3.590 impr / 9 clic. La gente cerca «cuanto se gana por partido ganado en
  // champions» (tutte le varianti: 0 clic); il titolo parlava solo della quota d'ingresso.
  title: "¿Cuánto se gana por partido en la Champions? Ronda a ronda",
  description:
    "Cada partido ganado en la fase liga vale 2,1 millones de euros. ¿Y pasar de ronda? ¿Y ganar la final? La tabla de la Champions 2026/27, con cifras de la UEFA.",
  keywords: [
    "premios Champions League 2026/27",
    "cuánto gana el ganador de la Champions",
    "premio Champions por partido",
    "cuánto se cobra por jugar la Champions",
    "montepremi Champions League",
    "quanto guadagna chi vince la Champions",
    "premi UEFA Champions League",
    "reparto UEFA Champions",
  ],
  alternates: {
    canonical: `${SITE}/champions-league/`,
    languages: { "es-ES": `${SITE}/champions-league/`, "it-IT": `${SITE}/premi-champions-league/` },
  },
  openGraph: {
    title: "Premios Champions League 2026/27 (UEFA)",
    description: "18,62 mln € solo por participar, 2,1 mln € por victoria, hasta 25 mln € por ganar la final. Bote total 2.467 millones. Cifras oficiales UEFA.",
    url: `${SITE}/champions-league/`,
    type: "article",
    images: [{ url: "/og-futbol.png", width: 1200, height: 630, alt: "Premios Champions League 2026/27" }],
  },
  twitter: { card: "summary_large_image", title: "Premios Champions League 2026/27", description: "Cuánto gana el campeón y por partido, con cifras oficiales de la UEFA.", images: ["/og-futbol.png"] },
};

const faqLd = {
  "@context": "https://schema.org", "@type": "FAQPage",
  mainEntity: FAQ_ES.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};
const breadcrumbLd = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Cuentas Claras", item: `${SITE}/` }, { "@type": "ListItem", position: 2, name: "Fútbol", item: `${SITE}/futbol/` }, { "@type": "ListItem", position: 3, name: "Champions League", item: `${SITE}/champions-league/` }] };

// Dati strutturati con la CITAZIONE della fonte: è così che i motori con
// l'AI sanno da dove vengono i nostri numeri, e ci citano invece di riassumerci.
const artLd = articleLd({
  headline: (metadata.title as string) || "Premios de la UEFA Champions League",
  lang: "es",
  url: `https://www.cuentas-clara.com/champions-league/`,
  source: FONTI.uefaCircular2627,
  about: "Premios de la UEFA Champions League",
});

export default function ChampionsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(artLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <ChampionsClient />
    </>
  );
}
