import type { Metadata } from "next";
import MotogpClient from "../stipendi-motogp/MotogpClient";
import { FAQ_ES } from "../stipendi-motogp/faq";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.cuentas-clara.com";

// Versión ESPAÑOLA de la página sobre el dinero de MotoGP.
// Los sueldos NO son oficiales → se muestran como estimaciones etiquetadas.
// El mínimo de 2027 es solo de prensa: sin confirmación oficial a 27/12/2026.
export const metadata: Metadata = {
  title: "Un piloto de MotoGP cobra 12 mln €. ¿Y el último?",
  description:
    "¿Cuánto gana un piloto de MotoGP? Las estimaciones hablan de unos 12 millones de euros al año para Marc Márquez y Fabio Quartararo, y 7 millones para Bagnaia. ¿Y el salario mínimo desde 2027? Lo que se sabe de verdad. Estimaciones de prensa, con su fuente.",
  keywords: [
    "cuánto gana un piloto de MotoGP",
    "sueldos pilotos MotoGP",
    "cuánto gana Marc Márquez",
    "cuánto gana Bagnaia",
    "piloto mejor pagado MotoGP",
    "salario mínimo MotoGP",
    "sueldo Quartararo",
    "contratos MotoGP",
  ],
  alternates: {
    canonical: `${SITE}/sueldos-motogp/`,
    languages: { "es-ES": `${SITE}/sueldos-motogp/`, "it-IT": `${SITE}/stipendi-motogp/` },
  },
  openGraph: {
    title: "¿Cuánto gana un piloto de MotoGP?",
    description: "Las estimaciones de sueldos (hasta ~12 mln €) y qué se sabe del mínimo de 2027.",
    url: `${SITE}/sueldos-motogp/`,
    type: "article",
    images: [{ url: "/og-futbol.png", width: 1200, height: 630, alt: "Cuánto gana un piloto de MotoGP" }],
  },
  twitter: { card: "summary_large_image", title: "¿Cuánto gana un piloto de MotoGP?", description: "Estimaciones de sueldos y salario mínimo desde 2027.", images: ["/og-futbol.png"] },
};

const faqLd = {
  "@context": "https://schema.org", "@type": "FAQPage",
  mainEntity: FAQ_ES.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};
const breadcrumbLd = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Cuentas Claras", item: `${SITE}/` }, { "@type": "ListItem", position: 2, name: "MotoGP", item: `${SITE}/sueldos-motogp/` }] };


export default function SueldosMotogpPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <MotogpClient locale="es" />
    </>
  );
}
