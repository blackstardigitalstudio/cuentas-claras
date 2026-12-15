"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { LocaleProvider, useLocale } from "@/i18n/LocaleProvider";
import SiteNav from "@/components/SiteNav";
import HeroBanner from "@/components/HeroBanner";
import SimpleExplainer from "@/components/SimpleExplainer";
import ShareBar from "@/components/ShareBar";

// DATO ANNUALE 2025 (cifras OFICIALES de cierre, notificación EDP del 21/10/2026).
// Eurostat 21/10/2026 (https://ec.europa.eu/eurostat/web/products-euro-indicators/w/2-21102026-ap):
//   ES 1.698.355 M€ = 100,5% PIB · IT 3.097.093 M€ = 136,7% PIL (2024: 134,3%) ·
//   Grecia 145,4% · zona euro 87,7% → Italia segunda de la UE.
// IT confermato da Istat, notifica EDP 21/10/2026, tabella 1:
//   https://www.istat.it/wp-content/uploads/2026/10/EN_Notifica-21_10_2026.pdf
// Per cápita = deuda ÷ población a 1/1/2026:
//   ES 49.596.499 (INE, ECP 3T 2026: https://www.ine.es/dyngs/Prensa/ECP3T26.htm) → 34.243 €
//   IT 58.943.000 (Istat, Indicatori demografici 2025, provvisorio:
//   https://www.istat.it/comunicato-stampa/indicatori-demografici-anno-2025/) → 52.544 €
const DEBT = [
  { code: "es", flag: "🇪🇸", nameEs: "España", nameIt: "Spagna", totalEs: "1,7 billones €", totalIt: "1.698 miliardi €", pct: 100.5, perCapita: "~34.200 €", accent: "#a5b4fc" },
  { code: "it", flag: "🇮🇹", nameEs: "Italia", nameIt: "Italia", totalEs: "3,1 billones €", totalIt: "3.097 miliardi €", pct: 136.7, perCapita: "~52.500 €", accent: "#34d399" },
];
// ÚLTIMO DATO MENSUAL (septiembre 2026, provisional), MISMA FECHA para los dos países.
// ES: Banco de España, nota del 17/11/2026 → 1.767 mm € = 100,3% PIB (+68,8 mm sobre dic. 2025).
//   A testa ÷ 49.935.642 (INE, 1/10/2026, misma nota ECP3T26) ≈ 35.386 € → ~35.400 €.
// IT: Banca d'Italia, «General government debt and borrowing requirement», uscito il 16/11/2026
//   → 3.211.587 milioni € (agosto rivisto a 3.200.782). Portale statistico (si aggiorna ogni mese):
//   https://statistiche.bancaditalia.it/aggiornamenti/general-government-debt-and-borrowing-requirement/
//   A testa ÷ 58.943.000 (Istat, 1/1/2026 provvisorio) ≈ 54.486 € → ~54.500 €.
const ES_LATEST_URL = "https://www.bde.es/wbe/es/noticias-eventos/actualidad-banco-espana/deuda-aapp-septiembre26.html";
// PDF fisso dell'uscita del 16/11/2026 (il portale sopra cambia ogni mese).
const IT_LATEST_URL = "https://www.bancaditalia.it/pubblicazioni/finanza-pubblica/2026-finanza-pubblica/statistiche_FPI_20261116.pdf";
const EUROSTAT_URL = "https://ec.europa.eu/eurostat/web/products-euro-indicators/w/2-21102026-ap";
const EU_LIMIT = 60; // regla europea (Maastricht): 60% del PIB.
const SCALE = 150; // tope del gráfico de barras (% PIB)

