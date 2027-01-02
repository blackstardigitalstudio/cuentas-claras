"use client";

import Link from "next/link";
import { LocaleProvider, useLocale } from "@/i18n/LocaleProvider";
import SiteNav from "@/components/SiteNav";
import HeroBanner from "@/components/HeroBanner";
import SimpleExplainer from "@/components/SimpleExplainer";
import ShareBar from "@/components/ShareBar";

// Cifras OFICIALES. ES: llegan del servidor (faq.ts → POL_ES al año, POL_ES_MES al
// mes), que las importa de las páginas dedicadas: Portal de Transparencia 2025
// (Gobierno, al año), Senado y Congreso 2026 (base al mes: nunca se mezclan en la
// misma tabla, las pagas del diputado no están verificadas). IT: Camera (indennità di un
// deputato). Los diputados italianos cobran además dieta y reembolsos (no es
// «sueldo»), que se indican aparte.
type Cargo = { es: string; it: string; amount: number; href?: { es: string; it: string } };
const POL_IT: Cargo[] = [
  { es: "Presidente de la República", it: "Presidente della Repubblica", amount: 239182 },
  { es: "Diputado (indemnización)", it: "Deputato (indennità)", amount: 125220, href: { es: "/cuanto-gana-un-diputado/", it: "/quanto-guadagna-un-deputato/" } },
];

// "de-DE" pone el punto también en las cifras de 4 dígitos (5.000); "es" no.
// Con céntimos siempre dos cifras: «6.564,40», no «6.564,4».
const numEs = (n: number) => n.toLocaleString("de-DE", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 });

