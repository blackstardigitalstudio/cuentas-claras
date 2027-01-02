import type { Metadata } from "next";
import StipendioClient from "./StipendioClient";
import { FAQ_IT } from "./faq";
import { articleLd, FONTI } from "@/lib/jsonld";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.cuentas-clara.com";

// Versione ITALIANA. Il rovescio della medaglia dei soldi pubblici: da dove
// arrivano. Nasce dalle domande PAA ("quante tasse ti tolgono dallo stipendio").
export const metadata: Metadata = {
  title: "Stipendio: il 46% se ne va in tasse. Dove finisce?",
  description:
    "Quante tasse si pagano davvero sullo stipendio? In Italia il 45,8% di quello che costi alla tua azienda finisce allo Stato tra IRPEF e contributi: siamo il quinto Paese OCSE, contro una media del 35,1%. E la fetta più grossa in busta paga non la vedi nemmeno.",
  keywords: [
    "quante tasse si pagano sullo stipendio",
    "quante tasse ti tolgono dallo stipendio",
    "cuneo fiscale Italia",
    "scaglioni IRPEF",
    "scaglioni IRPEF 2027",
    "taglio IRPEF 2027",
    "trattenute busta paga",
    "percentuale tasse stipendio",
    "costo del lavoro Italia",
    "contributi busta paga",
  ],
  alternates: {
    canonical: `${SITE}/tasse-stipendio/`,
    languages: { "it-IT": `${SITE}/tasse-stipendio/`, "es-ES": `${SITE}/impuestos-sueldo/` },
  },
  openGraph: {
    title: "Stipendio: il 46% se ne va in tasse. Dove finisce?",
    description: "Il conto completo di IRPEF e contributi, con i dati OCSE. E la parte che in busta paga non vedi.",
    url: `${SITE}/tasse-stipendio/`,
    type: "article",
    locale: "it_IT",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Le tasse sullo stipendio in Italia e Spagna" }],
  },
  twitter: { card: "summary_large_image", title: "Stipendio: il 46% se ne va in tasse", description: "Il conto completo di IRPEF e contributi, con i dati OCSE.", images: ["/og.png"] },
};

const faqLd = {
  "@context": "https://schema.org", "@type": "FAQPage",
  mainEntity: FAQ_IT.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};
const breadcrumbLd = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Cuentas Claras", item: `${SITE}/` }, { "@type": "ListItem", position: 2, name: "Italia", item: `${SITE}/italia/` }, { "@type": "ListItem", position: 3, name: "Tasse sullo stipendio", item: `${SITE}/tasse-stipendio/` }] };

// Dati strutturati con la CITAZIONE della fonte: è così che i motori con
// l'AI sanno da dove vengono i nostri numeri, e ci citano invece di riassumerci.
const artLd = articleLd({
  headline: (metadata.title as string) || "Tasse sullo stipendio",
  lang: "it",
  url: `https://www.cuentas-clara.com/tasse-stipendio/`,
  source: [FONTI.ocse, FONTI.manovra2027],
  dateModified: "2027-01-02",
  about: "Tasse sullo stipendio",
});

export default function TasseStipendioPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(artLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <StipendioClient locale="it" />
    </>
  );
}
