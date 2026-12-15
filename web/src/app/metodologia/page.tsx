import type { Metadata } from "next";
import MetodoContent, { REVISIONE } from "./MetodoContent";
import { metodoLd } from "./metodo-ld";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.cuentas-clara.com";
const PAGE_URL = `${SITE}/metodologia/`;
const TITLE = "Cómo trabajamos: de dónde salen los datos";
const DESCRIPTION =
  "¿De dónde salen los números de Cuentas Claras? Fuentes oficiales con enlace (BOE, Hacienda, Seguridad Social, MEF, Istat), cada cuánto se actualizan y cómo avisar de un error.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "cuentas claras metodología",
    "de dónde salen los datos",
    "fuentes oficiales dinero público",
    "datos públicos españa fuentes",
    "cómo se actualizan los datos",
    "fonti dati pubblici",
  ],
  alternates: {
    canonical: PAGE_URL,
    languages: { "es-ES": PAGE_URL, "it-IT": `${SITE}/come-lavoriamo/` },
  },
  openGraph: {
    title: TITLE,
    description: "Cada cifra con su fuente oficial y su fecha. Si no se puede comprobar, no se publica.",
    url: PAGE_URL,
    type: "website",
    locale: "es_ES",
  },
  twitter: { card: "summary", title: TITLE, description: "Cada cifra con su fuente oficial y su fecha." },
};

export default function MetodologiaPage() {
  const { aboutLd, breadcrumbLd } = metodoLd({
    lang: "es",
    url: PAGE_URL,
    name: TITLE,
    description: DESCRIPTION,
    crumb: "Cómo trabajamos",
    date: REVISIONE,
  });
  return (
    <main className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 pb-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <MetodoContent locale="es" />
    </main>
  );
}
