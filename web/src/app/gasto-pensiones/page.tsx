import type { Metadata } from "next";
import PensioniClient from "../spesa-pensioni/PensioniClient";
import { FAQ_ES } from "../spesa-pensioni/faq";
import { SS_GASTO_2025, SS_NOV_2026 } from "../spesa-pensioni/fonti";
import { articleLd, FONTI } from "@/lib/jsonld";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.cuentas-clara.com";

// Versión ESPAÑOLA. La mayor partida de gasto público.
// Cifras revisadas en la fuente el 15/12/2026 (ver PensioniClient.tsx).
export const metadata: Metadata = {
  // Dic 2026: 1.130 impr / 2 clic. Tutti cercano «cuanto cuestan las pensiones al año / al mes».
  title: "¿Cuánto cuestan las pensiones en España al año y al mes?",
  description:
    "España gastó 182.526 millones en pensiones en 2025. ¿Cuánto sale al mes, quién lo paga y cuánto cobra de media un jubilado? Con datos de la Seguridad Social.",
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
    title: "¿Cuánto cuestan las pensiones en España al año y al mes?",
    description: "La mayor factura pública de España. Pensión media de jubilación: 1.580,6 € al mes en noviembre de 2026, dato Seguridad Social.",
    url: `${SITE}/gasto-pensiones/`,
    type: "article",
    locale: "es_ES",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "El gasto en pensiones en España e Italia" }],
  },
  twitter: { card: "summary_large_image", title: "¿Cuánto cuestan las pensiones en España al año y al mes?", description: "La mayor factura pública de España, con datos de la Seguridad Social.", images: ["/og.png"] },
};

const faqLd = {
  "@context": "https://schema.org", "@type": "FAQPage",
  mainEntity: FAQ_ES.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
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
  dateModified: "2026-12-26",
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
