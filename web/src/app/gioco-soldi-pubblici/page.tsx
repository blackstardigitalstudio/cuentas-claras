import type { Metadata } from "next";
import JuegoClient from "../juego-dinero-publico/JuegoClient";
import { FAQ } from "../juego-dinero-publico/testi";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.cuentas-clara.com";
const PAGE_URL = `${SITE}/gioco-soldi-pubblici/`;
const TITLE = "5 duelli al giorno: quale comune spende di più?";
const DESCRIPTION =
  "Due città e una domanda: quale spende di più, quale investe di più, quale paga di più il sindaco? Scegli e guarda cadere le monete. Gratis, senza registrarti, con cifre ufficiali.";
const OG = { url: "/og-duello.png", width: 1200, height: 630, alt: "Due mucchi di monete: quale città spende di più?" };

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["gioco soldi pubblici", "gioco città italiane", "quale comune spende di più", "quiz comuni italiani", "juego dinero público"],
  alternates: {
    canonical: PAGE_URL,
    languages: { "es-ES": `${SITE}/juego-dinero-publico/`, "it-IT": `${SITE}/gioco-soldi-pubblici/` },
  },
  openGraph: { title: "Il duello delle monete", description: "Due città e soldi pubblici veri. Quante ne indovini su cinque?", url: PAGE_URL, type: "website", locale: "it_IT", images: [OG] },
  twitter: { card: "summary_large_image", title: "Il duello delle monete", description: "Due città e soldi pubblici veri. Quante ne indovini su cinque?", images: [OG.url] },
};

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  inLanguage: "it",
  mainEntity: FAQ.it.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};
const breadcrumbLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Cuentas Claras", item: `${SITE}/` },
    { "@type": "ListItem", position: 2, name: "Il duello delle monete", item: PAGE_URL },
  ],
};

export default function GiocoPage() {
  return (
    <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 pb-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <JuegoClient locale="it" />
    </main>
  );
}
