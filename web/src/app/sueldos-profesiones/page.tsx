import type { Metadata } from "next";
import ProfesionesClient from "./ProfesionesClient";
import { FAQ_ES } from "./faq";
import { articleLd, FONTI } from "@/lib/jsonld";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.cuentas-clara.com";

export const metadata: Metadata = {
  title: "Un médico gana 54.000 €. ¿Y un enfermero?",
  description:
    "¿Cuánto gana un médico, un enfermero, un profesor o un policía en España e Italia? Sueldos típicos: médico ~54.000 €, enfermero desde 30.400 € en Madrid, profesor desde 2.915 € al mes. Trabajan con dinero público. Cifras con fuente (INE, CCNL). Quanto guadagna un medico.",
  keywords: [
    "cuánto gana un médico",
    "cuánto gana un enfermero",
    "cuánto gana un profesor",
    "sueldo policía nacional",
    "quanto guadagna un medico",
    "stipendio infermiere insegnante",
    "sueldos empleados públicos",
    "sueldo funcionario",
  ],
  alternates: {
    canonical: `${SITE}/sueldos-profesiones/`,
    languages: { "es-ES": `${SITE}/sueldos-profesiones/`, "it-IT": `${SITE}/stipendi-professioni/` },
  },
  openGraph: {
    title: "¿Cuánto gana un médico, un profesor o un policía?",
    description: "Sueldos típicos de las profesiones públicas en España e Italia, con fuente.",
    url: `${SITE}/sueldos-profesiones/`,
    type: "article",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Sueldos de las profesiones públicas" }],
  },
  twitter: { card: "summary_large_image", title: "¿Cuánto gana un médico o un profesor?", description: "Sueldos típicos de las profesiones públicas, con fuente.", images: ["/og.png"] },
};

const faqLd = {
  "@context": "https://schema.org", "@type": "FAQPage",
  mainEntity: FAQ_ES.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};
const breadcrumbLd = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Cuentas Claras", item: `${SITE}/` }, { "@type": "ListItem", position: 2, name: "Sueldos de profesiones públicas", item: `${SITE}/sueldos-profesiones/` }] };

// Dati strutturati con la CITAZIONE della fonte: è così che i motori con
// l'AI sanno da dove vengono i nostri numeri, e ci citano invece di riassumerci.
const artLd = articleLd({
  headline: (metadata.title as string) || "Sueldos de las profesiones públicas",
  lang: "es",
  url: `https://www.cuentas-clara.com/sueldos-profesiones/`,
  source: FONTI.ocse,
  about: "Sueldos de las profesiones públicas",
});

export default function ProfesionesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(artLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <ProfesionesClient />
    </>
  );
}
