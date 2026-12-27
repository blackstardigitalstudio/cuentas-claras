import type { Metadata } from "next";
import MotogpClient from "./MotogpClient";
import { FAQ_IT } from "./faq";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.cuentas-clara.com";

// Nuovo verticale: i soldi dei motori. Nasce dalle domande reali di Google
// ("Chi è il più pagato in MotoGP?", "Quanto guadagna Bagnaia in Ducati?").
// Gli ingaggi NON sono ufficiali → mostrati come stime etichettate, come per i
// calciatori. Il minimo 2027 è solo di stampa: nessuna conferma ufficiale al 27/12/2026.
export const metadata: Metadata = {
  title: "Quanto guadagna un pilota MotoGP? Fino a 12 milioni",
  description:
    "Quanto guadagnano i piloti della MotoGP? Le stime parlano di circa 12 milioni di euro l'anno per Marc Márquez e Fabio Quartararo e 7 milioni per Bagnaia. E il salario minimo dal 2027? Cosa si sa davvero. Stime di stampa, con la fonte.",
  keywords: [
    "quanto guadagna un pilota MotoGP",
    "stipendi piloti MotoGP",
    "quanto guadagna Bagnaia",
    "quanto guadagna Marquez",
    "pilota più pagato MotoGP",
    "ingaggi MotoGP",
    "salario minimo MotoGP",
    "stipendio Bezzecchi",
  ],
  alternates: {
    canonical: `${SITE}/stipendi-motogp/`,
    languages: { "it-IT": `${SITE}/stipendi-motogp/`, "es-ES": `${SITE}/sueldos-motogp/` },
  },
  openGraph: {
    title: "Quanto guadagna un pilota MotoGP?",
    description: "Le stime degli ingaggi (fino a ~12 mln €) e cosa si sa del minimo dal 2027.",
    url: `${SITE}/stipendi-motogp/`,
    type: "article",
    locale: "it_IT",
    images: [{ url: "/og-futbol.png", width: 1200, height: 630, alt: "Quanto guadagna un pilota MotoGP" }],
  },
  twitter: { card: "summary_large_image", title: "Quanto guadagna un pilota MotoGP?", description: "Stime degli ingaggi e salario minimo dal 2027.", images: ["/og-futbol.png"] },
};

const faqLd = {
  "@context": "https://schema.org", "@type": "FAQPage",
  mainEntity: FAQ_IT.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};
const breadcrumbLd = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Cuentas Claras", item: `${SITE}/` }, { "@type": "ListItem", position: 2, name: "MotoGP", item: `${SITE}/stipendi-motogp/` }] };


export default function StipendiMotogpPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <MotogpClient />
    </>
  );
}
