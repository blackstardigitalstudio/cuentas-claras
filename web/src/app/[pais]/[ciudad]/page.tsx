import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { COUNTRIES, type CountryCode, type RegionData } from "@/lib/data";
import { formatCompact, formatEuro, formatPct } from "@/lib/format";
import { CMP_ES, CMP_IT, comparePairsFor } from "@/data/compare-lists";
import SimpleExplainer from "@/components/SimpleExplainer";
import ShareBar from "@/components/ShareBar";
import ShareFact from "@/components/ShareFact";
import SiteNav from "@/components/SiteNav";
import { LocaleProvider } from "@/i18n/LocaleProvider";
import cityOg from "@/data/city-og.json";
import SINDACI_IT_JSON from "@/data/sindaci-it.json";

const CITY_OG = new Set(cityOg as string[]);

// Sindaci italiani in carica: Ministero dell'Interno, anagrafe degli amministratori
// locali (art. 76 TUEL). Si rifà con `npm run etl:sindaci-it` (data/etl-sindaci-it.mjs).
// Solo nome, cognome e sesso: niente partito né altri dati personali.
type SindacoIt = { nome: string; cognome: string; sesso: "M" | "F" };
const SINDACI_IT = SINDACI_IT_JSON as { aggiornato: string | null; fonte: string; sindaci: Record<string, SindacoIt> };
const FONTE_SINDACI_IT = { name: "Ministero dell'Interno · Anagrafe degli amministratori locali", url: SINDACI_IT.fonte };
const sindacoIt = (pais: string, slug: string, isSample: boolean): (SindacoIt & { full: string; f: boolean }) | null => {
  if (pais !== "it" || isSample) return null;
  const s = SINDACI_IT.sindaci[slug];
  return s ? { ...s, full: `${s.nome} ${s.cognome}`, f: s.sesso === "F" } : null;
};

const PAISES: CountryCode[] = ["es", "it"];
const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.cuentas-clara.com";

export function generateStaticParams() {
  const seen = new Set<string>();
  const out: { pais: string; ciudad: string }[] = [];
  for (const p of PAISES) {
    for (const r of Object.values(COUNTRIES[p].regions)) {
      const key = `${p}/${r.slug}`;
      if (seen.has(key)) continue;
      seen.add(key);
      out.push({ pais: p, ciudad: r.slug });
    }
  }
  return out;
}

function find(pais: string, ciudad: string): { country: CountryCode; r: RegionData } | null {
  if (pais !== "es" && pais !== "it") return null;
  // Puede haber dos regiones con el mismo slug (p.ej. provincia "Roma" de muestra
  // y la ciudad real "roma" con datos oficiales): gana SIEMPRE el dato real.
  const matches = Object.values(COUNTRIES[pais].regions).filter((x) => x.slug === ciudad);
  const r = matches.find((x) => !x.isSample) || matches[0];
  return r ? { country: pais, r } : null;
}

type Props = { params: Promise<{ pais: string; ciudad: string }> };

// Città dove il titolo parla del sindaco invece che del bilancio (vedi generateMetadata).
// Solo città con ricerche "stipendio sindaco <città>" in Search Console (ottobre 2026)
// e con mayorSalary in city-extras.ts: prima la prova in GSC, poi lo slug qui.
// Terzo giro (21/10/2026): Blanes, Xàtiva, Redondela, La Vall d'Uixó, Bologna,
// Napoli, Firenze, Bari, Taranto. Milano no: in GSC solo 2 impressioni.
const TITOLO_SINDACO = new Set([
  "es/oleiros", "es/aldaia", "es/blanes", "es/xativa", "es/redondela", "es/la-vall-d-uixo",
  "it/roma", "it/genova", "it/torino", "it/prato",
  "it/bologna", "it/napoli", "it/firenze", "it/bari", "it/taranto",
]);

// Comuni spagnoli guidati da una donna: si scrive «alcaldesa», non «alcalde».
// Nei dati non c'è il genere: va aggiunto qui a mano, con il nome già verificato
// in alcaldes-es.json (la gente cerca «sueldo alcaldesa redondela»).
const ALCALDESA = new Set(["la-vall-d-uixo", "redondela"]);
const elAlcalde = (slug: string) => (ALCALDESA.has(slug) ? "la alcaldesa" : "el alcalde");
const ElAlcalde = (slug: string) => (ALCALDESA.has(slug) ? "La alcaldesa" : "El alcalde");

// Oltre i ~58 caratteri Google taglia il titolo.
const MAX_TITLE = 58;
const pickTitle = (cands: string[], fallback: string) => cands.find((c) => c.length <= MAX_TITLE) || fallback;

// In italiano «mil M€» non vuol dire niente: formatCompact scrive già «mld €».
const compactIt = (n: number) => formatCompact(n, "it");