function Section({ code, rows, perMonth, title, sub }: { code: "es" | "it"; rows: Cargo[]; perMonth?: boolean; sub?: { es: string; it: string }; title?: { es: string; it: string } }) {
  const { locale } = useLocale();
  const it = locale === "it";
  const eur = (n: number) => `${numEs(n)} €`;
  const flag = code === "es" ? "🇪🇸" : "🇮🇹";
  const heading = title ? (it ? title.it : title.es) : code === "es" ? (it ? "Spagna" : "España") : "Italia";
  const max = Math.max(...rows.map((r) => r.amount));
  const accent = code === "es" ? "#a5b4fc" : "#34d399";
  return (
    <section className="mt-8">
      <h2 className="text-lg md:text-xl font-semibold mb-1">{flag} {heading}</h2>
      <p className="text-[11px] text-cyan/70 mb-4">{sub ? (it ? sub.it : sub.es) : perMonth
        ? (it ? "Stipendio base lordo al mese, senza rimborsi spese." : "Sueldo base bruto al mes, sin indemnizaciones.")
        : (it ? "Retribuzione lorda all'anno." : "Retribución bruta al año.")}</p>
      <ol className="space-y-1.5">
        {rows.map((r) => (
          <li key={r.es} className="glass flex items-center gap-3 px-3 py-2.5">
            <span className="flex-1 min-w-0">
              {r.href ? (
                <Link href={it ? r.href.it : r.href.es} className="block truncate font-medium underline decoration-white/20 underline-offset-4 hover:decoration-cyan">{it ? r.it : r.es} →</Link>
              ) : (
                <span className="block truncate font-medium">{it ? r.it : r.es}</span>
              )}
              <span className="mt-1 block h-1.5 rounded-full bg-white/5 overflow-hidden">
                <span className="block h-full rounded-full" style={{ width: `${Math.max(10, (r.amount / max) * 100)}%`, background: `linear-gradient(90deg, ${accent}, #22d3ee)` }} />
              </span>
            </span>
            <span className="tabular text-sm font-semibold shrink-0" style={{ color: accent }}>{eur(r.amount)}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

type Faq = { q: string; a: string };

function Inner({ faq, risposta, polEs, polEsMes, polEsMesa }: { faq: Faq[]; risposta: string; polEs: Cargo[]; polEsMes: Cargo[]; polEsMesa: Cargo[] }) {
  const { locale } = useLocale();
  const it = locale === "it";
  const t = (es: string, itx: string) => (it ? itx : es);

  return (
    <main className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 pb-24">
      <SiteNav />
      <div className="mt-6">
        <HeroBanner
          priority
          as="h1"
          src="/photos/justice.jpg"
          alt={t("Edificio institucional", "Edificio istituzionale")}
          kicker={t("🏛️ Sueldos públicos · cifras oficiales", "🏛️ Stipendi pubblici · cifre ufficiali")}
          title={t("¿CUÁNTO COBRA", "QUANTO GUADAGNA")}
          highlight={t("UN POLÍTICO EN ESPAÑA?", "UN POLITICO IN ITALIA?")}
          stat={t("95.944 €", "10.435 €")}
          statLabel={t("al año, el presidente del Gobierno", "al mese, l'indennità di un deputato")}
          accent="#a5b4fc"
          accent2="#34d399"
        />
      </div>
      <header className="pt-5">
        {/* La respuesta directa va arriba: es la que Google y los buscadores con IA citan. */}
        <p className="text-base md:text-lg max-w-2xl">{risposta}</p>
        <p className="text-sm text-muted max-w-2xl mt-2">
          {t(
            "Cifras oficiales de España e Italia. Lo pagas tú con tus impuestos.",
            "Cifre ufficiali di Italia e Spagna. Li paghi tu con le tue tasse.",
          )}
        </p>
      </header>

      <div className="mt-5">
        <SimpleExplainer title={t("En cristiano", "In parole semplici")} by={t("te lo explica Claro", "te lo spiega Claro")}>
          <p>{t(
            "El sueldo de un político sale de tus impuestos. No es un secreto: está publicado. Aquí lo ves claro, con la fuente oficial. Los sueldos de arriba (presidente, ministros) los fija la ley; diputados y senadores cobran una cantidad fija cada mes.",
            "Lo stipendio di un politico esce dalle tue tasse. Non è un segreto: è pubblicato. Qui lo vedi chiaro, con la fonte ufficiale. Gli stipendi in alto (presidente, ministri) li fissa la legge; deputati e senatori prendono una cifra fissa ogni mese.",
          )}</p>
        </SimpleExplainer>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-3 gap-3 mt-6">
        {[
          { v: "95.944 €", l: t("Presidente (España)", "Presidente (Spagna)"), c: "#a5b4fc" },
          { v: "10.435 €", l: t("Diputado IT (al mes)", "Deputato IT (al mese)"), c: "#34d399" },
          { v: "239.182 €", l: t("Presidente Rep. (Italia)", "Presidente Rep. (Italia)"), c: "#22d3ee" },
        ].map((k) => (
          <div key={k.l} className="glass p-4 text-center">
            <p className="tabular text-lg md:text-2xl font-semibold" style={{ color: k.c }}>{k.v}</p>
            <p className="text-[11px] text-muted mt-1">{k.l}</p>
          </div>
        ))}
      </div>

      <Section code="es" rows={polEs} title={{ es: "España · Gobierno", it: "Spagna · Governo" }} />
      <Section code="es" rows={polEsMes} perMonth title={{ es: "España · Congreso y Senado", it: "Spagna · Congreso e Senado" }} />
      <Section code="es" rows={polEsMesa} perMonth title={{ es: "¿Y el presidente del Congreso?", it: "Spagna · i vertici del Congreso" }}
        sub={{ es: "Bruto al mes: la base de diputado más los complementos del cargo. Suma nuestra.", it: "Lordo al mese: la base da deputato più le indennità di carica. Somma nostra." }} />
      <p className="text-[11px] text-muted mt-3">{t("Fuente: ", "Fonte: ")}
        <a href="https://transparencia.gob.es/publicidad-activa/por-materias/altos-cargos/retribuciones" target="_blank" rel="noopener noreferrer" className="underline hover:text-fg">{t("Portal de Transparencia (España), 2025", "Portale Trasparenza (Spagna), 2025")}</a>
        {" / "}
        <a href="https://www.congreso.es/es/cem/regecodip" target="_blank" rel="noopener noreferrer" className="underline hover:text-fg">{t("Congreso de los Diputados, 2026", "Congreso de los Diputados, 2026")}</a>
        {" / "}
        <a href="https://www.senado.es/web/composicionorganizacion/senadores/regimeneconomico/index.html" target="_blank" rel="noopener noreferrer" className="underline hover:text-fg">{t("Senado, 2026", "Senado, 2026")}</a>.
      </p>

      <section className="mt-8 glass p-5 border border-cyan/25">
        <h2 className="text-lg font-semibold mb-2">➕ {t("También te preguntas", "Ti chiedi anche")}</h2>
        <div className="flex flex-wrap gap-3">
          {(it
            ? [["/quanto-guadagna-un-presidente-di-regione/", "Presidente di Regione"], ["/pensione-parlamentari-vitalizi/", "Vitalizi e pensioni"], ["/quanto-prende-uno-scrutatore/", "Scrutatore al seggio"]]
            : [["/cuanto-cobra-un-presidente-autonomico/", "Presidente autonómico"], ["/cuanto-cobra-un-expresidente/", "Expresidente del Gobierno"], ["/cuanto-cobra-una-mesa-electoral/", "Mesa electoral"]]
          ).map(([href, l]) => (
            <Link key={href} href={href} className="px-5 py-2.5 min-h-[44px] rounded-full font-medium border border-[var(--panel-border)] hover:border-cyan transition inline-flex items-center">{l} →</Link>
          ))}
        </div>
      </section>

      <Section code="it" rows={POL_IT} />
      <p className="text-[11px] text-muted mt-3">
        {t(
          "La indemnización (sueldo) de un diputado italiano es de 10.435 € brutos al mes (≈125.220 €/año). Además cobra una dieta de 3.503 €/mes y otros reembolsos (para gastos, no es sueldo). El presidente Mattarella redujo voluntariamente su asignación a 179.836 €. Fuente: ",
          "L'indennità (stipendio) di un deputato italiano è di 10.435 € lordi al mese (≈125.220 €/anno). In più prende una diaria di 3.503 €/mese e altri rimborsi (per le spese, non è stipendio). Il presidente Mattarella ha ridotto volontariamente il suo assegno a 179.836 €. Fonte: ",
        )}
        <a href="https://www.camera.it/deputati/trattamento-economico" target="_blank" rel="noopener noreferrer" className="underline hover:text-fg">Camera</a>.
      </p>

      <ShareBar className="mt-6" text={t("🏛️ El presidente del Gobierno español cobra 95.944 €/año. Un diputado italiano: 10.435 €/mes solo de indemnización (≈125.220 €/año). 👀 Cifras oficiales", "🏛️ Il presidente del Governo spagnolo prende 95.944 €/anno. Un deputato italiano: 10.435 €/mese solo di indennità (≈125.220 €/anno). 👀 Cifre ufficiali")} />

      {/* Comparación curiosa */}
      <section className="mt-10 glass p-5">
        <h2 className="text-lg font-semibold mb-2">🤔 {t("Un dato curioso", "Un dato curioso")}</h2>
        <p className="text-sm text-muted">
          {t(
            "El presidente del Gobierno de España (95.944 €/año) cobra menos que un diputado italiano solo con su indemnización (≈125.220 €/año), sin contar dietas.",
            "Il presidente del Governo spagnolo (95.944 €/anno) guadagna meno di un deputato italiano con la sola indennità (≈125.220 €/anno), senza contare le diarie.",
          )}
        </p>
      </section>

      {/* FAQ */}
      <section className="mt-10">
        <h2 className="text-lg font-semibold mb-3">{t("Preguntas frecuentes", "Domande frequenti")}</h2>
        <div className="space-y-2.5">
          {faq.map((f, i) => (
            <details key={i} className="glass p-4" {...(i === 0 ? { open: true } : {})}>
              <summary className="font-medium cursor-pointer marker:text-cyan">{f.q}</summary>
              <p className="text-sm text-muted mt-2">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Las páginas dedicadas, una por cargo: el hub no repite su detalle. */}
      <section className="mt-10">
        <h2 className="text-lg font-semibold mb-3">{t("Cargo a cargo", "Carica per carica")}</h2>
        <div className="grid gap-2.5 sm:grid-cols-2">
          {[
            { href: it ? "/quanto-guadagna-un-deputato/" : "/cuanto-gana-un-diputado/", l: t("🏛️ ¿Cuánto gana un diputado?", "🏛️ Quanto guadagna un deputato? Il netto") },
            { href: it ? "/quanto-guadagna-un-senatore-in-spagna/" : "/cuanto-cobra-un-senador/", l: t("🏛️ ¿Cuánto cobra un senador?", "🏛️ Quanto guadagna un senatore in Spagna?") },
            { href: it ? "/quanto-guadagna-un-ministro/" : "/cuanto-cobra-un-ministro/", l: t("🏛️ ¿Cuánto cobra un ministro y el presidente?", "🏛️ Quanto guadagna un ministro? E il premier?") },
            { href: it ? "/quanto-costano-le-elezioni/" : "/cuanto-cobra-un-partido-por-voto/", l: t("🗳️ ¿Cuánto cobra un partido por cada voto?", "🗳️ Quanto costa votare?") },
            { href: it ? "/due-per-mille-partiti/" : "/subvenciones-partidos-politicos/", l: t("🏛️ ¿Cuánto reciben los partidos al año?", "🏛️ Il 2 per mille ai partiti: chi prende di più?") },
          ].map((x) => (
            <Link key={x.href} href={x.href} className="glass px-4 py-3 min-h-[44px] flex items-center font-medium hover:border-cyan transition">
              {x.l} <span className="ml-auto text-cyan">→</span>
            </Link>
          ))}
        </div>
      </section>

      <nav className="mt-10 flex flex-wrap gap-3">
        <Link href={it ? "/stipendi-sindaci/" : "/sueldos-alcaldes/"} className="px-5 py-2.5 rounded-full font-medium text-[#05070f] bg-gradient-to-r from-cyan to-violet hover:brightness-110 transition inline-block">
          {t("Los sueldos de los alcaldes →", "Gli stipendi dei sindaci →")}
        </Link>
        <Link href="/" className="px-5 py-2.5 rounded-full font-medium border border-[var(--panel-border)] hover:border-cyan transition inline-block">
          {t("Buscar tu ciudad", "Cerca la tua città")}
        </Link>
      </nav>

      <footer className="mt-16 pt-8 border-t border-[var(--panel-border)] text-sm text-muted">
        <p><span className="neon-text font-semibold">Cuentas Claras</span> · Made in Italy 🇮🇹</p>
      </footer>
    </main>
  );
}

// Las FAQ y la respuesta llegan del servidor (./faq.ts): así el JSON-LD y lo
// que se ve son el mismo texto, y los datos de rankings no entran en el bundle.
export default function PoliticosClient({ locale, faq, risposta, polEs, polEsMes, polEsMesa }: { locale?: "es" | "it"; faq: Faq[]; risposta: string; polEs: Cargo[]; polEsMes: Cargo[]; polEsMesa: Cargo[] }) {
  return (
    <LocaleProvider force={locale}>
      <Inner faq={faq} risposta={risposta} polEs={polEs} polEsMes={polEsMes} polEsMesa={polEsMesa} />
    </LocaleProvider>
  );
}