// `aggiornato`: la riga <Aggiornato> (data e fonte del dato) che il page.tsx mette sotto l'H1.
function Inner({ aggiornato }: { aggiornato?: ReactNode }) {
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
          src="/photos/money.jpg"
          alt={t("Monedas de euro", "Monete da un euro")}
          kicker={t("🏦 Deuda pública · cifras oficiales", "🏦 Debito pubblico · cifre ufficiali")}
          title={t("¿CUÁNTO DEBE", "QUANTO DEVE")}
          highlight={t("EL ESTADO?", "LO STATO?")}
          stat={t("1,77 billones €", "3.211,6 miliardi €")}
          statLabel={t("lo que debe España (septiembre 2026)", "quanto deve l'Italia (settembre 2026)")}
          accent="#fdba74"
          accent2="#f472b6"
        />
      </div>
      {aggiornato}
      <header className="pt-5">
        <p className="text-sm md:text-base text-muted max-w-2xl">
          {t(
            "Cuánto debe el Estado en España e Italia, con cifras oficiales. La deuda que tiene el país entero, y cuánto toca por habitante.",
            "Quanto deve lo Stato in Spagna e Italia, con cifre ufficiali. Il debito dell'intero Paese, e quanto tocca a ogni abitante.",
          )}
        </p>
      </header>

      <div className="mt-5">
        <SimpleExplainer title={t("En cristiano", "In parole semplici")} by={t("te lo explica Claro", "te lo spiega Claro")}>
          <p>{t(
            "La deuda pública es todo lo que el Estado ha pedido prestado y aún no ha devuelto. Es como una hipoteca gigante del país entero. Cada año paga intereses (con tus impuestos) y a veces pide más prestado para llegar a fin de mes.",
            "Il debito pubblico è tutto ciò che lo Stato ha preso in prestito e non ha ancora restituito. È come un mutuo gigante di tutto il Paese. Ogni anno paga interessi (con le tue tasse) e a volte chiede altri prestiti per arrivare a fine mese.",
          )}</p>
        </SimpleExplainer>
      </div>

      {/* Dos países. Con il sito in italiano l'Italia va prima (.country-flip, vedi AGENTS.md §1). */}
      <div className="grid sm:grid-cols-2 gap-3 mt-6 country-flip">
        {DEBT.map((d) => (
          <div key={d.code} className={`glass p-5 relative overflow-hidden country-${d.code}`}>
            <span className="absolute inset-x-0 top-0 h-px" style={{ background: `linear-gradient(90deg,transparent,${d.accent},transparent)` }} />
            <p className="text-sm font-semibold">{d.flag} {it ? d.nameIt : d.nameEs}</p>
            <p className="tabular text-3xl font-bold mt-2" style={{ color: d.accent }}>{it ? d.totalIt : d.totalEs}</p>
            <p className="text-xs text-muted">{t("dato anual 2025 · lo que debía a 31 de diciembre", "dato annuale 2025 · quanto doveva al 31 dicembre")}</p>
            <div className="mt-3 grid grid-cols-2 gap-2 text-center">
              <div className="rounded-xl bg-white/5 py-2">
                <p className="tabular font-semibold" style={{ color: d.accent }}>{d.pct.toLocaleString(it ? "it" : "es")}%</p>
                <p className="text-xs text-muted">{t("del PIB", "del PIL")}</p>
              </div>
              <div className="rounded-xl bg-white/5 py-2">
                <p className="tabular font-semibold" style={{ color: d.accent }}>{d.perCapita}</p>
                <p className="text-xs text-muted">{t("por habitante", "a testa")}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <p className="text-xs text-muted mt-3">
        {t(
          "📅 Último dato, septiembre de 2026: España debe 1,77 billones (el 100,3% del PIB, unos 35.400 € por habitante). Italia, 3,21 billones (unos 54.500 € por habitante). Son datos provisionales. Arriba ves el cierre de 2025: el último año completo, con el porcentaje del PIB que usa Europa. Fuentes: ",
          "📅 Ultimo dato, settembre 2026: l'Italia deve 3.211,6 miliardi (circa 54.500 € a testa). La Spagna 1.767 miliardi (il 100,3% del suo PIL, circa 35.400 € a testa). Sono dati provvisori. Qui sopra vedi la fine del 2025: l'ultimo anno chiuso, con la percentuale sul PIL che usa l'Europa. Fonti: ",
        )}
        <a href={ES_LATEST_URL} target="_blank" rel="noopener noreferrer" className="underline hover:text-fg">Banco de España, 17/11/2026</a>
        {" · "}
        <a href={IT_LATEST_URL} target="_blank" rel="noopener noreferrer" className="underline hover:text-fg">Banca d&apos;Italia, 16/11/2026</a>.
      </p>

      {/* % del PIB vs límite UE */}
      <section className="mt-8">
        <h2 className="text-lg md:text-xl font-semibold">📊 {t("Deuda sobre el PIB (y el límite europeo)", "Debito sul PIL (e il limite europeo)")}</h2>
        <p className="text-xs text-muted mb-4">{t("El PIB es todo lo que produce el país en un año. La regla europea dice: no más del 60%.", "Il PIL è tutto ciò che il Paese produce in un anno. La regola europea dice: non oltre il 60%.")}</p>
        <div className="space-y-3">
          {DEBT.map((d) => (
            <div key={d.code}>
              <div className="flex justify-between text-sm mb-1">
                <span className="font-medium">{d.flag} {it ? d.nameIt : d.nameEs}</span>
                <span className="tabular font-semibold" style={{ color: d.accent }}>{d.pct.toLocaleString(it ? "it" : "es")}%</span>
              </div>
              <div className="relative h-3 rounded-full bg-white/5 overflow-hidden">
                <span className="block h-full rounded-full" style={{ width: `${(d.pct / SCALE) * 100}%`, background: `linear-gradient(90deg, ${d.accent}, #f472b6)` }} />
                {/* línea del límite UE (60%) */}
                <span className="absolute top-0 bottom-0 w-px bg-amber-300" style={{ left: `${(EU_LIMIT / SCALE) * 100}%` }} />
              </div>
            </div>
          ))}
          <p className="text-xs text-amber-200">▏ {t("La línea amarilla es el límite europeo: 60% del PIB. Los dos países están muy por encima (cierre de 2025).", "La linea gialla è il limite europeo: 60% del PIL. I due Paesi sono molto sopra (fine 2025).")}</p>
        </div>
      </section>

      <ShareBar className="mt-6" text={t("🏦 En septiembre de 2026 España debía 1,77 billones € (100,3% del PIB, unos 35.400 € por habitante). Italia, 3,21 billones. El límite europeo es el 60%. 👀 Cifras oficiales", "🏦 A settembre 2026 l'Italia doveva 3.211,6 miliardi € (circa 54.500 € a testa). A fine 2025 era il 136,7% del PIL. Il limite europeo è il 60%. 👀 Cifre ufficiali")} />

      {/* FAQ */}
      <section className="mt-10">
        <h2 className="text-lg font-semibold mb-3">{t("Preguntas frecuentes", "Domande frequenti")}</h2>
        <div className="space-y-2.5">
          {(it
            ? [
                { q: "Quanto deve lo Stato italiano?", a: "A settembre 2026 il debito pubblico italiano era di 3.211,6 miliardi di euro (Banca d'Italia, dato provvisorio). A fine 2025 era di 3.097 miliardi, pari al 136,7% del PIL: il secondo più alto dell'Unione Europea dopo la Grecia (145,4%). A fine 2025 erano circa 52.500 € per ogni abitante. Fonte: Istat, Banca d'Italia, Eurostat." },
                { q: "Quanto deve la Spagna?", a: "A settembre 2026 il debito pubblico spagnolo era di 1.767 miliardi di euro, il 100,3% del PIL: circa 35.400 € per abitante (Banco de España, dato provvisorio). A fine 2025 era di 1.698 miliardi, il 100,5% del PIL (Eurostat)." },
                { q: "È un male avere debito?", a: "Un po' di debito è normale. Il problema è quando è troppo: gli interessi da pagare ogni anno si mangiano una fetta del bilancio, soldi che non vanno a scuole, sanità o strade. La regola europea è non superare il 60% del PIL." },
                { q: "Chi presta questi soldi allo Stato?", a: "Investitori che comprano i titoli di Stato (BTP in Italia): banche, fondi, risparmiatori e altri Paesi. Lo Stato promette di restituire con gli interessi." },
                { q: "Quanto debito pubblico c'è per ogni italiano?", a: "Circa 54.500 € a testa a settembre 2026: si ottiene dividendo i 3.211,6 miliardi di debito per i quasi 59 milioni di abitanti. A fine 2025 erano circa 52.500 €. Non è una somma che devi pagare tu personalmente: è il debito dello Stato diviso per quanti siamo." },
                { q: "Perché l'Italia ha un debito pubblico così alto?", a: "Si è accumulato in decenni: per molti anni lo Stato ha speso più di quanto incassava e ha coperto la differenza con nuovi prestiti. A quel punto scattano gli interessi, che fanno crescere il debito anche quando i conti dell'anno migliorano." },
                { q: "Quando l'Italia finirà di pagare il debito pubblico?", a: "Uno Stato non estingue il debito come una famiglia estingue il mutuo: quando un titolo scade ne emette uno nuovo. Quello che conta non è azzerarlo, ma che cresca meno dell'economia — cioè che scenda il rapporto con il PIL (a fine 2025 era il 136,7%, contro un limite europeo del 60%)." },
              ]
            : [
                { q: "¿Cuánto debe España?", a: "En septiembre de 2026 la deuda pública española era de 1,77 billones de euros (1.767 miles de millones), el 100,3% del PIB: unos 35.400 € por habitante. Es un dato provisional del Banco de España. A cierre de 2025 era de 1.698 miles de millones, el 100,5% del PIB (Eurostat)." },
                { q: "¿Cuánto debe Italia?", a: "En septiembre de 2026 la deuda pública italiana llegó a 3,21 billones de euros, según Banca d'Italia (dato provisional): unos 54.500 € por habitante. A cierre de 2025 era de 3.097 miles de millones de euros, el 136,7% del PIB: la segunda más alta de la UE tras Grecia (145,4%). Fuente: Istat, Banca d'Italia, Eurostat." },
                { q: "¿Es malo tener deuda?", a: "Un poco de deuda es normal. El problema es cuando es demasiada: los intereses que hay que pagar cada año se comen una parte del presupuesto, dinero que no va a colegios, sanidad o carreteras. La regla europea es no pasar del 60% del PIB." },
                { q: "¿Quién presta ese dinero al Estado?", a: "Inversores que compran deuda del Estado (bonos): bancos, fondos, ahorradores y otros países. El Estado promete devolverlo con intereses." },
              ]
          ).map((f, i) => (
            <details key={i} className="glass p-4" {...(i === 0 ? { open: true } : {})}>
              <summary className="font-medium cursor-pointer marker:text-cyan">{f.q}</summary>
              <p className="text-sm text-muted mt-2">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <p className="text-xs text-muted mt-6">
        {t("Fuentes: ", "Fonti: ")}
        <a href={ES_LATEST_URL} target="_blank" rel="noopener noreferrer" className="underline hover:text-fg">Banco de España</a>
        {" · "}
        <a href={IT_LATEST_URL} target="_blank" rel="noopener noreferrer" className="underline hover:text-fg">Banca d&apos;Italia</a>
        {" · "}
        <a href={EUROSTAT_URL} target="_blank" rel="noopener noreferrer" className="underline hover:text-fg">Eurostat</a>
        {" · "}
        <a href="https://www.istat.it/wp-content/uploads/2026/10/EN_Notifica-21_10_2026.pdf" target="_blank" rel="noopener noreferrer" className="underline hover:text-fg">Istat</a>
        {" · "}
        <a href="https://www.ine.es/dyngs/Prensa/ECP3T26.htm" target="_blank" rel="noopener noreferrer" className="underline hover:text-fg">INE</a>
        {". "}
        {t("Cierre de 2025 y septiembre de 2026.", "Fine 2025 e settembre 2026.")}
      </p>

      <nav className="mt-8 flex flex-wrap gap-3">
        <Link href="/deuda-municipios/" className="px-5 py-2.5 rounded-full font-medium text-[#05070f] bg-gradient-to-r from-cyan to-violet hover:brightness-110 transition inline-block">
          {t("La deuda de los municipios →", "Il debito dei comuni →")}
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

export default function DeudaNacionalClient({ locale, aggiornato }: { locale?: "es" | "it"; aggiornato?: ReactNode }) {
  return (
    <LocaleProvider force={locale}>
      <Inner aggiornato={aggiornato} />
    </LocaleProvider>
  );
}
