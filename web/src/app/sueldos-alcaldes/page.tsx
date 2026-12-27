import type { Metadata } from "next";
import { formatEuro } from "@/lib/format";
import ranks from "@/data/rankings-es.json";
import SueldosClient from "./SueldosClient";
import { buildFaqs } from "./faq";
import { articleLd, FONTI } from "@/lib/jsonld";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.cuentas-clara.com";

// Título de la pestaña: `es` es el que lee Google; `it`, para quien lee en italiano.
const TITULO = {
  es: "¿Cuánto cobra un alcalde en España? Del pueblo a Madrid",
  it: "Quanto guadagna un sindaco in Spagna? Dal paesino a Madrid",
};

export const metadata: Metadata = {
  // Dic 2026: 5.502 impr / 48 clic. Chi cerca il ranking clicca (2-6%); chi cerca «cuanto cobra
  // un alcalde de pueblo / en españa / de madrid» no (0 su ~500): il titolo non glielo diceva.
  title: TITULO.es,
  description: `Uno de cada tres alcaldes que declaran su sueldo cobra 0 €. ¿Y el tuyo? Mira el sueldo según los habitantes del pueblo y el ranking oficial ${ranks.year} de los que más cobran.`,
  keywords: [
    "cuánto cobra un alcalde",
    "sueldo alcalde España",
    "alcaldes que más cobran",
    "sueldo alcalde Madrid",
    "retribuciones alcaldes",
    "cuánto gana un alcalde",
  ],
  alternates: {
    canonical: `${SITE}/sueldos-alcaldes/`,
    languages: { "es-ES": `${SITE}/sueldos-alcaldes/`, "it-IT": `${SITE}/stipendi-sindaci/` },
  },
  openGraph: {
    title: "¿Cuánto cobra un alcalde en España? Del pueblo a Madrid",
    description: `Ranking oficial de los alcaldes que más cobran. Media: ${formatEuro(ranks.salaryAvg)}/año.`,
    url: `${SITE}/sueldos-alcaldes/`,
    type: "website",
    images: [{ url: "/og-sueldos.png", width: 1200, height: 630, alt: "¿Cuánto cobra tu alcalde? — datos oficiales" }],
  },
  twitter: { card: "summary_large_image", title: "¿Cuánto cobra un alcalde en España? Del pueblo a Madrid", description: "Ranking oficial de los alcaldes que más cobran.", images: ["/og-sueldos.png"] },
};

const top = ranks.topSalaries;
const faqLd = {
  "@context": "https://schema.org", "@type": "FAQPage",
  mainEntity: buildFaqs(false).map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};
const itemListLd = { "@context": "https://schema.org", "@type": "ItemList", name: `Alcaldes que más cobran en España (${ranks.year})`, itemListElement: top.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: `${s.name}: ${formatEuro(s.amount)}` })) };
const breadcrumbLd = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Cuentas Claras", item: `${SITE}/` }, { "@type": "ListItem", position: 2, name: "Sueldos de alcaldes", item: `${SITE}/sueldos-alcaldes/` }] };

// Dati strutturati con la CITAZIONE della fonte: è così che i motori con
// l'AI sanno da dove vengono i nostri numeri, e ci citano invece di riassumerci.
const artLd = articleLd({
  headline: (metadata.title as string) || "Retribuciones de los alcaldes en España",
  lang: "es",
  url: `https://www.cuentas-clara.com/sueldos-alcaldes/`,
  source: [FONTI.ispa, FONTI.topes2027],
  about: "Retribuciones de los alcaldes en España",
});

export default function SueldosPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(artLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <SueldosClient titulo={TITULO} />
    </>
  );
}
