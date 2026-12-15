// JSON-LD della coppia «Cómo trabajamos» ↔ «Come lavoriamo».
// AboutPage + l'Organization del layout, con lo STESSO @id (`${SITE}/#org`):
// così Google capisce che questa è la pagina dei principi della stessa
// organizzazione (publishingPrinciples) e la sua politica sulle correzioni.

import { fontiPerTema } from "./fonti-per-tema";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.cuentas-clara.com";

export function metodoLd(o: {
  lang: "es" | "it";
  url: string;
  name: string;
  description: string;
  crumb: string;
  date: string; // ISO, data della revisione del contenuto
}) {
  const fonti = fontiPerTema().flatMap((g) => g.fonti);
  const aboutLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${o.url}#page`,
    url: o.url,
    name: o.name,
    description: o.description,
    inLanguage: o.lang,
    datePublished: o.date,
    dateModified: o.date,
    isPartOf: { "@type": "WebSite", name: "Cuentas Claras", url: SITE },
    about: { "@id": `${SITE}/#org` },
    mainEntity: {
      "@type": "Organization",
      "@id": `${SITE}/#org`,
      name: "Cuentas Claras",
      url: SITE,
      publishingPrinciples: o.url,
      correctionsPolicy: `${o.url}#errores`,
      founder: { "@id": "https://www.blackstardigitalstudio.com/cv/#matteo-stella" },
    },
    citation: fonti.map((f) => ({ "@type": "CreativeWork", name: f.name, url: f.url })),
  };
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Cuentas Claras", item: `${SITE}/` },
      { "@type": "ListItem", position: 2, name: o.crumb, item: o.url },
    ],
  };
  return { aboutLd, breadcrumbLd };
}
