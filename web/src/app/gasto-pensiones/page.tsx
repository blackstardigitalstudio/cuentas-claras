import type { Metadata } from "next";
import PensioniClient from "../spesa-pensioni/PensioniClient";
import { SS_GASTO_2025, SS_NOV_2026 } from "../spesa-pensioni/fonti";
import { articleLd, FONTI } from "@/lib/jsonld";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.cuentas-clara.com";

// Versión ESPAÑOLA. La mayor partida de gasto público.
// Cifras revisadas en la fuente el 15/12/2026 (ver PensioniClient.tsx).
export const metadata: Metadata = {
  title: "Pensiones: 182.526 M€ al año. ¿Quién los paga?",
  description:
    "¿Cuánto gasta España en pensiones? 182.526 millones en 2025, dato Seguridad Social: la mayor factura pública. En noviembre de 2026 cobran 9,6 millones de pensionistas y la pensión media de jubilación es de 1.580,6 € al mes.",
  keywords: [
    "cuánto gasta España en pensiones",
    "gasto en pensiones",
    "cuántos pensionistas hay en España",
    "pensión media España",
    "nómina de pensiones Seguridad Social",
    "quién paga las pensiones",
    "gasto pensiones PIB",
    "pensión media de jubilación",
    "pensión media de jubilación noviembre 2026",
  ],
  alternates: {
    canonical: `${SITE}/gasto-pensiones/`,
    languages: { "es-ES": `${SITE}/gasto-pensiones/`, "it-IT": `${SITE}/spesa-pensioni/` },
  },
  openGraph: {
    title: "Pensiones: 182.526 M€ al año. ¿Quién los paga?",
    description: "La mayor factura pública de España. Pensión media de jubilación: 1.580,6 € al mes en noviembre de 2026, dato Seguridad Social.",
    url: `${SITE}/gasto-pensiones/`,
    type: "article",
    locale: "es_ES",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "El gasto en pensiones en España e Italia" }],
  },
  twitter: { card: "summary_large_image", title: "Pensiones: 182.526 M€ al año", description: "La mayor factura pública de España, con datos de la Seguridad Social.", images: ["/og.png"] },
};

const faqLd = {
  "@context": "https://schema.org", "@type": "FAQPage",
  mainEntity: [
    { q: "¿Cuánto gasta España en pensiones al año?", a: "182.526 millones de euros en 2025 en pensiones contributivas, un 5,7% más que en 2024, dato de la Seguridad Social. No incluye las clases pasivas de los funcionarios." },
    { q: "¿Cuántos pensionistas hay en España?", a: "9,6 millones de personas en noviembre de 2026, dato de la Seguridad Social, que cobran casi 10,6 millones de pensiones. La pensión media de jubilación es de 1.580,6 € al mes." },
    { q: "¿Quién paga las pensiones?", a: "Los que trabajan hoy. Las cotizaciones descontadas de la nómina no van a una hucha personal: pagan las pensiones de los que ya están jubilados." },
  ].map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};
const breadcrumbLd = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Cuentas Claras", item: `${SITE}/` }, { "@type": "ListItem", position: 2, name: "Gasto en pensiones", item: `${SITE}/gasto-pensiones/` }] };

// Dati strutturati con la CITAZIONE della fonte: è così che i motori con
// l'AI sanno da dove vengono i nostri numeri, e ci citano invece di riassumerci.
const artLd = articleLd({
  headline: (metadata.title as string) || "Gasto público en pensiones",
  lang: "es",
  url: `https://www.cuentas-clara.com/gasto-pensiones/`,
  source: [
    { name: "Seguridad Social · Ejecución presupuestaria a 31 de diciembre de 2025 (nota del 31/03/2026)", url: SS_GASTO_2025 },
    { name: "Seguridad Social · Nómina de pensiones de noviembre de 2026 (nota del 27/11/2026)", url: SS_NOV_2026 },
    FONTI.segSocial,
  ],
  about: "Gasto público en pensiones",
  datePublished: "2026-08-08",
  dateModified: "2026-12-15",
});

export default function GastoPensionesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(artLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <PensioniClient locale="es" />
    </>
  );
}
