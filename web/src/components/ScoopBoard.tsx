"use client";

import { useLocale } from "@/i18n/LocaleProvider";
import newsData from "@/data/news.json";
import ScoopSection from "./ScoopSection";
import HeroBanner from "./HeroBanner";

type NewsItem = { title: string; source: string; url: string; date: string | null };
const NEWS = newsData as Record<string, NewsItem[]>;

// Temi che sono «casi» veri (inchieste, condanne, sprechi). Fuori: difesa, tasse,
// stipendi e trasparenza, che sono notizie sui soldi pubblici ma non scandali.
const CASE_THEMES = ["scoop", "funds", "verdicts", "waste", "investigations", "works", "subsidies", "nepotism", "sanctions"];
const DAY = 86_400_000;

// Numero in apertura, calcolato AL BUILD dai dati delle notizie (mai scritto a mano).
// Riferimento = la notizia più recente del file: news.json si rigenera subito prima di
// ogni build (cron), quindi coincide col giorno del build. Usare Date.now() qui darebbe
// un numero diverso tra HTML statico e browser (errore di hydration).
function recentCases(loc: "es" | "it") {
  const items = CASE_THEMES.flatMap((th) => NEWS[`${loc}_${th}`] || []);
  const seen = new Set<string>();
  const unique = items.filter((n) => (seen.has(n.url) ? false : (seen.add(n.url), true)));
  const times = unique.map((n) => (n.date ? Date.parse(n.date) : NaN)).filter((x) => !Number.isNaN(x));
  if (!times.length) return { n: unique.length, last30: false };
  const newest = Math.max(...times);
  const n = times.filter((x) => x >= newest - 30 * DAY).length;
  // Con pochissimi casi recenti il numero non dice niente: si mostra il totale raccolto.
  return n >= 3 ? { n, last30: true } : { n: unique.length, last30: false };
}
const COUNT = { es: recentCases("es"), it: recentCases("it") };

// Cuerpo de la página /escandalos: cabecera + los filones temáticos + aviso legal.
// Los primeros cinco filones se ven enseguida; el resto va en un <details>: la página
// es más corta pero el HTML estático sigue completo (Google lo lee igual).
export default function ScoopBoard() {
  const { m, locale } = useLocale();
  const it = locale === "it";
  const c = it ? COUNT.it : COUNT.es;
  const statLabel = c.last30
    ? (it ? "notizie negli ultimi 30 giorni" : "noticias en los últimos 30 días")
    : (it ? "notizie raccolte dai giornali" : "noticias recogidas de la prensa");
  return (
    <>
      <div className="pt-6">
        <HeroBanner
          priority
          as="h1"
          src="/photos/justice.jpg"
          alt={it ? "Palazzo di giustizia" : "Palacio de justicia"}
          kicker={m.scoop.eyebrow}
          title={it ? "SCANDALI DEI" : "ESCÁNDALOS DEL"}
          highlight={it ? "SOLDI PUBBLICI" : "DINERO PÚBLICO"}
          stat={String(c.n)}
          statLabel={statLabel}
          accent="#ff5252"
          accent2="#f472b6"
        />
        <p className="text-sm md:text-base text-muted mt-4 max-w-2xl">{m.scoop.subtitle}</p>
      </div>

      <ScoopSection theme="scoop" />
      <ScoopSection theme="funds" />
      <ScoopSection theme="verdicts" />
      <ScoopSection theme="waste" />
      <ScoopSection theme="investigations" />

      <details className="group mt-12">
        <summary className="glass cursor-pointer list-none [&::-webkit-details-marker]:hidden min-h-11 px-5 py-3 flex items-center justify-between gap-3 font-medium hover:border-cyan transition">
          <span>
            {it
              ? "Altri temi: opere, contributi, parentopoli, sanzioni, stipendi, tasse, trasparenza, difesa"
              : "Más temas: obras, subvenciones, enchufes, sanciones, sueldos, impuestos, transparencia, defensa"}
          </span>
          <span aria-hidden className="text-cyan transition group-open:rotate-180">▾</span>
        </summary>
        <ScoopSection theme="works" />
        <ScoopSection theme="subsidies" />
        <ScoopSection theme="nepotism" />
        <ScoopSection theme="sanctions" />
        <ScoopSection theme="salaries" />
        <ScoopSection theme="taxes" />
        <ScoopSection theme="transparency" />
        <ScoopSection theme="defense" />
      </details>

      <p className="mt-12 text-xs leading-relaxed text-muted max-w-4xl border-t border-[var(--panel-border)] pt-5">
        {m.scoop.disclaimer}
      </p>
    </>
  );
}
