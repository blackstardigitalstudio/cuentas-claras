import type { Metadata } from "next";
import Aggiornato from "@/components/Aggiornato";
import DeudaNacionalClient from "../deuda-nacional/DeudaNacionalClient";
import { articleLd } from "@/lib/jsonld";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.cuentas-clara.com";

// Versione ITALIANA della pagina sul debito pubblico nazionale.
export const metadata: Metadata = {
  title: "Quanto deve lo Stato? 3.212 miliardi, quanto a testa?",
  description:
    "Quanto è il debito pubblico italiano? A settembre 2026 era di 3.211,6 miliardi di euro: circa 54.500 € per ogni abitante. A fine 2025 valeva il 136,7% del PIL, il secondo più alto dell'Unione Europea. Il limite europeo è il 60%. Cifre ufficiali di Istat, Banca d'Italia ed Eurostat.",
  keywords: [
    "debito pubblico italiano",
    "quanto deve lo Stato",
    "debito pubblico Italia 2026",
    "debito pubblico per abitante",
    "rapporto debito PIL Italia",
    "debito pubblico miliardi",
    "quanto debito ha l'Italia",
    "debito pubblico Spagna",
  ],
  alternates: {
    canonical: `${SITE}/debito-pubblico/`,
    languages: { "it-IT": `${SITE}/debito-pubblico/`, "es-ES": `${SITE}/deuda-nacional/` },
  },
  openGraph: {
    title: "Quanto deve lo Stato? Il debito pubblico spiegato",
    description: "Italia 3.211,6 miliardi € a settembre 2026 (circa 54.500 € a testa). A fine 2025 il 136,7% del PIL. Il limite europeo è il 60%. Cifre ufficiali.",
    url: `${SITE}/debito-pubblico/`,
    type: "article",
    locale: "it_IT",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Il debito pubblico di Italia e Spagna" }],
  },
  twitter: { card: "summary_large_image", title: "Quanto deve lo Stato italiano?", description: "3.211,6 miliardi € a settembre 2026. Cifre ufficiali.", images: ["/og.png"] },
};

const faqLd = {
  "@context": "https://schema.org", "@type": "FAQPage",
  mainEntity: [
    { q: "Quanto deve lo Stato italiano?", a: "A settembre 2026 il debito pubblico italiano era di 3.211,6 miliardi di euro (Banca d'Italia, dato provvisorio): circa 54.500 € per ogni abitante. A fine 2025 era di 3.097 miliardi, pari al 136,7% del PIL: il secondo più alto dell'Unione Europea dopo la Grecia. Fonte: Istat, Banca d'Italia, Eurostat." },
    { q: "È un male avere debito?", a: "Un po' di debito è normale. Il problema è quando è troppo: gli interessi da pagare ogni anno si mangiano una fetta del bilancio, soldi che non vanno a scuole, sanità o strade. La regola europea è non superare il 60% del PIL." },
    { q: "Chi presta questi soldi allo Stato?", a: "Investitori che comprano i titoli di Stato (i BTP): banche, fondi, risparmiatori e altri Paesi. Lo Stato promette di restituire con gli interessi." },
  ].map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};
const breadcrumbLd = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Cuentas Claras", item: `${SITE}/` }, { "@type": "ListItem", position: 2, name: "Italia", item: `${SITE}/italia/` }, { "@type": "ListItem", position: 3, name: "Debito pubblico", item: `${SITE}/debito-pubblico/` }] };

// Fonte del dato annuale 2025 (non è in FONTI di jsonld.ts: definita qui).
const ISTAT_EDP = { name: "Istat · notifica deficit e debito PA (21/10/2026)", url: "https://www.istat.it/wp-content/uploads/2026/10/EN_Notifica-21_10_2026.pdf" };

// Ultimo dato mensile (settembre 2026, provvisorio): stesse fonti e stesse date
// che la pagina mostra al lettore (vedi DeudaNacionalClient.tsx).
// La data del DATO principale (Italia) è quella dell'uscita della Banca d'Italia.
const DATO_IT = { date: "2026-11-16", source: "Banca d'Italia", url: "https://www.bancaditalia.it/pubblicazioni/finanza-pubblica/2026-finanza-pubblica/statistiche_FPI_20261116.pdf" };
const BANKITALIA_SEP26 = { name: "Banca d'Italia · Finanza pubblica: fabbisogno e debito, settembre 2026 (16/11/2026)", url: DATO_IT.url };
const BDE_SEP26 = { name: "Banco de España · Deuda de las Administraciones Públicas, septiembre 2026 (17/11/2026)", url: "https://www.bde.es/wbe/es/noticias-eventos/actualidad-banco-espana/deuda-aapp-septiembre26.html" };

// Dati strutturati con la CITAZIONE della fonte: è così che i motori con
// l'AI sanno da dove vengono i nostri numeri, e ci citano invece di riassumerci.
const artLd = articleLd({
  headline: (metadata.title as string) || "Debito pubblico di Italia e Spagna",
  lang: "it",
  url: `https://www.cuentas-clara.com/debito-pubblico/`,
  source: [BANKITALIA_SEP26, ISTAT_EDP, BDE_SEP26],
  about: "Debito pubblico di Italia e Spagna",
  dateModified: DATO_IT.date,
});

export default function DebitoPubblicoPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(artLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <DeudaNacionalClient locale="it" aggiornato={<Aggiornato date={DATO_IT.date} source={DATO_IT.source} sourceUrl={DATO_IT.url} locale="it" />} />
    </>
  );
}