// Stipendio al mese = annuo diviso 12. In Italia è il dato di legge (l'indennità
// è mensile, il decreto la fissa al mese). In Spagna è solo una divisione: lo
// stipendio può essere pagato in 14 mensilità, quindi lo diciamo chiaro.
const monthly = (annual: number) => Math.round(annual / 12);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { pais, ciudad } = await params;
  const f = find(pais, ciudad);
  if (!f) return {};
  const { r } = f;
  const es = pais === "es";
  // Título base: el NÚMERO delante + pregunta (CTR 9-14% en las fichas).
  const base = es
    ? `Presupuesto de ${r.name} ${r.year}: ¿en qué se gastan ${formatCompact(r.gastos, pais)}?`
    : `Bilancio di ${r.name} ${r.year}: dove vanno ${formatCompact(r.gastos, pais)}?`;
  // Il titolo «persona + stipendio» SOLO dove la Search Console mostra ricerche
  // a zero clic sul nome o sullo stipendio del sindaco (ottobre 2026):
  // «alcalde de oleiros», «ángel garcía seoane», «stipendio sindaco roma/genova»…
  // Ovunque altrove resta il titolo base, che porta il 9-14% di CTR (AGENTS.md §3-bis).
  // Per aggiungere una città: prima la prova in GSC, poi lo slug qui.
  const n = r.alcalde?.nombre;
  const cargo = ALCALDESA.has(r.slug) ? "alcaldesa" : "alcalde";
  const Cargo = cargo[0].toUpperCase() + cargo.slice(1);
  // Italia: nome e sesso dal Viminale. La formula del title non cambia; cambia
  // solo «sindaco» → «sindaca» quando a guidare il comune è una donna.
  const sit = sindacoIt(pais, r.slug, r.isSample);
  const sindacoW = sit?.f ? "sindaca" : "sindaco";
  const Sindaco = sit?.f ? "Sindaca" : "Sindaco";
  const title = r.isSample || !r.mayorSalary || !TITOLO_SINDACO.has(`${pais}/${r.slug}`)
    ? base
    : es
      ? n
        ? pickTitle(
            [
              `${n}: ¿cuánto cobra ${cargo === "alcalde" ? "el" : "la"} ${cargo} de ${r.name}?`,
              `${Cargo} de ${r.name}: ¿cuánto cobra ${n}?`,
              `${r.name}: ¿cuánto cobra ${n}?`,
              `¿Cuánto cobra ${cargo === "alcalde" ? "el" : "la"} ${cargo} de ${r.name}?`,
            ],
            base,
          )
        : base
      : pickTitle(
          [
            `${Sindaco} di ${r.name}: quanto guadagna? E dove vanno ${compactIt(r.gastos)}?`,
            `Stipendio ${sit?.f ? "della" : "del"} ${sindacoW} di ${r.name}: quanto guadagna?`,
            `${Sindaco} di ${r.name}: quanto guadagna?`,
          ],
          base,
        );
  // Nella description prima la persona e lo stipendio (è quello che cercano),
  // poi il bilancio.
  const sal = r.mayorSalary;
  const lead = es
    ? n && sal
      ? `${n}, ${cargo} de ${r.name}, cobra ${formatEuro(sal.amount)} brutos al año.`
      : n
        ? `${Cargo} de ${r.name}: ${n}.`
        : sal
          ? `${ElAlcalde(r.slug)} de ${r.name} cobra ${formatEuro(sal.amount)} brutos al año.`
          : ""
    : sit && sal
      ? `${sit.f ? "La sindaca" : "Il sindaco"} di ${r.name} è ${sit.full}: prende ${formatEuro(sal.amount)} lordi all'anno, ${formatEuro(monthly(sal.amount))} al mese.`
      : sal
        ? `Stipendio del sindaco di ${r.name}: ${formatEuro(sal.amount)} lordi all'anno, ${formatEuro(monthly(sal.amount))} al mese.`
        : sit
          ? `${sit.f ? "La sindaca" : "Il sindaco"} di ${r.name} è ${sit.full}.`
          : "";
  // `precise`: 2.550.000 € diventa «2,6 M€», non «3 M€» (qui non c'è il limite del title).
  const deuda = r.debt
    ? es
      ? ` Deuda viva: ${r.debt.amount > 0 ? formatCompact(r.debt.amount, pais, { precise: true }) : "sin deuda"}.`
      : ` Debito: ${r.debt.amount > 0 ? formatCompact(r.debt.amount, "it", { precise: true }) : "nessuno"}.`
    : "";
  const description = (lead ? `${lead} ` : "") + (es
    ? `Presupuesto ${r.year}: ingresos ${formatCompact(r.ingresos, pais)} y gastos ${formatCompact(r.gastos, pais)}, por capítulo y por área.${deuda} Datos ${r.isSample ? "de ejemplo" : "oficiales"}.`
    : `Bilancio ${r.year}: entrate ${compactIt(r.ingresos)} e spese ${compactIt(r.gastos)}, per capitolo e missione.${deuda} Dati ${r.isSample ? "di esempio" : "ufficiali"}.`);
  return {
    title,
    description,
    alternates: { canonical: `/${pais}/${ciudad}` },
    openGraph: {
      title,
      description,
      type: "article",
      locale: es ? "es_ES" : "it_IT",
      // Tarjeta social propia de la ciudad cuando existe (ciudades más buscadas).
      ...(CITY_OG.has(ciudad) ? { images: [{ url: `/og/city/${ciudad}.png`, width: 1200, height: 630, alt: title }] } : {}),
    },
    ...(CITY_OG.has(ciudad) ? { twitter: { card: "summary_large_image" as const, images: [`/og/city/${ciudad}.png`] } } : {}),
    // Las fichas con cifras de ejemplo no se indexan (evita contenido "thin"/placeholder
    // en Google), pero sí se siguen sus enlaces salientes.
    ...(r.isSample ? { robots: { index: false, follow: true } } : {}),
  };
}

