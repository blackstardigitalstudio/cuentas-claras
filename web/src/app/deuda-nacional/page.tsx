import type { Metadata } from "next";
import Aggiornato from "@/components/Aggiornato";
import DeudaNacionalClient from "./DeudaNacionalClient";
import { articleLd } from "@/lib/jsonld";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.cuentas-clara.com";

export const metadata: Metadata = {
  title: "España debe 1,77 billones. ¿Cuánto te toca a ti?",
  description:
    "¿Cuánto debe el Estado? En septiembre de 2026 España debía 1,77 billones de euros (100,3% del PIB, unos 35.400 € por habitante) e Italia 3,21 billones. El límite europeo es el 60%. Cifras oficiales del Banco de España y Banca d'Italia.",
  keywords: [
    "cuánto debe España",
    "deuda pública España",
    "deuda por habitante",
    "cuánto debe Italia",
    "debito pubblico Italia",
    "quanto deve lo Stato",
    "deuda sobre el PIB",
    "debito PIL Italia Spagna",
  ],
  alternates: {
    canonical: `${SITE}/deuda-nacional/`,
    languages: { "es-ES": `${SITE}/deuda-nacional/`, "it-IT": `${SITE}/debito-pubblico/` },
  },
  openGraph: {
    title: "¿Cuánto debe España? ¿Y Italia?",
    description: "Deuda pública en septiembre de 2026: España 1,77 billones € (100,3% del PIB); Italia 3,21 billones. Límite UE 60%. Cifras oficiales.",
    url: `${SITE}/deuda-nacional/`,
    type: "article",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "La deuda pública de España e Italia" }],
  },
  twitter: { card: "summary_large_image", title: "¿Cuánto debe España? ¿Y Italia?", description: "La deuda pública de España e Italia, con cifras oficiales.", images: ["/og.png"] },
};

const faqLd = {
  "@context": "https://schema.org", "@type": "FAQPage",
  mainEntity: [
    { q: "¿Cuánto debe España?", a: "En septiembre de 2026 la deuda pública española era de 1,77 billones de euros (1.767 miles de millones), el 100,3% del PIB: unos 35.400 € por habitante. Es un dato provisional del Banco de España. A cierre de 2025 era de 1.698 miles de millones, el 100,5% del PIB (Eurostat)." },
    { q: "¿Cuánto debe Italia?", a: "En septiembre de 2026 la deuda pública italiana llegó a 3,21 billones de euros, según Banca d'Italia (dato provisional): unos 54.500 € por habitante. A cierre de 2025 era de 3.097 miles de millones de euros (136,7% del PIB), la segunda más alta de la UE tras Grecia." },
    { q: "¿Es malo tener deuda?", a: "Un poco es normal; el problema es cuando es demasiada y los intereses se comen parte del presupuesto. La regla europea es no pasar del 60% del PIB." },
  ].map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};
const breadcrumbLd = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Cuentas Claras", item: `${SITE}/` }, { "@type": "ListItem", position: 2, name: "Deuda pública nacional", item: `${SITE}/deuda-nacional/` }] };

// Fuente del dato anual 2025 (no está en FONTI de jsonld.ts: se define aquí).
const EUROSTAT_EDP = { name: "Eurostat · deuda y déficit públicos 2025 (21/10/2026)", url: "https://ec.europa.eu/eurostat/web/products-euro-indicators/w/2-21102026-ap" };

// Ultimo dato mensile (settembre 2026, provvisorio): stesse fonti e stesse date
// che la pagina mostra al lettore (vedi DeudaNacionalClient.tsx).
// La data del DATO principale (Spagna) è quella della nota del Banco de España.
const DATO_ES = { date: "2026-11-17", source: "Banco de España", url: "https://www.bde.es/wbe/es/noticias-eventos/actualidad-banco-espana/deuda-aapp-septiembre26.html" };
const BDE_SEP26 = { name: "Banco de España · Deuda de las Administraciones Públicas, septiembre 2026 (17/11/2026)", url: DATO_ES.url };
const BANKITALIA_SEP26 = { name: "Banca d'Italia · Finanza pubblica: fabbisogno e debito, settembre 2026 (16/11/2026)", url: "https://www.bancaditalia.it/pubblicazioni/finanza-pubblica/2026-finanza-pubblica/statistiche_FPI_20261116.pdf" };

// Dati strutturati con la CITAZIONE della fonte: è così che i motori con
// l'AI sanno da dove vengono i nostri numeri, e ci citano invece di riassumerci.
const artLd = articleLd({
  headline: (metadata.title as string) || "Deuda pública de España e Italia",
  lang: "es",
  url: `https://www.cuentas-clara.com/deuda-nacional/`,
  source: [BDE_SEP26, BANKITALIA_SEP26, EUROSTAT_EDP],
  about: "Deuda pública de España e Italia",
  dateModified: DATO_ES.date,
});

export default function DeudaNacionalPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(artLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <DeudaNacionalClient aggiornato={<Aggiornato date={DATO_ES.date} source={DATO_ES.source} sourceUrl={DATO_ES.url} locale="es" />} />
    </>
  );
}
