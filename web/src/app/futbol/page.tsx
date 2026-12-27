import type { Metadata } from "next";
import { formatEuro } from "@/lib/format";
import { LALIGA_LCPD, LALIGA_LCPD_SEASON } from "@/data/futbol";
import FutbolClient from "./FutbolClient";
import { buildFaqs } from "./faq";
import { upcomingMatches } from "@/data/partite";
import { articleLd, FONTI } from "@/lib/jsonld";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.cuentas-clara.com";

export const metadata: Metadata = {
  title: "El dinero del fútbol: quién ingresa y quién debe más",
  description:
    `Cuánto puede gastar cada club de LaLiga (límite de coste de plantilla oficial ${LALIGA_LCPD_SEASON}), ingresos (Deloitte) y deuda de los grandes clubes de España e Italia. Solo datos oficiales y verificables. Real Madrid lidera con ${formatEuro(LALIGA_LCPD[0].amount)} de límite salarial.`,
  keywords: [
    "límite salarial LaLiga",
    "límite de coste de plantilla",
    "cuánto puede gastar el Barça",
    "presupuesto Real Madrid",
    "deuda del Barcelona",
    "ingresos clubes fútbol",
    "bilancio Juventus",
    "debito Inter",
  ],
  alternates: {
    canonical: `${SITE}/futbol/`,
    languages: { "es-ES": `${SITE}/futbol/`, "it-IT": `${SITE}/calcio/` },
  },
  openGraph: {
    title: "El dinero del fútbol · datos oficiales (LaLiga + Serie A)",
    description: `Límite salarial LaLiga ${LALIGA_LCPD_SEASON}, ingresos y deuda de los grandes clubes. Solo datos oficiales.`,
    url: `${SITE}/futbol/`,
    type: "website",
    images: [{ url: "/og-futbol.png", width: 1200, height: 630, alt: "El dinero del fútbol — LaLiga y Serie A, datos oficiales" }],
  },
  twitter: { card: "summary_large_image", title: "El dinero del fútbol", description: "Ingresos, salarios, límite salarial y deuda de los clubes. Datos oficiales.", images: ["/og-futbol.png"] },
};

const faqs = buildFaqs(false);

const faqLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
const itemListLd = { "@context": "https://schema.org", "@type": "ItemList", name: `Límite de coste de plantilla LaLiga ${LALIGA_LCPD_SEASON}`, itemListElement: LALIGA_LCPD.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: `${c.club}: ${formatEuro(c.amount)}` })) };
const breadcrumbLd = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Cuentas Claras", item: `${SITE}/` }, { "@type": "ListItem", position: 2, name: "Fútbol", item: `${SITE}/futbol/` }] };

// Dati strutturati con la CITAZIONE della fonte: è così che i motori con
// l'AI sanno da dove vengono i nostri numeri, e ci citano invece di riassumerci.
const artLd = articleLd({
  headline: (metadata.title as string) || "Cuentas de los clubes de fútbol",
  lang: "es",
  url: `https://www.cuentas-clara.com/futbol/`,
  source: FONTI.deloitte,
  about: "Cuentas de los clubes de fútbol",
});

export default function FutbolPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(artLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <FutbolClient upcoming={upcomingMatches()} />
    </>
  );
}