function Row({ c, total, sub }: { c: { label: string; color: string; amount: number; children?: unknown[] }; total: number; sub?: React.ReactNode }) {
  return (
    <li className="py-1.5 border-b border-[var(--panel-border)]/50">
      <div className="flex items-center justify-between gap-3">
        <span className="flex items-center gap-2">
          <span className="inline-block w-2.5 h-2.5 rounded-full" style={{ background: c.color }} />
          {c.label}
        </span>
        <span className="tabular text-muted">
          {formatEuro(c.amount)} <span className="text-cyan/70">· {formatPct(c.amount / total)}</span>
        </span>
      </div>
      {sub}
    </li>
  );
}

export default async function CityPage({ params }: Props) {
  const { pais, ciudad } = await params;
  const f = find(pais, ciudad);
  if (!f) notFound();
  const { r } = f;
  const es = pais === "es";
  // Sindaco/sindaca italiano in carica (Viminale). null in Spagna e sulle schede di esempio.
  const sit = sindacoIt(pais, r.slug, r.isSample);
  const ilSindaco = sit?.f ? "la sindaca" : "il sindaco";
  const IlSindaco = sit?.f ? "La sindaca" : "Il sindaco";
  const others = Object.values(COUNTRIES[pais as CountryCode].regions)
    .filter((x) => x.slug !== r.slug && !x.isSample)
    .sort((a, b) => b.gastos - a.gastos)
    .slice(0, 24);

  // Enlaces a las páginas de comparación "X vs Y" en las que participa esta ciudad
  // (solo si está en la lista de comparaciones). Fija los enlaces internos hacia
  // esas páginas, que si no quedarían huérfanas.
  const cmpList = es ? CMP_ES : CMP_IT;
  const cmpBase = es ? "comparar" : "confronta";
  const nameBySlug = new Map<string, string>();
  for (const x of Object.values(COUNTRIES[pais as CountryCode].regions)) {
    if (!x.isSample && !nameBySlug.has(x.slug)) nameBySlug.set(x.slug, x.name);
  }
  const comparePairs = comparePairsFor(cmpList, r.slug).map((pair) => {
    const [x, y] = pair.split("-vs-");
    const other = x === r.slug ? y : x;
    return { pair, name: nameBySlug.get(other) || other };
  });

  // Pilares temáticos (accesos a las páginas de mayor búsqueda), por país.
  const pillars = es
    ? [
        { href: "/records/", t: "🏆 Récords del dinero público" },
        { href: "/sueldos-alcaldes/", t: "Sueldos de alcaldes" },
        { href: "/deuda-municipios/", t: "Deuda municipal" },
        { href: "/ranking/", t: "Ranking de gasto" },
        { href: "/gasto-por-habitante/", t: "Gasto por habitante" },
        { href: "/comparar/", t: "Comparar ciudades" },
        { href: "/en-que-se-gasta-el-dinero-publico/", t: "¿En qué se gasta?" },
        { href: "/cuanto-cobra-un-concejal/", t: "¿Cuánto cobra un concejal?" },
        { href: "/bulos/", t: "Bulos, desmontados" },
        { href: "/futbol/", t: "El dinero del fútbol" },
      ]
    : [
        // Solo pagine italiane: /records/ e /sueldos-alcaldes/ sono le versioni spagnole,
        // /deuda-municipios/ non ha ancora la versione italiana (AGENTS.md §2-bis).
        { href: "/record-soldi-pubblici/", t: "🏆 Record dei soldi pubblici" },
        { href: "/spesa-comuni/", t: "La spesa dei comuni" },
        { href: "/ranking/", t: "Classifica di spesa" },
        { href: "/confronta/", t: "Confronta comuni" },
        { href: "/stipendi-sindaci/", t: "Stipendi dei sindaci" },
        { href: "/dove-vanno-i-soldi-pubblici/", t: "Dove vanno i soldi" },
        { href: "/quanto-guadagna-un-consigliere-comunale/", t: "Stipendio del consigliere" },
        { href: "/debito-pubblico/", t: "Debito pubblico" },
        { href: "/bufale-soldi-pubblici/", t: "Bufale, smontate" },
        { href: "/calcio/", t: "I soldi del calcio" },
      ];

  // FAQ con le domande che la gente cerca davvero, costruite dai dati reali della città.
  const topG = [...r.gastosByCat].sort((a, b) => b.amount - a.amount).slice(0, 3);
  const topI = [...r.ingresosByCat].sort((a, b) => b.amount - a.amount)[0];
  const bal = r.ingresos - r.gastos;
  const subj = `${r.isCity ? (es ? "el Ayuntamiento de " : "il Comune di ") : ""}${r.name}`;
  const gList = topG.map((c) => `${c.label} (${formatPct(c.amount / r.gastos)})`).join(", ");
  const faqs = es
    ? [
        // Lo primero (y abierto): lo que más se busca, el sueldo y el nombre.
        r.mayorSalary && {
          q: `¿Cuánto cobra ${elAlcalde(r.slug)} de ${r.name}${r.alcalde ? `, ${r.alcalde.nombre}` : ""}?`,
          a: `${r.alcalde ? r.alcalde.nombre : `${ElAlcalde(r.slug)} de ${r.name}`} cobra ${formatEuro(r.mayorSalary.amount)} brutos al año${r.mayorSalary.dedicacion ? ` (${r.mayorSalary.dedicacion})` : ""}. Si lo repartes en 12 meses, son unos ${formatEuro(monthly(r.mayorSalary.amount))} al mes antes de impuestos (si cobra 14 pagas, cada una es menos). No se lo pone él: lo aprueba el pleno del ayuntamiento, con topes que marca la ley según el tamaño del municipio. Fuente: ${r.mayorSalary.source.name}.`,
        },
        {
          q: `¿Cuánto ingresa y cuánto gasta ${subj} en ${r.year}?`,
          a: `En ${r.year}, ${r.name} tiene unos ingresos de ${formatEuro(r.ingresos)} y unos gastos de ${formatEuro(r.gastos)}, ${bal === 0 ? "con un presupuesto equilibrado (ingresos = gastos)" : `con un ${bal > 0 ? "superávit" : "déficit"} de ${formatCompact(Math.abs(bal), pais)}`}.`,
        },
        { q: `¿En qué se gasta el dinero público en ${r.name}?`, a: `Las principales áreas de gasto son: ${gList}.` },
        r.alcalde && {
          q: `¿Quién es ${elAlcalde(r.slug)} de ${r.name}?`,
          a: `${r.alcalde.nombre}${r.alcalde.desde ? `, en el cargo desde el ${r.alcalde.desde}` : ""}.${r.mayorSalary ? ` Cobra ${formatEuro(r.mayorSalary.amount)} brutos al año.` : ""} Dato del registro oficial de cargos representativos locales del Ministerio de Política Territorial.`,
        },
        r.debt && {
          q: `¿Cuánta deuda tiene ${r.name}?`,
          a: r.debt.amount > 0
            ? `A 31/12/${r.debt.year} el Ayuntamiento de ${r.name} aún tenía que devolver ${formatEuro(r.debt.amount)}. Es lo que llaman «deuda viva»: los préstamos que todavía no ha terminado de pagar, como una hipoteca. Fuente: Ministerio de Hacienda.`
            : `A 31/12/${r.debt.year} el Ayuntamiento de ${r.name} no tenía préstamos que devolver: cero deuda. Fuente: Ministerio de Hacienda.`,
        },
        topI && {
          q: `¿De dónde vienen los ingresos de ${r.name}?`,
          a: `La mayor fuente de ingresos es ${topI.label}, que supone ${formatPct(topI.amount / r.ingresos)} del total.`,
        },
        {
          q: `¿Qué son los presupuestos participativos y cómo encajan con el presupuesto de ${r.name}?`,
          a: `Los presupuestos participativos son la parte del dinero municipal que los propios vecinos deciden por votación (por ejemplo, a qué obras o servicios destinar una cantidad concreta). En esta página mostramos el presupuesto completo y oficial de ${r.name} —todos los ingresos y gastos—; los presupuestos participativos, cuando existen, son solo una pequeña fracción de ese total que cada ayuntamiento decide año a año.`,
        },
        {
          q: `¿Los datos del presupuesto de ${r.name} son oficiales?`,
          a: r.isSample
            ? `Por ahora son cifras de ejemplo, a la espera de publicar los datos oficiales de ${r.name}.`
            : `Sí. Proceden de ${r.source?.name || "fuentes oficiales"}${r.basis ? ` (${r.basis})` : ""}, y verificamos que ingresos y gastos cuadren.`,
        },
      ].filter(Boolean as unknown as (x: unknown) => x is { q: string; a: string })
    : [
        // Per prima (e aperta): è la domanda che fanno su Google.
        r.mayorSalary && {
          q: `Quanto guadagna ${ilSindaco} di ${r.name}${sit ? `, ${sit.full}` : ""}?`,
          a: `${sit ? `${sit.full}, ${ilSindaco} di ${r.name},` : `Il sindaco di ${r.name}`} prende ${formatEuro(r.mayorSalary.amount)} lordi all'anno, cioè ${formatEuro(monthly(r.mayorSalary.amount))} lordi al mese. Non se lo ${sit?.f ? "decide lei" : "decide lui"}: lo fissa la legge, in base a quanti abitanti ha il comune. E se ha un altro lavoro e non si mette in aspettativa, ne prende la metà. Fonte: ${r.mayorSalary.source.name}.`,
        },
        sit && {
          q: `Chi è ${ilSindaco} di ${r.name}?`,
          a: `${IlSindaco} di ${r.name} è ${sit.full}.${r.mayorSalary ? ` Prende ${formatEuro(r.mayorSalary.amount)} lordi all'anno.` : ""} Dato del Ministero dell'Interno (anagrafe degli amministratori locali)${SINDACI_IT.aggiornato ? `, aggiornato al ${SINDACI_IT.aggiornato}` : ""}.`,
        },
        {
          q: `Quanto incassa e quanto spende ${subj} nel ${r.year}?`,
          a: `Nel ${r.year}, ${r.name} ha entrate per ${formatEuro(r.ingresos)} e spese per ${formatEuro(r.gastos)}, ${bal === 0 ? "con un bilancio in pareggio (entrate = spese)" : `con un ${bal > 0 ? "avanzo" : "disavanzo"} di ${formatCompact(Math.abs(bal), pais)}`}.`,
        },
        { q: `Dove vanno i soldi pubblici a ${r.name}?`, a: `Le principali aree di spesa sono: ${gList}.` },
        r.debt && {
          q: `Quanto debito ha il Comune di ${r.name}?`,
          a: r.debt.amount > 0
            ? `Al 31/12/${r.debt.year} il Comune di ${r.name} doveva ancora restituire ${formatEuro(r.debt.amount)}. È il «debito residuo»: i prestiti che non ha ancora finito di pagare, come un mutuo.`
            : `Al 31/12/${r.debt.year} il Comune di ${r.name} non aveva prestiti da restituire: zero debiti.`,
        },
        topI && {
          q: `Da dove arrivano le entrate di ${r.name}?`,
          a: `La principale fonte di entrate è ${topI.label}, pari al ${formatPct(topI.amount / r.ingresos)} del totale.`,
        },
        {
          q: `Cosa sono i bilanci partecipativi e come si legano al bilancio di ${r.name}?`,
          a: `I bilanci partecipativi sono la parte dei soldi comunali che decidono direttamente i cittadini con un voto (per esempio, scegliere in quali opere o servizi investire una certa somma). In questa pagina mostriamo il bilancio completo e ufficiale di ${r.name} —tutte le entrate e le spese—; il bilancio partecipativo, dove esiste, è solo una piccola parte di quel totale, decisa ogni anno dal Comune.`,
        },
        {
          q: `I dati di bilancio di ${r.name} sono ufficiali?`,
          a: r.isSample
            ? `Per ora sono dati di esempio, in attesa di pubblicare i dati ufficiali di ${r.name}.`
            : `Sì. Provengono da ${r.source?.name || "fonti ufficiali"}${r.basis ? ` (${r.basis})` : ""}, e verifichiamo che entrate e spese quadrino.`,
        },
      ].filter(Boolean as unknown as (x: unknown) => x is { q: string; a: string });

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  // Le fonti VERE di questa scheda (bilancio, debito, stipendio del sindaco), senza
  // doppioni. Le città di esempio non ne hanno: niente isBasedOn inventato.
  const fontiScheda = r.isSample
    ? []
    : [r.source, r.debt?.source, r.mayorSalary?.source]
        .filter((f): f is { name: string; url: string } => !!f?.url)
        .filter((f, i, arr) => arr.findIndex((x) => x.url === f.url) === i);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Dataset",
    name: es ? `Presupuesto de ${r.name} ${r.year}` : `Bilancio di ${r.name} ${r.year}`,
    // URL canonico della scheda (trailingSlash: true), uguale al BreadcrumbList.
    url: `${SITE}/${pais}/${r.slug}/`,
    inLanguage: pais,
    description: es
      ? `Ingresos y gastos del ${r.isCity ? "ayuntamiento" : "ámbito"} de ${r.name} en ${r.year}, con desglose por capítulo y área.`
      : `Entrate e spese del comune di ${r.name} nel ${r.year}, con dettaglio per capitolo e missione.`,
    // Stesso @id dell'Organization dichiarata nel layout.
    creator: { "@type": "Organization", "@id": `${SITE}/#org`, name: "Cuentas Claras", url: SITE },
    ...(fontiScheda.length
      ? { isBasedOn: fontiScheda.map((f) => ({ "@type": "CreativeWork", name: f.name, url: f.url })) }
      : {}),
    // dateModified non c'è apposta: per i bilanci non abbiamo la data esatta del
    // dato, solo l'anno (temporalCoverage). Meglio niente che una data inventata.
    spatialCoverage: {
      "@type": "Place",
      name: r.name,
      containedInPlace: { "@type": "Country", name: es ? "España" : "Italia" },
    },
    temporalCoverage: String(r.year),
    measurementTechnique: r.basis || (r.isSample ? "ejemplo" : "datos oficiales"),
    variableMeasured: [
      { "@type": "PropertyValue", name: es ? "Ingresos" : "Entrate", value: r.ingresos, unitText: "EUR" },
      { "@type": "PropertyValue", name: es ? "Gastos" : "Spese", value: r.gastos, unitText: "EUR" },
    ],
  };

  // Breadcrumb coherente: el nivel intermedio apunta a la landing del país
  // (Italia tiene /italia; España usa la portada). Nombre y URL cuadran.
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Cuentas Claras", item: `${SITE}/` },
      ...(es
        ? []
        : [{ "@type": "ListItem", position: 2, name: "Italia", item: `${SITE}/italia/` }]),
      { "@type": "ListItem", position: es ? 2 : 3, name: r.name, item: `${SITE}/${pais}/${r.slug}/` },
    ],
  };

  return (
    <main lang={pais} className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />

      {/* Menu del sito (con la ricerca): da una scheda si passa a un'altra città
          senza tornare alla home. La lingua è quella della scheda. Il
          BreadcrumbList JSON-LD qui sopra resta per Google. */}
      <LocaleProvider force={es ? "es" : "it"}>
        <SiteNav hideLang />
      </LocaleProvider>

      <header className="mt-6">
        <p className="text-xs uppercase tracking-widest text-cyan/80">
          {pais === "es" ? "🇪🇸 España" : "🇮🇹 Italia"} · {r.isCity ? (es ? "Ayuntamiento" : "Comune") : es ? "Provincia" : "Provincia"}
        </p>
        <h1 className="text-3xl md:text-4xl font-bold mt-1">
          {es ? "Presupuesto de" : "Bilancio di"} <span className="neon-text">{r.name}</span> {r.year}
        </h1>
        <p className="text-sm mt-2">
          {r.isSample ? (
            <span className="text-amber">{es ? "⚠️ Cifras de ejemplo (pendiente de datos oficiales)" : "⚠️ Dati di esempio (in attesa di dati ufficiali)"}</span>
          ) : (
            <span className="text-green">
              ● {es ? "Datos reales" : "Dati reali"} {r.year}
              {r.source && (
                <>
                  {" · "}
                  <a href={r.source.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-fg">
                    {r.source.name}
                  </a>
                </>
              )}
            </span>
          )}
        </p>
        {/* Se manca lo stipendio, il nome del sindaco va comunque mostrato. */}
        {sit && !r.mayorSalary && (
          <p className="text-sm mt-2">
            {IlSindaco} è <b>{sit.full}</b>
            <span className="text-xs text-muted">
              {" · "}{SINDACI_IT.aggiornato ? `aggiornato al ${SINDACI_IT.aggiornato} · ` : ""}
              <a href={FONTE_SINDACI_IT.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-fg">
                {FONTE_SINDACI_IT.name}
              </a>
            </span>
          </p>
        )}
      </header>

      <div className="mt-5">
        <SimpleExplainer
          title={es ? "En cristiano" : "In parole semplici"}
          by={es ? "te lo explica Claro" : "te lo spiega Claro"}
          moreLabel={es ? "Explícamelo un poco mejor" : "Spiegamelo un po' meglio"}
          more={
            es ? (
              <>
                <p>Un ayuntamiento no busca ganar dinero: recauda para dar servicios. Lo ideal es que lo que entra y lo que sale <span className="text-fg/80">cuadren</span> (ni gastar de más ni de menos).</p>
                <p>La <span className="text-fg/80">deuda</span> no es mala en sí — es como una hipoteca — mientras el ayuntamiento pueda devolverla. Cada cifra de esta página viene de una fuente oficial; abre las secciones de abajo para ver el detalle.</p>
              </>
            ) : (
              <>
                <p>Un Comune non deve guadagnare: incassa per offrire servizi. L&apos;ideale è che ciò che entra e ciò che esce siano <span className="text-fg/80">in pareggio</span> (senza spendere troppo né troppo poco).</p>
                <p>Il <span className="text-fg/80">debito</span> non è di per sé un male — è come un mutuo — finché il Comune riesce a restituirlo. Ogni cifra di questa pagina viene da una fonte ufficiale; apri le sezioni qui sotto per il dettaglio.</p>
              </>
            )
          }
        >
          <p>
            {es
              ? `Imagina ${r.isCity ? "el ayuntamiento de " : ""}${r.name} como una familia: cada año le entra dinero (de tus impuestos y del Estado) y lo gasta en cosas para el pueblo — colegios, calles, limpieza, ayudas…`
              : `Immagina ${r.isCity ? "il Comune di " : ""}${r.name} come una famiglia: ogni anno gli entrano dei soldi (dalle tue tasse e dallo Stato) e li spende in cose per la città — scuole, strade, pulizia, aiuti…`}
          </p>
          <ul className="space-y-1">
            <li>💶 <b>{es ? "Lo que entra" : "Ciò che entra"}</b>: {formatCompact(r.ingresos, pais)} {es ? "al año" : "all'anno"}</li>
            <li>💸 <b>{es ? "Lo que gasta" : "Ciò che spende"}</b>: {formatCompact(r.gastos, pais)} {es ? "al año" : "all'anno"}{r.poblacion && r.poblacion > 0 ? <span className="text-muted"> — {es ? "unos" : "circa"} {formatEuro(Math.round(r.gastos / r.poblacion))} {es ? "por habitante" : "per abitante"}</span> : null}</li>
            {r.debt ? (
              <li>🏦 <b>{es ? "Lo que aún debe" : "Ciò che deve ancora"}</b> ({es ? "como una hipoteca" : "come un mutuo"}): {r.debt.amount > 0 ? formatCompact(r.debt.amount, pais, { precise: true }) : es ? "nada, sin deuda" : "niente, nessun debito"}</li>
            ) : null}
            {r.mayorSalary ? (
              <li>👤 <b>{es ? "Lo que cobra quien lo dirige" : "Quanto guadagna chi lo amministra"}</b>: {formatEuro(r.mayorSalary.amount)}{es ? "/año" : "/anno"}</li>
            ) : null}
          </ul>
        </SimpleExplainer>
      </div>
      {/* Una colonna sul telefono: «6.551.092.864 €» in mezza larghezza a 375px
          usciva dallo schermo. min-w-0 + break-words come rete di sicurezza. */}
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
        <div className="glass p-4 min-w-0">
          <p className="text-xs text-muted">{es ? "Ingresos" : "Entrate"} {r.year}</p>
          <p className="tabular text-2xl font-semibold text-green mt-1 break-words">{formatEuro(r.ingresos)}</p>
          <p className="text-xs text-muted mt-0.5">{es ? "el dinero que entra (impuestos, tasas, ayudas)" : "i soldi che entrano (tasse, tariffe, aiuti)"}</p>
        </div>
        <div className="glass p-4 min-w-0">
          <p className="text-xs text-muted">{es ? "Gastos" : "Spese"} {r.year}</p>
          <p className="tabular text-2xl font-semibold text-magenta mt-1 break-words">{formatEuro(r.gastos)}</p>
          <p className="text-xs text-muted mt-0.5">{es ? "el dinero que gasta en servicios" : "i soldi che spende in servizi"}</p>
        </div>
      </section>

      {(r.debt || r.mayorSalary) && (
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
          {r.debt && (
            <div className="glass p-4 border border-[rgba(251,146,60,0.28)]">
              {/* Titolo in forma di DOMANDA: è esattamente ciò che la gente cerca
                  ("quanto debito ha X"). Vale per tutte le città in un colpo solo. */}
              <h2 className="text-xs text-muted font-normal">
                {es ? `¿Cuánta deuda tiene ${r.name}?` : `Quanto debito ha ${r.name}?`}
                <span className="opacity-90"> · 31/12/{r.debt.year}</span>
              </h2>
              <p className="tabular text-2xl font-semibold text-[#fdba74] mt-1 break-words">
                {r.debt.amount > 0 ? formatEuro(r.debt.amount) : es ? "Sin deuda" : "Nessun debito"}
              </p>
              <p className="text-xs text-muted">
                {es ? "lo que aún debe devolver (préstamos)" : "quello che deve ancora restituire (mutui)"}
                {r.poblacion && r.debt.amount > 0 ? <span className="text-[#fdba74]"> · ≈ {formatEuro(Math.round(r.debt.amount / r.poblacion))} {es ? "por habitante" : "per abitante"}</span> : null}
              </p>
              <a href={r.debt.source.url} target="_blank" rel="noopener noreferrer" className="text-xs text-muted underline hover:text-fg">
                {r.debt.source.name}
              </a>
              <ShareFact
                className="mt-2"
                lang={es ? "es" : "it"}
                text={es
                  ? `🏦 ${r.name} debe ${r.debt.amount > 0 ? formatEuro(r.debt.amount) : "0 €"}. Dato oficial 👀`
                  : `🏦 ${r.name} ha un debito di ${r.debt.amount > 0 ? formatEuro(r.debt.amount) : "0 €"}. Dato ufficiale 👀`}
              />
            </div>
          )}
          {r.mayorSalary && (
            <div className="glass p-4 border border-[rgba(129,140,248,0.28)]">
              {/* Idem: "quanto guadagna il sindaco di X" è una delle ricerche più
                  frequenti e abbiamo il dato per centinaia di comuni. */}
              <h2 className="text-xs text-muted font-normal">
                {es
                  ? r.alcalde ? `¿Quién es ${elAlcalde(r.slug)} de ${r.name} y cuánto cobra?` : `¿Cuánto cobra ${elAlcalde(r.slug)} de ${r.name}?`
                  : `Stipendio ${sit?.f ? "della" : "del"} ${sit?.f ? "sindaca" : "sindaco"} di ${r.name}: quanto guadagna?`}
                <span className="opacity-90"> · {r.year}</span>
              </h2>
              {r.alcalde && (
                <p className="text-lg font-semibold mt-1 leading-tight">
                  {r.alcalde.nombre}
                  {r.alcalde.desde && (
                    <span className="block text-xs text-muted font-normal">
                      {es ? `en el cargo desde el ${r.alcalde.desde}` : `in carica dal ${r.alcalde.desde}`}
                    </span>
                  )}
                </p>
              )}
              {/* Italia: chi è, dal Viminale. Accanto allo stipendio perché chi
                  cerca «stipendio sindaco X» spesso cerca anche il nome. */}
              {sit && (
                <p className="text-lg font-semibold mt-1 leading-tight">
                  {IlSindaco} è {sit.full}
                  <span className="block text-xs text-muted font-normal">
                    {SINDACI_IT.aggiornato ? `aggiornato al ${SINDACI_IT.aggiornato} · ` : ""}
                    <a href={FONTE_SINDACI_IT.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-fg">
                      {FONTE_SINDACI_IT.name}
                    </a>
                  </span>
                </p>
              )}
              <p className="tabular text-2xl font-semibold text-[#a5b4fc] mt-1 break-words">
                {formatEuro(r.mayorSalary.amount)}<span className="text-sm text-muted font-normal">{es ? "/año" : "/anno"}</span>
              </p>
              {/* Al mese: è il numero che la gente confronta col proprio stipendio.
                  In Italia la legge lo fissa al mese; in Spagna è solo annuo/12. */}
              <p className="tabular text-sm text-[#a5b4fc] mt-0.5">
                {es
                  ? `≈ ${formatEuro(monthly(r.mayorSalary.amount))} brutos al mes (si lo repartes en 12)`
                  : `${formatEuro(monthly(r.mayorSalary.amount))} lordi al mese`}
              </p>
              <p className="text-xs text-muted">
                {r.mayorSalary.dedicacion || (es ? "lo marca la ley, según el tamaño del municipio" : "lo fissa la legge, in base agli abitanti")} ·{" "}
                <a href={r.mayorSalary.source.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-fg">
                  {r.mayorSalary.source.name}
                </a>
              </p>
              {/* Pulsante esplicito: funziona anche su telefono, dove la
                  condivisione per selezione viene coperta dal menu di sistema. */}
              <ShareFact
                className="mt-2"
                lang={es ? "es" : "it"}
                text={es
                  ? `🏛️ ${ElAlcalde(r.slug)} de ${r.name} cobra ${formatEuro(r.mayorSalary.amount)} al año. Dato oficial 👀`
                  : `🏛️ ${IlSindaco} di ${r.name}${sit ? `, ${sit.full},` : ""} guadagna ${formatEuro(r.mayorSalary.amount)} all'anno. Dato ufficiale 👀`}
              />
            </div>
          )}
        </section>
      )}

      <ShareBar
        className="mt-6"
        lang={es ? "es" : "it"}
        text={`🏛️ ${r.name}: ${es ? "gasta" : "spende"} ${formatCompact(r.gastos, pais)}${r.mayorSalary ? ` · ${es ? `${elAlcalde(r.slug)} cobra` : `${ilSindaco} guadagna`} ${formatEuro(r.mayorSalary.amount)}` : ""} 👀 ${es ? "datos oficiales" : "dati ufficiali"}`}
      />

      <details data-claro="detail" className="mt-8 glass p-4 sm:p-5 group">
        <summary className="font-semibold cursor-pointer marker:text-cyan flex items-center gap-2 select-none">
          <span className="transition-transform group-open:rotate-90 text-cyan">›</span>
          {es ? "Ver el desglose completo (de dónde viene y a dónde va)" : "Vedi il dettaglio completo (da dove arrivano e dove vanno)"}
        </summary>
        <div className="mt-4 grid md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-lg font-semibold mb-2">{es ? "¿De dónde viene el dinero?" : "Da dove arrivano i soldi?"}</h2>
          <ul className="text-sm">
            {[...r.ingresosByCat].sort((a, b) => b.amount - a.amount).map((c) => (
              <Row key={c.key} c={c} total={r.ingresos} />
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-lg font-semibold mb-2">{es ? "¿A dónde va el gasto?" : "Dove va la spesa?"}</h2>
          <ul className="text-sm">
            {[...r.gastosByCat].sort((a, b) => b.amount - a.amount).map((c) => (
              <Row
                key={c.key}
                c={c}
                total={r.gastos}
                sub={c.children && c.children.length > 1 ? (
                  <ul className="ml-5 mb-1 mt-1">
                    {[...c.children].sort((a, b) => b.amount - a.amount).slice(0, 6).map((sc) => (
                      <li key={sc.key} className="flex justify-between gap-3 text-xs text-muted py-0.5">
                        <span>· {sc.label}</span>
                        <span className="tabular">{formatEuro(sc.amount)}</span>
                      </li>
                    ))}
                  </ul>
                ) : undefined}
              />
            ))}
          </ul>
        </div>
        </div>
      </details>

      <p className="mt-8">
        <Link href="/" className="px-5 py-2.5 rounded-full font-medium text-[#05070f] bg-gradient-to-r from-cyan to-violet hover:brightness-110 transition inline-block">
          {es ? "Ver en el mapa interactivo →" : "Vedi sulla mappa interattiva →"}
        </Link>
      </p>

      <section className="mt-12">
        <h2 className="text-lg font-semibold mb-3">{es ? "Preguntas frecuentes" : "Domande frequenti"}</h2>
        <div className="space-y-2.5">
          {faqs.map((f, i) => (
            <details key={i} className="glass p-4" {...(i === 0 ? { open: true } : {})}>
              <summary className="font-medium cursor-pointer marker:text-cyan">{f.q}</summary>
              <p className="text-sm text-muted mt-2">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {comparePairs.length > 0 && (
        <nav className="mt-12 pt-6 border-t border-[var(--panel-border)]">
          <h2 className="text-sm font-medium text-muted mb-1">{es ? `Compara ${r.name} con otra ciudad` : `Confronta ${r.name} con un'altra città`}</h2>
          <p className="text-xs text-muted mb-3">{es ? "Ingresos, gastos, deuda y sueldo del alcalde, uno al lado del otro." : "Entrate, spese, debito e stipendio del sindaco, fianco a fianco."}</p>
          <div className="flex flex-wrap gap-2">
            {comparePairs.map(({ pair, name }) => (
              <Link key={pair} href={`/${cmpBase}/${pair}/`} className="px-3 py-1.5 rounded-full text-sm border border-[var(--panel-border)] hover:border-cyan hover:text-fg transition">
                {es ? "vs " : "vs "}{name}
              </Link>
            ))}
          </div>
        </nav>
      )}

      <nav className="mt-12 pt-6 border-t border-[var(--panel-border)]">
        <h2 className="text-sm font-medium text-muted mb-3">{es ? "Temas más buscados" : "Temi più cercati"}</h2>
        <div className="flex flex-wrap gap-2">
          {pillars.map((p) => (
            <Link key={p.href} href={p.href} className="px-3 py-1.5 rounded-full text-sm border border-[var(--panel-border)] hover:border-cyan hover:text-fg transition">
              {p.t}
            </Link>
          ))}
        </div>
      </nav>

      {others.length > 0 && (
        <nav className="mt-10 pt-6 border-t border-[var(--panel-border)]">
          <h2 className="text-sm font-medium text-muted mb-3">{es ? "Otras ciudades con datos reales" : "Altre città con dati reali"}</h2>
          <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-sm">
            {others.map((o) => (
              <Link key={o.slug} href={`/${pais}/${o.slug}`} className="text-cyan/80 hover:text-fg">
                {o.name}
              </Link>
            ))}
          </div>
        </nav>
      )}
      <footer className="mt-16 pt-8 border-t border-[var(--panel-border)] text-sm text-muted">
        <p><span className="neon-text font-semibold">Cuentas Claras</span> · {es ? "Hecho en Italia" : "Made in Italy"} 🇮🇹</p>
      </footer>
    </main>
  );
}
