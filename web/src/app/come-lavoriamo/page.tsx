import type { Metadata } from "next";
import MetodoContent, { REVISIONE } from "../metodologia/MetodoContent";
import { metodoLd } from "../metodologia/metodo-ld";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.cuentas-clara.com";
const PAGE_URL = `${SITE}/come-lavoriamo/`;
const TITLE = "Come lavoriamo: da dove vengono i dati";
const DESCRIPTION =
  "Da dove vengono i numeri di Cuentas Claras? Fonti ufficiali con il link (MEF, Istat, Camera, BOE, Seguridad Social), ogni quanto si aggiornano e come segnalare un errore.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "cuentas claras metodologia",
    "da dove vengono i dati",
    "fonti ufficiali soldi pubblici",
    "dati pubblici italia fonti",
    "come si aggiornano i dati",
    "fuentes datos públicos",
  ],
  alternates: {
    canonical: PAGE_URL,
    languages: { "es-ES": `${SITE}/metodologia/`, "it-IT": PAGE_URL },
  },
  openGraph: {
    title: TITLE,
    description: "Ogni cifra con la sua fonte ufficiale e la sua data. Se non si può controllare, non si pubblica.",
    url: PAGE_URL,
    type: "website",
    locale: "it_IT",
  },
  twitter: { card: "summary", title: TITLE, description: "Ogni cifra con la sua fonte ufficiale e la sua data." },
};

export default function ComeLavoriamoPage() {
  const { aboutLd, breadcrumbLd } = metodoLd({
    lang: "it",
    url: PAGE_URL,
    name: TITLE,
    description: DESCRIPTION,
    crumb: "Come lavoriamo",
    date: REVISIONE,
  });
  return (
    <main className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 pb-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <MetodoContent locale="it" />
    </main>
  );
}
