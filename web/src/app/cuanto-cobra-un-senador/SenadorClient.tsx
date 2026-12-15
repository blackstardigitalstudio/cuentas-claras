"use client";

import Link from "next/link";
import { LocaleProvider, useLocale } from "@/i18n/LocaleProvider";
import SiteNav from "@/components/SiteNav";
import HeroBanner from "@/components/HeroBanner";
import SimpleExplainer from "@/components/SimpleExplainer";
import ShareBar from "@/components/ShareBar";
import {
  ASIG, PAGAS, IND_FUERA, IND_MADRID, COMPLEMENTI, TAXI_ANNO, EURO_KM, DIETA_ES, DIETA_EXT,
  DIP_ASIG, DEP_IT, ASIG_ANNO, MESE_FUERA, MESE_MADRID, ANNO_FUERA, ANNO_MADRID, DIFF_DIP,
  FUENTES, eur, type Faq,
} from "./dati";

// Quanto prende un senatore spagnolo. Cifre del Senado (15/09/2026): il dettaglio
// delle fonti e dei calcoli è in ./dati.ts. La pagina IT parla della Spagna: dell'Italia
// c'è solo il confronto con il deputato (Camera), niente cifre del Senato italiano.

function Fonte({ f, label }: { f: { url: string }; label: string }) {
  return <a href={f.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-fg">{label}</a>;
}

function Inner({ faq, risposta }: { faq: Faq[]; risposta: string }) {
  const { locale } = useLocale();
  const it = locale === "it";
  const t = (es: string, itx: string) => (it ? itx : es);
  const e = (n: number) => eur(n, it);

  const kpi = [
    { v: e(ASIG), l: t("al mes de base", "al mese di base"), c: "#a5b4fc" },
    { v: e(Math.round(ASIG_ANNO)), l: t(`al año de base (${PAGAS} pagas)`, `l'anno di base (${PAGAS} mensilità)`), c: "#22d3ee" },
    { v: e(Math.floor(MESE_FUERA)), l: t("al mes con la indemnización, si es de fuera de Madrid", "al mese con il rimborso spese, se eletto fuori Madrid"), c: "#34d399" },
  ];

  const righe = [
    { k: t("Asignación (paga IRPF)", "Base (paga le tasse)"), fuera: ASIG, madrid: ASIG },
    { k: t("Indemnización para gastos (sin IRPF)", "Rimborso spese (esentasse)"), fuera: IND_FUERA, madrid: IND_MADRID },
    { k: t("Total al mes", "Totale al mese"), fuera: MESE_FUERA, madrid: MESE_MADRID, forte: true },
    { k: t(`Total al año (${PAGAS} pagas)`, `Totale l'anno (${PAGAS} mensilità)`), fuera: ANNO_FUERA, madrid: ANNO_MADRID, forte: true },
  ];

  return (
    <main className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 pb-24">
      <SiteNav />
      <div className="mt-6">
        <HeroBanner
          priority
          as="h1"
          src="/photos/justice.jpg"
          alt={t("Edificio institucional", "Edificio istituzionale")}
          kicker={t("🏛️ Senado · 2026", "🏛️ Senado spagnolo · 2026")}
          title={t("¿CUÁNTO COBRA", "QUANTO GUADAGNA")}
          highlight={t("UN SENADOR?", "UN SENATORE IN SPAGNA?")}
          stat={e(ASIG)}
          statLabel={t(`brutos al mes, en ${PAGAS} pagas`, `lordi al mese, per ${PAGAS} mensilità`)}
          accent="#a5b4fc"
          accent2="#34d399"
        />
      </div>

      <header className="pt-5">
        {/* La risposta diretta va in alto: è quella che citano Google e le AI. */}
        <p className="text-base md:text-lg max-w-2xl">{risposta}</p>
        <p className="text-sm text-muted max-w-2xl mt-2">
          {t(
            "Los senadores elegidos el 29 de noviembre empiezan el 23 de diciembre. Esto es lo que cobrarán con las cifras actuales del Senado.",
            "I senatori eletti in Spagna il 29 novembre entrano in carica il 23 dicembre. Ecco quanto prenderanno con le cifre attuali del Senado.",
          )}{" "}
          <Fonte f={FUENTES.boeDisolucion} label={t("BOE, Real Decreto 806/2026", "BOE, Real Decreto 806/2026")} />.
        </p>
      </header>

      <div className="mt-5" data-claro="explainer">
        <SimpleExplainer title={t("En cristiano", "In parole semplici")} by={t("te lo explica Claro", "te lo spiega Claro")}>
          <p>{t(
            "Piensa en tu nómina. Todo lo que cobras paga IRPF. Con un senador no pasa lo mismo.",
            "Pensa alla tua busta paga. Su tutto quello che prendi paghi le tasse. Per un senatore spagnolo non è così.",
          )}</p>
          <p>{t(
            `Cobra dos cosas. La primera es la base: ${e(ASIG)} al mes, igual para todos. Esa paga IRPF, como tu sueldo. La segunda es una ayuda para dormir y comer en Madrid: ${e(IND_FUERA)} si viene de fuera, ${e(IND_MADRID)} si es de Madrid. Esa no paga nada.`,
            `Prende due cose. La prima è la base: ${e(ASIG)} al mese, uguale per tutti. Su quella paga le tasse, come te. La seconda è un rimborso per dormire e mangiare a Madrid: ${e(IND_FUERA)} se arriva da fuori, ${e(IND_MADRID)} se è di Madrid. Su quella non paga niente.`,
          )}</p>
          <p>{t(
            `El truco: la parte sin impuestos puede ser más de la mitad de la base. Y otra cosa que casi nadie sabe: de base, un senador cobra ${e(DIFF_DIP)} al mes más que un diputado.`,
            `Il trucco: la parte esentasse può valere più di metà della base. E un'altra cosa che quasi nessuno sa: di base, un senatore spagnolo prende ${e(DIFF_DIP)} al mese più di un deputato.`,
          )}</p>
        </SimpleExplainer>
      </div>

      {/* I tre numeri */}
      <div className="grid grid-cols-3 gap-3 mt-6">
        {kpi.map((k) => (
          <div key={k.l} className="glass p-4 text-center">
            <p className="tabular text-base md:text-2xl font-semibold" style={{ color: k.c }}>{k.v}</p>
            <p className="text-[11px] text-muted mt-1">{k.l}</p>
          </div>
        ))}
      </div>

      {/* Riga per riga */}
      <section className="mt-10">
        <h2 className="text-lg md:text-xl font-semibold">💶 {t("Lo que cobra un senador, línea a línea", "Quanto prende un senatore, riga per riga")}</h2>
        <p className="text-xs text-cyan/70 mb-4">{t(
          "Euros brutos. Depende de dónde lo eligen: fuera de Madrid o en Madrid.",
          "Euro lordi. Dipende da dove è stato eletto: fuori Madrid o a Madrid.",
        )}</p>
        <div className="glass p-3 sm:p-4 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs text-muted text-left">
                <th className="font-normal pb-2 pr-2">{t("Concepto", "Voce")}</th>
                <th className="font-normal pb-2 px-2 text-right">{t("Fuera de Madrid", "Fuori Madrid")}</th>
                <th className="font-normal pb-2 pl-2 text-right">{t("De Madrid", "Di Madrid")}</th>
              </tr>
            </thead>
            <tbody>
              {righe.map((r) => (
                <tr key={r.k} className="border-t border-white/5">
                  <td className={`py-2 pr-2 ${r.forte ? "font-semibold" : ""}`}>{r.k}</td>
                  <td className={`py-2 px-2 text-right tabular whitespace-nowrap ${r.forte ? "font-semibold text-emerald-300" : ""}`}>{e(r.fuera)}</td>
                  <td className={`py-2 pl-2 text-right tabular whitespace-nowrap ${r.forte ? "font-semibold text-emerald-300" : ""}`}>{e(r.madrid)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-muted mt-3">
          {t("Fuente: ", "Fonte: ")}<Fonte f={FUENTES.senado} label={t("Senado, régimen económico (15/09/2026)", "Senado, régimen económico (15/09/2026)")} />
          {t(
            `. Los totales son cálculo nuestro: cada parte por ${PAGAS} pagas. La indemnización no paga IRPF (art. 17.2 b de la Ley 35/2006).`,
            `. I totali sono un nostro calcolo: ogni voce per ${PAGAS} mensilità. Il rimborso spese è esentasse (art. 17.2 b della Ley 35/2006).`,
          )}
        </p>
      </section>

      {/* Complementi per incarico */}
      <section className="mt-10">
        <h2 className="text-lg md:text-xl font-semibold">🪑 {t("Si tiene un cargo, cobra más", "Se ha un incarico, prende di più")}</h2>
        <p className="text-xs text-cyan/70 mb-4">{t(
          `Euros brutos al mes, además de la asignación de ${e(ASIG)}. También en ${PAGAS} pagas y con IRPF.`,
          `Euro lordi al mese, in più della base di ${e(ASIG)}. Anche questi per ${PAGAS} mensilità e con le tasse.`,
        )}</p>
        <div className="space-y-3">
          {COMPLEMENTI.map((g) => (
            <div key={g.gruppo.es} className="glass p-4">
              <p className="text-sm font-semibold mb-2">{it ? g.gruppo.it : g.gruppo.es}</p>
              <ul className="space-y-1.5">
                {g.righe.map((r) => (
                  <li key={r.es} className="flex items-baseline justify-between gap-3">
                    <span className="text-sm">{it ? r.it : r.es}</span>
                    <span className="tabular text-sm font-semibold text-violet-300 text-right shrink-0">
                      {r.importi.map((n) => `+${e(n)}`).join(" ")}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="text-sm text-muted mt-3">{t(
          "¿Se suman? Casi nunca: si tiene dos cargos, cobra uno. Hay dos excepciones. El presidente del Senado puede sumar el de presidente de una comisión. Y el portavoz de un grupo, o su adjunto, puede sumar un cargo en una comisión.",
          "Si sommano? Quasi mai: con due incarichi ne prende uno. Ci sono due eccezioni. Il presidente del Senado può sommare quello di presidente di una commissione. E il capogruppo, o il suo vice, può sommare un incarico in una commissione.",
        )}</p>
        <p className="text-xs text-muted mt-2">
          {t("Fuente: ", "Fonte: ")}<Fonte f={FUENTES.senado} label={t("Senado, régimen económico (15/09/2026)", "Senado, régimen económico (15/09/2026)")} />
          {t(
            ". El presidente, los vicepresidentes y los secretarios de la Mesa cobran dos cantidades por el cargo: las dos están en la tabla.",
            ". Presidente, vicepresidenti e segretari della Mesa prendono due somme per l'incarico: sono tutte e due in tabella.",
          )}
        </p>
      </section>

      {/* Rimborsi: non sono stipendio */}
      <section className="mt-10 glass p-5 border border-amber-400/25">
        <h2 className="text-lg font-semibold mb-2">🧾 {t("Lo que no es sueldo", "Quello che non è stipendio")}</h2>
        <p className="text-sm text-muted mb-3">{t(
          "Son pagos para moverse por el trabajo. No van a la nómina.",
          "Sono soldi per spostarsi per lavoro. Non finiscono in busta paga.",
        )}</p>
        <ul className="space-y-2 text-sm">
          <li>🚕 {t(
            `Taxi: una tarjeta con hasta ${e(TAXI_ANNO)} al año, solo dentro de la Comunidad de Madrid.`,
            `Taxi: una tessera fino a ${e(TAXI_ANNO)} l'anno, solo dentro la Comunidad de Madrid.`,
          )}</li>
          <li>🚗 {t(
            `Coche propio: ${e(EURO_KM)} por kilómetro, más los peajes, si va al Senado por trabajo.`,
            `Auto propria: ${e(EURO_KM)} al chilometro, più i pedaggi, se va al Senado per lavoro.`,
          )}</li>
          <li>✈️ {t(
            "Avión, tren, autobús o barco: lo paga el Senado.",
            "Aereo, treno, autobus o nave: paga il Senado.",
          )}</li>
          <li>🧳 {t(
            `Dietas: ${e(DIETA_ES)} al día en España y ${e(DIETA_EXT)} fuera, solo en viajes oficiales. Por ir a plenos y comisiones no hay dieta.`,
            `Diarie: ${e(DIETA_ES)} al giorno in Spagna e ${e(DIETA_EXT)} all'estero, solo per le missioni ufficiali. Per andare in aula o in commissione non c'è diaria.`,
          )}</li>
        </ul>
        <p className="text-xs text-muted mt-3">{t("Fuente: ", "Fonte: ")}<Fonte f={FUENTES.senado} label={t("Senado, indemnizaciones y ayudas", "Senado, indemnizaciones y ayudas")} />.</p>
      </section>

      {/* Senatore o deputato */}
      <section className="mt-10 glass p-5 border border-cyan/25">
        <h2 className="text-lg font-semibold mb-2">⚖️ {t("¿Senador o diputado?", "Senatore o deputato?")}</h2>
        <p className="text-sm text-muted">{t(
          `De base cobra más el senador: ${e(ASIG)} al mes. Un diputado del Congreso, ${e(DIP_ASIG)}. La diferencia es de ${e(DIFF_DIP)} al mes (cálculo nuestro).`,
          `In Spagna, di base prende di più il senatore: ${e(ASIG)} al mese. Un deputato del Congreso, ${e(DIP_ASIG)}. La differenza è di ${e(DIFF_DIP)} al mese (calcolo nostro).`,
        )}</p>
        {it && (
          <p className="text-sm text-muted mt-2">
            {`E un deputato italiano? Prende ${e(DEP_IT)} lordi al mese di indennità, secondo la Camera. Ma tasse, pensione e rimborsi sono diversi: il confronto va preso con le pinze. `}
            <Fonte f={FUENTES.camera} label="Camera dei deputati" />.
          </p>
        )}
        <p className="text-xs text-muted mt-2">
          {t("Fuente: ", "Fonte: ")}<Fonte f={FUENTES.congreso} label={t("Congreso, régimen económico (1/12/2026)", "Congreso, régimen económico (1/12/2026)")} />.
        </p>
        <Link href={it ? "/quanto-guadagna-un-deputato/" : "/cuanto-gana-un-diputado/"} className="mt-3 inline-block text-sm font-medium text-cyan underline hover:text-fg">
          {t("¿Cuánto gana un diputado? →", "E un deputato quanto guadagna? →")}
        </Link>
      </section>

      <ShareBar className="mt-6" lang={it ? "it" : "es"} text={t(
        `🏛️ Un senador cobra ${e(ASIG)} al mes de base, en ${PAGAS} pagas 👀 Cifras oficiales del Senado`,
        `🏛️ Un senatore spagnolo prende ${e(ASIG)} al mese di base, per ${PAGAS} mensilità 👀 Cifre ufficiali del Senado`,
      )} />

      {/* FAQ: stesso testo del JSON-LD */}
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

      <nav className="mt-10 flex flex-wrap gap-3">
        <Link href={it ? "/stipendi-politici/" : "/sueldos-politicos/"} className="px-5 py-2.5 rounded-full font-medium text-[#05070f] bg-gradient-to-r from-cyan to-violet hover:brightness-110 transition inline-block">
          {t("Todos los sueldos de los políticos →", "Tutti gli stipendi dei politici →")}
        </Link>
        <Link href={it ? "/quanto-guadagna-un-deputato/" : "/cuanto-gana-un-diputado/"} className="px-5 py-2.5 rounded-full font-medium border border-[var(--panel-border)] hover:border-cyan transition inline-block">
          {t("¿Y un diputado?", "E un deputato?")}
        </Link>
        <Link href={it ? "/quanto-guadagna-un-ministro/" : "/cuanto-cobra-un-ministro/"} className="px-5 py-2.5 rounded-full font-medium border border-[var(--panel-border)] hover:border-cyan transition inline-block">
          {t("¿Y un ministro?", "E un ministro?")}
        </Link>
        <Link href={it ? "/stipendi-sindaci/" : "/sueldos-alcaldes/"} className="px-5 py-2.5 rounded-full font-medium border border-[var(--panel-border)] hover:border-cyan transition inline-block">
          {t("¿Y un alcalde?", "E un sindaco?")}
        </Link>
      </nav>

      <footer className="mt-16 pt-8 border-t border-[var(--panel-border)] text-sm text-muted">
        <p><span className="neon-text font-semibold">Cuentas Claras</span> · Made in Italy 🇮🇹</p>
      </footer>
    </main>
  );
}

// FAQ e risposta arrivano dal server (./dati.ts): così il JSON-LD e quello che si vede
// sono lo stesso testo.
export default function SenadorClient({ locale, faq, risposta }: { locale?: "es" | "it"; faq: Faq[]; risposta: string }) {
  return (
    <LocaleProvider force={locale}>
      <Inner faq={faq} risposta={risposta} />
    </LocaleProvider>
  );
}
