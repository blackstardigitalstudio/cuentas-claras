"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { LocaleProvider, useLocale } from "@/i18n/LocaleProvider";
import SiteNav from "@/components/SiteNav";
import HeroBanner from "@/components/HeroBanner";
import SimpleExplainer from "@/components/SimpleExplainer";
import ShareBar from "@/components/ShareBar";
import ShareFact from "@/components/ShareFact";
import ScoopSection from "@/components/ScoopSection";
import { FONTI } from "@/lib/jsonld";
import {
  ANNI, STIME, IT_SERIE, ES_SERIE, IT_PIL_SERIE, ES_PIL_SERIE, PIL, BM_PIL_2025, NATO_2026, NATO_MEDIA_2026, MINISTERO_IT, FONTI_DIFESA,
  MILITARI, VOCI, PIANO_ES, PIANO_ES_TOTALE, SIPRI, OBIETTIVO,
  FAQ_IT, FAQ_ES, STIPENDI_IT, STIPENDI_ES, IT_TOT, ES_TOT, IT_TESTA, ES_TESTA, IT_SALTO, ES_SALTO, IT_VOLTE, ES_VOLTE,
  ES_ARMI_2024, ES_ARMI_2025, ES_ARMI_SU_10, anno, pct, mldIt, numEs, numIt, type Voci,
} from "./dati";

// Spesa militare (difesa, armi, soldati) di Italia e Spagna. Cifre NATO, SIPRI e
// La Moncloa: il dettaglio delle fonti è in ./dati.ts.

const mld = (milioni: number, it: boolean) =>
  it ? `${(milioni / 1000).toLocaleString("it", { maximumFractionDigits: 1 })} miliardi €` : `${numEs(milioni)} M€`;
const eur = (n: number, it: boolean) => `${it ? numIt(n) : numEs(n)} €`;

// Italia: quale voce è cresciuta di più dal 2024 al 2025 (calcolato dalle tabelle NATO 8a/8b).
const CRESCITA_IT = (["persone", "armi", "altro", "infra"] as const)
  .map((k) => ({ k, da: (anno(2024, IT_SERIE) * VOCI.it[2024][k]) / 100, a: (anno(2025, IT_SERIE) * VOCI.it[2025][k]) / 100 }))
  .sort((x, y) => y.a - y.da - (x.a - x.da));
const NOME_VOCE = {
  persone: { es: "personas (sueldos y pensiones)", it: "persone (stipendi e pensioni)" },
  armi: { es: "armas y equipo", it: "armi e mezzi" },
  altro: { es: "funcionamiento y lo no desglosado", it: "funzionamento e non dettagliato" },
  infra: { es: "cuarteles y bases", it: "caserme e basi" },
};

function Fonte({ f, label }: { f: { url: string }; label: string }) {
  return <a href={f.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-fg">{label}</a>;
}

// La tabella anno per anno di un Paese: prima l'anno più recente. Quattro colonne corte,
// stanno a 375px senza scorrere.
function TabellaAnni({ paese, it }: { paese: "es" | "it"; it: boolean }) {
  const t = (es: string, itx: string) => (it ? itx : es);
  const euro = paese === "es" ? ES_SERIE : IT_SERIE;
  const pil = paese === "es" ? ES_PIL_SERIE : IT_PIL_SERIE;
  const righe = ANNI.map((a, i) => ({ a, e: euro[i], p: pil[i], d: i ? (euro[i] / euro[i - 1] - 1) * 100 : null })).reverse();
  return (
    <div className="glass p-3 sm:p-4">
      <table className="w-full text-sm">
        <caption className="sr-only">{paese === "es" ? t("Gasto en defensa de España por años", "Spesa per la difesa della Spagna anno per anno") : t("Gasto en defensa de Italia por años", "Spese militari dell'Italia anno per anno")}</caption>
        <thead>
          <tr className="text-xs text-muted text-left">
            <th scope="col" className="font-normal pb-2 pr-2">{t("Año", "Anno")}</th>
            <th scope="col" className="font-normal pb-2 px-1 text-right">{t("Millones €", "Miliardi €")}</th>
            <th scope="col" className="font-normal pb-2 px-1 text-right">{t("% del PIB", "% del PIL")}</th>
            <th scope="col" className="font-normal pb-2 pl-1 text-right">{t("Cambio", "Cambio")}</th>
          </tr>
        </thead>
        <tbody>
          {righe.map((r) => (
            <tr key={r.a} className="border-t border-white/5">
              <th scope="row" className="py-2 pr-2 font-normal text-left tabular text-muted">{r.a}{STIME.includes(r.a) ? "*" : ""}</th>
              <td className="py-2 px-1 text-right tabular font-semibold text-amber-300">{it ? numIt(r.e / 1000, 1) : numEs(r.e)}</td>
              <td className="py-2 px-1 text-right tabular">{pct(r.p)}</td>
              <td className="py-2 pl-1 text-right tabular text-muted">{r.d === null ? "–" : `${r.d > 0 ? "+" : ""}${pct(r.d, 1)}`}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// `aggiornato`: la riga <Aggiornato> (data e fonte del dato) che il page.tsx mette sotto l'H1.
function Inner({ aggiornato }: { aggiornato?: ReactNode }) {
  const { locale } = useLocale();
  const it = locale === "it";
  const t = (es: string, itx: string) => (it ? itx : es);

  // Dove vanno i soldi: dalla percentuale NATO ai milioni (calcolo semplice, dichiarato).
  const voci = (v: Voci, tot: number) => [
    { k: t("Personas: sueldos y pensiones", "Persone: stipendi e pensioni"), sub: t("militares y civiles", "militari e civili"), p: v.persone, m: (tot * v.persone) / 100, c: "#a5b4fc" },
    { k: t("Armas y equipo", "Armi e mezzi"), sub: t("aviones, barcos, blindados, investigación", "aerei, navi, blindati, ricerca"), p: v.armi, m: (tot * v.armi) / 100, c: "#f43f5e" },
    { k: t("Funcionamiento y misiones", "Funzionamento e missioni"), sub: t("combustible, mantenimiento, operaciones, lo no desglosado", "carburante, manutenzione, operazioni, il non dettagliato"), p: v.altro, m: (tot * v.altro) / 100, c: "#fbbf24" },
    { k: t("Cuarteles y bases", "Caserme e basi"), sub: t("obras e infraestructura OTAN", "lavori e infrastrutture NATO"), p: v.infra, m: (tot * v.infra) / 100, c: "#34d399" },
  ];

  const paesi = [
    { cls: "country-es", flag: "🇪🇸", name: t("España", "Spagna"), tot: ES_TOT, pil: PIL.es[2026], testa: ES_TESTA, mil: MILITARI.es[2026], accent: "#fbbf24" },
    { cls: "country-it", flag: "🇮🇹", name: "Italia", tot: IT_TOT, pil: PIL.it[2026], testa: IT_TESTA, mil: MILITARI.it[2026], accent: "#f43f5e" },
  ];

  const faq = it ? FAQ_IT : FAQ_ES;

  return (
    <main className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 pb-24">
      <SiteNav />
      <div className="mt-6">
        <HeroBanner
          priority
          as="h1"
          src="/photos/money.jpg"
          alt={t("Dinero público para defensa", "Soldi pubblici per la difesa")}
          kicker={t("🪖 Defensa y armamento · cifras oficiales", "🪖 Difesa e armi · cifre ufficiali")}
          title={t("GASTO MILITAR DE ESPAÑA:", "SPESE MILITARI IN ITALIA:")}
          highlight={t("CUÁNTO AL AÑO Y EN QUÉ SE VA", "QUANTO ALL'ANNO E IN COSA")}
          stat={it ? mld(IT_TOT, true) : mld(ES_TOT, false)}
          statLabel={t("en defensa en 2026 (estimación OTAN)", "per la difesa nel 2026 (stima NATO)")}
          accent="#f43f5e"
          accent2="#fbbf24"
        />
      </div>
      {aggiornato}
      {/* La risposta secca, prima di tutto il resto */}
      <header className="pt-5">
        <p className="text-base md:text-lg max-w-2xl">
          {t(
            `España gasta en defensa unos ${numEs(ES_TOT)} millones de euros al año (2026, estimación de la OTAN). Es el ${PIL.es[2026]} del PIB: de cada 100 euros que produce el país, 2 van a defensa.`,
            `L'Italia spende per la difesa circa ${mldIt(IT_TOT)} miliardi di euro l'anno (2026, stima della NATO). È il ${PIL.it[2026]} del PIL: ogni 100 euro che il Paese produce, poco più di 2 vanno alla difesa.`,
          )}
        </p>
      </header>

      {/* La tabella: la gente cerca "por años", "pib", "ultimi 10 anni" */}
      <section className="mt-8">
        <h2 className="text-lg md:text-xl font-semibold">📈 {t("Gasto en defensa de España por años (2014-2026)", "Spese militari in Italia anno per anno (2014-2026)")}</h2>
        <p className="text-xs text-cyan/70 mb-4">
          {t(
            `En 2014 era el ${PIL.es[2014]} del PIB. Hoy es el ${PIL.es[2026]}. Fíjate en 2025: ahí está el salto.`,
            `Nel 2014 era l'${PIL.it[2014]} del PIL. Oggi è il ${PIL.it[2026]}. Guarda il 2025: il salto è lì.`,
          )}
        </p>
        <TabellaAnni paese={it ? "it" : "es"} it={it} />
        <details className="glass p-4 mt-3">
          <summary className="font-medium cursor-pointer marker:text-cyan">{t("🇮🇹 ¿Y en Italia? La misma tabla", "🇪🇸 E in Spagna? La stessa tabella")}</summary>
          <div className="mt-3"><TabellaAnni paese={it ? "es" : "it"} it={it} /></div>
        </details>
        <p className="text-xs text-muted mt-3">
          {t("Fuente: ", "Fonte: ")}<Fonte f={FONTI.nato} label={t("OTAN, Defence Investment of NATO Countries (2014-2026)", "NATO, Defence Investment of NATO Countries (2014-2026)")} />
          {t(
            ", tablas 1 y 3. * 2025 y 2026 son estimaciones de la OTAN. Los euros son los de cada año, sin descontar la inflación. El cambio es cálculo nuestro. El % del PIB lo calcula la OTAN a precios de 2021.",
            ", tabelle 1 e 3. * 2025 e 2026 sono stime della NATO. Gli euro sono quelli di ogni anno, senza togliere l'inflazione. Il cambio è un calcolo nostro. La % del PIL la calcola la NATO a prezzi 2021.",
          )}
        </p>
      </section>

      {/* Il salto di un anno: la notizia vera */}
      <div className="glass p-4 mt-3 border border-rose-400/25">
        <p className="text-sm">
          {t(
            `En un solo año, de 2024 a 2025, España sumó ${mld(ES_SALTO, false)} más en defensa (estimación OTAN). Italia, ${mld(IT_SALTO, false)} más. Desde 2014 nunca habían subido tanto de golpe.`,
            `In un anno solo, dal 2024 al 2025, l'Italia ha messo ${mld(IT_SALTO, true)} in più nella difesa (stima NATO). La Spagna ${mld(ES_SALTO, true)} in più. Dal 2014 non erano mai saliti così tanto di colpo.`,
          )}
        </p>
        <ShareFact
          className="mt-2"
          lang={it ? "it" : "es"}
          text={t(
            `🪖 España gastó ${numEs(anno(2025, ES_SERIE))} M€ en defensa en 2025 (estimación OTAN): ${numEs(ES_SALTO)} M€ más que el año anterior. En 2014 eran ${numEs(ES_SERIE[0])} M€. 👀 Datos OTAN`,
            `🪖 L'Italia ha speso ${mldIt(anno(2025, IT_SERIE))} miliardi € per la difesa nel 2025 (stima NATO): ${mldIt(IT_SALTO)} miliardi in più dell'anno prima. Nel 2014 erano ${mldIt(IT_SERIE[0])}. 👀 Dati NATO`,
          )}
        />
      </div>

      <div className="mt-5" data-claro="explainer">
        <SimpleExplainer title={t("En cristiano", "In parole semplici")} by={t("te lo explica Claro", "te lo spiega Claro")}>
          <p>{t(
            "El gasto en defensa no son solo tanques y aviones. La parte más grande suele ser la gente: el sueldo de cada soldado y la pensión de quien ya se ha jubilado. En España, en 2025 ganaron las armas.",
            "La spesa per la difesa non sono solo carri armati e aerei. La fetta più grossa di solito sono le persone: lo stipendio di ogni soldato e la pensione di chi ha smesso. In Spagna, nel 2025, hanno vinto le armi.",
          )}</p>
          <p>{t(
            "Luego están las armas, el combustible, el mantenimiento y las misiones en el extranjero. La OTAN lo suma todo con la misma regla para todos los países. Por eso sus cifras son más altas que el presupuesto del Ministerio de Defensa.",
            "Poi ci sono le armi, il carburante, la manutenzione e le missioni all'estero. La NATO somma tutto con la stessa regola per tutti i Paesi. Per questo i suoi numeri sono più alti del bilancio del Ministero della Difesa.",
          )}</p>
          <p>{t(
            "La OTAN llama a esta cifra «gasto en defensa básica» (core defence). Es la que cuenta para la meta del 3,5% del PIB.",
            "La NATO chiama questa cifra «spesa per la difesa di base» (core defence). È quella che conta per l'obiettivo del 3,5% del PIL.",
          )}</p>
        </SimpleExplainer>
      </div>

      {/* I due Paesi */}
      <div className="country-flip gap-3 mt-6 sm:grid sm:grid-cols-2">
        {paesi.map((c) => (
          <div key={c.name} className={`${c.cls} glass p-5 relative overflow-hidden`}>
            <span className="absolute inset-x-0 top-0 h-px" style={{ background: `linear-gradient(90deg,transparent,${c.accent},transparent)` }} />
            <p className="text-sm font-semibold">{c.flag} {c.name} <span className="text-muted font-normal">· 2026</span></p>
            <p className="tabular text-2xl font-bold mt-2" style={{ color: c.accent }}>{mld(c.tot, it)}</p>
            <p className="text-xs text-muted">{t("de gasto en defensa (estimación OTAN)", "di spesa per la difesa (stima NATO)")}</p>
            <div className="mt-3 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-xl bg-white/5 py-2">
                <p className="tabular font-semibold" style={{ color: c.accent }}>{c.pil}</p>
                <p className="text-xs text-muted">{t("del PIB", "del PIL")}</p>
              </div>
              <div className="rounded-xl bg-white/5 py-2">
                <p className="tabular font-semibold" style={{ color: c.accent }}>~{eur(c.testa, it)}</p>
                <p className="text-xs text-muted">{t("por habitante", "a testa")}</p>
              </div>
              <div className="rounded-xl bg-white/5 py-2">
                <p className="tabular font-semibold" style={{ color: c.accent }}>{Math.round(c.mil * 1000).toLocaleString(it ? "it" : "es")}</p>
                <p className="text-xs text-muted">{t("militares", "militari")}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Spagna-Marocco: si cerca solo in spagnolo */}
      {!it && (
        <section className="mt-10">
          <h2 className="text-lg md:text-xl font-semibold">🇲🇦 Gasto militar: España vs Marruecos</h2>
          <p className="text-xs text-cyan/70 mb-4">Año 2025. Quién gasta más depende de cómo lo mires.</p>
          <div className="glass p-3 sm:p-4">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-xs text-muted text-left">
                  <th scope="col" className="font-normal pb-2 pr-2">2025</th>
                  <th scope="col" className="font-normal pb-2 px-2 text-right">España</th>
                  <th scope="col" className="font-normal pb-2 pl-2 text-right">Marruecos</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-white/5">
                  <th scope="row" className="py-2 pr-2 font-normal text-left">Millones de dólares</th>
                  <td className="py-2 px-2 text-right tabular font-semibold text-amber-300">{numEs(SIPRI.esMld * 1000)}</td>
                  <td className="py-2 pl-2 text-right tabular">{numEs(SIPRI.maroccoMld * 1000)}</td>
                </tr>
                <tr className="border-t border-white/5">
                  <th scope="row" className="py-2 pr-2 font-normal text-left">% del PIB</th>
                  <td className="py-2 px-2 text-right tabular">{pct(BM_PIL_2025.es)}</td>
                  <td className="py-2 pl-2 text-right tabular font-semibold text-amber-300">{pct(BM_PIL_2025.marocco)}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-muted mt-3">España gasta unas seis veces más. Pero Marruecos pone una parte mayor de lo que produce. Es como en casa: quien gana menos puede gastar menos y aun así hacer más esfuerzo.</p>
          <p className="text-xs text-muted mt-2">
            Fuentes: <Fonte f={FONTI.sipri} label="SIPRI 2025 (dólares)" />, <Fonte f={FONTI_DIFESA.bancaMondiale} label="Banco Mundial (% del PIB, 2025)" />. Cuentan con otro método que la OTAN: por eso España sale aquí en el {pct(BM_PIL_2025.es)} y no en el {PIL.es[2025]}.
          </p>
        </section>
      )}

      {/* Italia: perché i giornali danno tre cifre diverse */}
      {it && (
        <section className="mt-10">
          <h2 className="text-lg md:text-xl font-semibold">🧮 Tre numeri per il 2026, tre conti diversi</h2>
          <p className="text-xs text-cyan/70 mb-4">Leggi 32 miliardi da una parte e 48 dall&apos;altra? Sono giusti tutti e due: cambia cosa ci metti dentro.</p>
          <ul className="space-y-2">
            {[
              { v: MINISTERO_IT.ordinario2026, k: "Bilancio ordinario del Ministero", s: "i soldi che la legge di bilancio 2026 dà alla Difesa" },
              { v: MINISTERO_IT.integrato2026, k: "Bilancio integrato", s: "i soldi di sopra più quelli per la Difesa che stanno in altri ministeri: armamenti, missioni all'estero, PNRR" },
              { v: IT_TOT, k: "Conto della NATO (stima)", s: "stessa regola per tutti i Paesi, pensioni dei militari comprese" },
            ].map((r) => (
              <li key={r.k} className="glass flex items-center justify-between gap-3 p-4">
                <span className="min-w-0">
                  <span className="block text-sm font-medium">{r.k}</span>
                  <span className="block text-xs text-muted">{r.s}</span>
                </span>
                <span className="tabular text-sm font-semibold text-rose-300 shrink-0">{mld(r.v, true)}</span>
              </li>
            ))}
          </ul>
          <p className="text-xs text-muted mt-3">Fonti: <Fonte f={FONTI_DIFESA.camera} label="Camera dei deputati, dossier sul documento della Difesa 2026-2028 (24/11/2026)" />, <Fonte f={FONTI.nato} label="NATO" />.</p>
        </section>
      )}

      {/* Dove vanno i soldi */}
      <section className="mt-10">
        <h2 className="text-lg md:text-xl font-semibold">🧾 {t("¿En qué se gasta el dinero de defensa?", "In cosa si spendono i soldi della difesa?")}</h2>
        <p className="text-xs text-cyan/70 mb-4">{t("Reparto del gasto de 2026 (estimación OTAN).", "Come si divide la spesa del 2026 (stima NATO).")}</p>
        <div className="country-flip gap-4 sm:grid sm:grid-cols-2">
          {[
            { cls: "country-es", flag: "🇪🇸", name: t("España", "Spagna"), rows: voci(VOCI.es[2026], ES_TOT) },
            { cls: "country-it", flag: "🇮🇹", name: "Italia", rows: voci(VOCI.it[2026], IT_TOT) },
          ].map((p) => (
            <div key={p.name} className={`${p.cls} glass p-4`}>
              <p className="text-sm font-semibold mb-3">{p.flag} {p.name}</p>
              <ul className="space-y-3">
                {p.rows.map((r) => (
                  <li key={r.k}>
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-sm font-medium">{r.k}</span>
                      <span className="tabular text-sm font-semibold shrink-0" style={{ color: r.c }}>{mld(Math.round(r.m), it)}</span>
                    </div>
                    <span className="mt-1 block h-1.5 rounded-full bg-white/5 overflow-hidden">
                      <span className="block h-full rounded-full" style={{ width: `${r.p}%`, background: r.c }} />
                    </span>
                    <span className="text-xs text-muted">{r.sub} · {r.p.toLocaleString(it ? "it" : "es")}%</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Il trucco: dove è finito il salto */}
      <section className="mt-10 glass p-5 border border-amber-400/25">
        <h2 className="text-lg font-semibold mb-2">🔍 {t("El truco: ¿de dónde sale el salto?", "Il trucco: da dove esce il salto?")}</h2>
        <div className="country-flip gap-4">
          <div className="country-es text-sm text-muted space-y-2">
            <p className="font-semibold text-fg">🇪🇸 {t("España", "Spagna")}</p>
            <p>{t(
              `De 2024 a 2025 España sumó ${mld(ES_SALTO, false)}. De cada 10 euros de más, unos ${ES_ARMI_SU_10} fueron a armas y equipo: de ${mld(ES_ARMI_2024, false)} a ${mld(ES_ARMI_2025, false)}. Es cálculo nuestro con las tablas de la OTAN; 2025 es una estimación.`,
              `Dal 2024 al 2025 la Spagna ha messo ${mld(ES_SALTO, true)} in più. Ogni 10 euro in più, circa ${ES_ARMI_SU_10} sono andati in armi e mezzi: da ${mld(ES_ARMI_2024, true)} a ${mld(ES_ARMI_2025, true)}. È un calcolo nostro sulle tabelle NATO; il 2025 è una stima.`,
            )}</p>
            <p>{t(
              `Pero si lees el plan del Gobierno, parece otra cosa. Son ${mld(PIANO_ES_TOTALE, false)} aprobados en abril de 2025, sin pasar por el Congreso, y «armas nuevas» es solo el 19%. No se contradicen: el plan es una parte del gasto y reparte el dinero con otras etiquetas. Aquí lo tienes, partida a partida:`,
              `Ma se leggi il piano del governo, sembra un'altra cosa. Sono ${mld(PIANO_ES_TOTALE, true)} approvati ad aprile 2025, senza passare dal Parlamento, e le «armi nuove» sono solo il 19%. Non si contraddicono: il piano è una parte della spesa e divide i soldi con altre etichette. Eccolo, voce per voce:`,
            )}</p>
            <ul className="space-y-1.5 pt-1">
              {PIANO_ES.map((r) => (
                <li key={r.es} className="flex items-baseline justify-between gap-2">
                  <span>{it ? r.it : r.es}</span>
                  <span className="tabular font-semibold text-amber-300 shrink-0">{mld(Math.round(r.v), it)} · {r.p}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="country-it text-sm text-muted space-y-2">
            <p className="font-semibold text-fg">🇮🇹 Italia</p>
            <p>{t(
              `De 2024 a 2025 Italia sumó ${mld(IT_SALTO, false)}. La partida que más creció es «${NOME_VOCE[CRESCITA_IT[0].k].es}»: de ${mld(Math.round(CRESCITA_IT[0].da), false)} a ${mld(Math.round(CRESCITA_IT[0].a), false)}. Después viene «${NOME_VOCE[CRESCITA_IT[1].k].es}»: de ${mld(Math.round(CRESCITA_IT[1].da), false)} a ${mld(Math.round(CRESCITA_IT[1].a), false)}. Las cifras de 2025 son estimaciones de la OTAN.`,
              `Dal 2024 al 2025 l'Italia ha messo ${mld(IT_SALTO, true)} in più. La voce cresciuta di più è «${NOME_VOCE[CRESCITA_IT[0].k].it}»: da ${mld(Math.round(CRESCITA_IT[0].da), true)} a ${mld(Math.round(CRESCITA_IT[0].a), true)}. Poi viene «${NOME_VOCE[CRESCITA_IT[1].k].it}»: da ${mld(Math.round(CRESCITA_IT[1].da), true)} a ${mld(Math.round(CRESCITA_IT[1].a), true)}. Le cifre del 2025 sono stime NATO.`,
            )}</p>
            <p>{t(
              "El Gobierno anunció que contaría como defensa gastos que antes no lo eran. Y el SIPRI cita el intento, del que se habló en 2025, de meter en la cuenta hasta el puente sobre el estrecho de Mesina.",
              "Il governo aveva annunciato che avrebbe contato come difesa spese che prima non lo erano. E il SIPRI cita il tentativo, di cui si è parlato nel 2025, di metterci dentro perfino il Ponte sullo Stretto.",
            )}</p>
          </div>
        </div>
        <p className="text-xs text-muted mt-3">
          {t("Fuentes: ", "Fonti: ")}<Fonte f={FONTI.nato} label={t("OTAN (tablas 8a y 8b)", "NATO (tabelle 8a e 8b)")} />, <Fonte f={FONTI.sipri} label="SIPRI 2025" />, <Fonte f={FONTI.moncloaDefensa} label={t("La Moncloa, Plan de Seguridad y Defensa", "La Moncloa, Piano per la sicurezza e la difesa")} />, <Fonte f={FONTI_DIFESA.moncloaNato} label={t("La Moncloa, informe sobre España en la OTAN (julio de 2026)", "La Moncloa, rapporto sulla Spagna nella NATO (luglio 2026)")} />, <a href="https://www.ilpost.it/2025/04/17/italia-spesa-militare-2-per-cento-pil/" target="_blank" rel="noopener noreferrer" className="underline hover:text-fg">Il Post</a>.
          {t(" El cuadro del plan no suma 100%: incluye un ajuste negativo del 5% sobre programas anteriores.", " Le voci del piano non fanno 100%: c'è un taglio del 5% su programmi già avviati.")}
        </p>
      </section>

      {/* 2027: cosa si sa davvero. IT: da aggiornare dopo il voto del Senato */}
      <section className="mt-10 glass p-5 border border-cyan/25">
        <h2 className="text-lg font-semibold mb-2">📅 {t("¿Y en 2027? Lo que se sabe del presupuesto de defensa", "E nel 2027? Cosa prevede la manovra per la Difesa")}</h2>
        <div className="country-flip gap-4">
          <div className="country-es text-sm text-muted space-y-2">
            <p className="font-semibold text-fg">🇪🇸 {t("España", "Spagna")}</p>
            <p>{t(
              "A 27 de diciembre de 2026 no hemos encontrado una cifra oficial. El 21 de diciembre el Gobierno aprobó cómo se prorrogan en 2027 los Presupuestos que ya estaban en vigor en 2026. Es como seguir con el contrato viejo mientras no se firma el nuevo. La nota de Hacienda no dice cuánto toca a Defensa.",
              "Al 27 dicembre 2026 non abbiamo trovato una cifra ufficiale. Il 21 dicembre il governo ha deciso come prorogare nel 2027 i conti già in vigore nel 2026. È come andare avanti col contratto vecchio finché non si firma il nuovo. La nota del Ministero delle Finanze spagnolo non dice quanto va alla Difesa.",
            )}</p>
          </div>
          <div className="country-it text-sm text-muted space-y-2">
            <p className="font-semibold text-fg">🇮🇹 Italia</p>
            <p>{t(
              `En octubre el Gobierno propuso ${mld(MINISTERO_IT.ddl2027, false)} para el Ministerio de Defensa en 2027. Después el texto cambió en la Cámara, que lo aprobó el 22 de diciembre: todavía no tenemos la cifra actualizada. Falta el voto del Senado.`,
              `A ottobre il governo ha proposto ${mld(MINISTERO_IT.ddl2027, true)} per il Ministero della Difesa nel 2027. Poi il testo è cambiato alla Camera, che l'ha approvato il 22 dicembre: non abbiamo ancora la cifra aggiornata. Manca il voto del Senato.`,
            )}</p>
            <p>{t(
              `No la compares con los ${mld(IT_TOT, false)} de la OTAN: es otra cuenta.`,
              `Non metterla accanto ai ${mld(IT_TOT, true)} della NATO: è un altro conto.`,
            )}</p>
          </div>
        </div>
        <p className="text-xs text-muted mt-3">
          {t("Fuentes: ", "Fonti: ")}<Fonte f={FONTI_DIFESA.prorroga} label={t("Hacienda, 21/12/2026", "Hacienda (Spagna), 21/12/2026")} />, <Fonte f={FONTI_DIFESA.camera} label={t("Cámara de Diputados italiana, 24/11/2026", "Camera dei deputati, 24/11/2026")} />, <a href="https://www.ilpost.it/2026/12/22/approvazione-camera-legge-di-bilancio-2027/" target="_blank" rel="noopener noreferrer" className="underline hover:text-fg">{t("Il Post (voto de la Cámara, 22/12/2026)", "Il Post (voto della Camera, 22/12/2026)")}</a>.
        </p>
      </section>

      {/* Confronto con gli altri Paesi NATO */}
      <section className="mt-10">
        <h2 className="text-lg md:text-xl font-semibold">📊 {t("¿Es mucho o poco? España y otros países de la OTAN", "È tanto o poco? L'Italia e altri Paesi NATO")}</h2>
        <p className="text-xs text-cyan/70 mb-4">{t("Gasto en defensa en % del PIB, 2026 (estimación OTAN).", "Spesa per la difesa in % del PIL, 2026 (stima NATO).")}</p>
        <ol className="glass p-4 space-y-2.5">
          {NATO_2026.map((r) => (
            <li key={r.es}>
              <div className="flex items-baseline justify-between gap-2 text-sm">
                <span>{it ? r.it : r.es}</span>
                <span className="tabular font-semibold shrink-0">{pct(r.p)}</span>
              </div>
              <span className="mt-1 block h-1.5 rounded-full bg-white/5 overflow-hidden">
                <span className="block h-full rounded-full bg-[#fbbf24]" style={{ width: `${(r.p / NATO_2026[0].p) * 100}%` }} />
              </span>
            </li>
          ))}
        </ol>
        <p className="text-xs text-muted mt-3">
          {t(
            `La media de Europa y Canadá es el ${pct(NATO_MEDIA_2026.europaCanada)}; la de toda la OTAN, el ${pct(NATO_MEDIA_2026.totale)}. Son algunos países, no la lista entera. Fuente: `,
            `La media di Europa e Canada è il ${pct(NATO_MEDIA_2026.europaCanada)}; quella di tutta la NATO il ${pct(NATO_MEDIA_2026.totale)}. Sono alcuni Paesi, non l'elenco intero. Fonte: `,
          )}<Fonte f={FONTI.nato} label={t("OTAN, tabla 3", "NATO, tabella 3")} />.
        </p>
      </section>

      {/* Il 5% NATO */}
      <section className="mt-10 glass p-5 border border-cyan/25">
        <h2 className="text-lg font-semibold mb-2">🎯 {t("¿Y el 5% de la OTAN?", "E il 5% della NATO?")}</h2>
        <p className="text-sm text-muted">{t(
          "En junio de 2025 los países de la OTAN prometieron llegar al 5% del PIB en 2035. Un 3,5% para defensa pura. Un 1,5% para cosas relacionadas: carreteras y puentes útiles al ejército, ciberseguridad, industria.",
          "Nel giugno 2025 i Paesi NATO hanno promesso di arrivare al 5% del PIL entro il 2035. Il 3,5% per la difesa vera. L'1,5% per cose collegate: strade e ponti utili all'esercito, sicurezza informatica, industria.",
        )}</p>
        <div className="country-flip gap-2 mt-3 sm:grid sm:grid-cols-2">
          <div className="country-es rounded-xl bg-white/5 p-3">
            <p className="text-sm font-semibold">🇪🇸 {t("España", "Spagna")}</p>
            <p className="text-sm text-muted">{t("Con el 3,5%:", "Con il 3,5%:")} <span className="tabular font-semibold text-fg">~{mld(OBIETTIVO.es.core, it)}</span> {t("al año", "l'anno")}</p>
            <p className="text-sm text-muted">{t("España pidió flexibilidad: dice que con un 2,1% cumple lo que le toca.", "La Spagna ha chiesto flessibilità: dice che con il 2,1% fa la sua parte.")}</p>
          </div>
          <div className="country-it rounded-xl bg-white/5 p-3">
            <p className="text-sm font-semibold">🇮🇹 Italia</p>
            <p className="text-sm text-muted">{t("Con el 3,5%:", "Con il 3,5%:")} <span className="tabular font-semibold text-fg">~{mld(OBIETTIVO.it.core, it)}</span> {t("al año", "l'anno")}</p>
            <p className="text-sm text-muted">{t("Con el 5%:", "Con il 5%:")} <span className="tabular font-semibold text-fg">~{mld(OBIETTIVO.it.tot, it)}</span></p>
          </div>
        </div>
        <p className="text-xs text-muted mt-3">{t(
          "Cálculo nuestro: el PIB de 2026 que se deduce de las estimaciones OTAN, por el porcentaje. Sirve para hacerse una idea, no es una cifra oficial.",
          "Calcolo nostro: il PIL 2026 che si ricava dalle stime NATO, per la percentuale. Serve a farsi un'idea, non è una cifra ufficiale.",
        )}</p>
      </section>

      {/* Quanto guadagna un militare: la gente lo cerca tantissimo */}
      <section className="mt-10">
        <h2 className="text-lg md:text-xl font-semibold">💶 {t("¿Cuánto cobra un militar?", "Quanto guadagna un militare?")}</h2>
        <p className="text-xs text-cyan/70 mb-4">{t(
          "La parte fija, antes de impuestos, igual para todos los del mismo empleo. Luego cada uno suma trienios, destino, misiones y guardias.",
          "La parte fissa, prima delle tasse, uguale per tutti quelli dello stesso grado. Poi ognuno aggiunge anzianità, indennità, missioni e straordinari.",
        )}</p>
        <div className="country-flip gap-4 sm:grid sm:grid-cols-2">
          <div className="country-es glass p-4">
            <p className="text-sm font-semibold mb-3">🇪🇸 {t("España", "Spagna")} <span className="text-muted font-normal">· 2026</span></p>
            <ul className="space-y-2">
              {STIPENDI_ES.map((r) => (
                <li key={r.grado} className="flex items-baseline justify-between gap-2">
                  <span className="text-sm">{it ? r.gradoIt : r.grado}</span>
                  <span className="text-right shrink-0">
                    <span className="tabular text-sm font-semibold text-amber-300">{eur(r.mese, it)}</span>
                    <span className="text-xs text-muted"> {t("/mes", "/mese")}</span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="text-xs text-muted mt-3">{t(
              `Brutos al mes. Con las dos pagas extra, un soldado llega a unos ${eur(Math.round(STIPENDI_ES[0].anno / 100) * 100, false)} al año.`,
              `Lordi al mese. Con le due mensilità extra, un soldato arriva a circa ${eur(Math.round(STIPENDI_ES[0].anno / 100) * 100, true)} l'anno.`,
            )}</p>
          </div>
          <div className="country-it glass p-4">
            <p className="text-sm font-semibold mb-3">🇮🇹 Italia <span className="text-muted font-normal">· 2026</span></p>
            <ul className="space-y-2">
              {STIPENDI_IT.map((r) => (
                <li key={r.grado} className="flex items-baseline justify-between gap-2">
                  <span className="text-sm">{it ? r.grado : r.gradoEs}</span>
                  <span className="text-right shrink-0">
                    <span className="tabular text-sm font-semibold text-rose-300">{eur(r.mese, it)}</span>
                    <span className="text-xs text-muted"> {t("/mes", "/mese")}</span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="text-xs text-muted mt-3">{t(
              `Brutos al mes, más la paga extra de Navidad («tredicesima»). Un graduado suma unos ${eur(Math.round(STIPENDI_IT[0].anno / 100) * 100, false)} al año sin contarla.`,
              `Lordi al mese, più la tredicesima. Un graduato fa circa ${eur(Math.round(STIPENDI_IT[0].anno / 100) * 100, true)} l'anno senza contarla.`,
            )}</p>
          </div>
        </div>
        <p className="text-xs text-muted mt-3">
          {t("Fuentes: ", "Fonti: ")}<Fonte f={FONTI.difesaStipendi} label={t("Ministerio de Defensa italiano, tablas del DPR 52/2025", "Ministero della Difesa, tabelle del DPR 52/2025")} />, <Fonte f={FONTI.sepg2026} label={t("Hacienda, retribuciones 2026", "Hacienda (Spagna), stipendi pubblici 2026")} />, <Fonte f={FONTI.rd248} label={t("BOE, Real Decreto 248/2025", "BOE, Real Decreto 248/2025")} />.
          {t(
            " Cálculo nuestro con esas tablas. En España es la suma del sueldo del grupo, el complemento de empleo y la parte fija del complemento específico. Esa parte fija la subimos un 1,5% en 2026 por analogía: Hacienda no publica la tabla de 2026 para los militares. El soldado está en el grupo C2 porque su contrato es temporal; con una relación permanente pasaría al C1, como el cabo mayor. Los soldados recién entrados en Italia (voluntarios en el primer contrato) cobran según otra tabla y no salen aquí.",
            " Calcolo nostro su quelle tabelle. In Spagna è la somma di stipendio del gruppo, quota per il grado e parte fissa del complemento specifico. Quella parte fissa l'abbiamo alzata dell'1,5% nel 2026 per analogia: Hacienda non pubblica la tabella 2026 per i militari. Il soldato spagnolo è nel gruppo C2 perché ha un contratto a tempo; da permanente passerebbe al C1, come il cabo mayor. I volontari appena arruolati in Italia hanno un'altra tabella e qui non ci sono.",
          )}
        </p>
      </section>

      {/* Nel mondo */}
      <section className="mt-10">
        <h2 className="text-lg md:text-xl font-semibold mb-2">🌍 {t("¿Y en el mundo?", "E nel mondo?")}</h2>
        <p className="text-sm text-muted">{t(
          `En 2025 el mundo gastó ${numEs(SIPRI.mondo)} mil millones de dólares en armas y ejércitos: lo más alto que ha medido el SIPRI. España es el país número ${SIPRI.esPosto} que más gasta: subió un 50% en un año, descontando la inflación. Italia es el ${SIPRI.itPosto}: subió un 20%.`,
          `Nel 2025 il mondo ha speso ${numIt(SIPRI.mondo)} miliardi di dollari in armi ed eserciti: la cifra più alta mai misurata dal SIPRI. L'Italia è il ${SIPRI.itPosto}° Paese che spende di più: +20% in un anno, tolta l'inflazione. La Spagna è il ${SIPRI.esPosto}°: +50%.`,
        )}</p>
        <p className="text-xs text-muted mt-2">{t("Fuente: ", "Fonte: ")}<Fonte f={FONTI.sipri} label="SIPRI, Trends in World Military Expenditure 2025" />{t(". El SIPRI cuenta con un método propio: sus cifras no coinciden del todo con las de la OTAN.", ". Il SIPRI usa un metodo suo: i suoi numeri non coincidono del tutto con quelli NATO.")}</p>
      </section>

      <ShareBar className="mt-8" lang={it ? "it" : "es"} text={t(
        `🪖 España gastará ${numEs(ES_TOT)} M€ en defensa en 2026 (estimación OTAN): ${numEs(ES_VOLTE, 1)} veces lo de 2014. Aquí, la tabla año a año. 👀 Datos oficiales`,
        `🪖 L'Italia spenderà ${mldIt(IT_TOT)} miliardi per la difesa nel 2026 (stima NATO): ${numIt(IT_VOLTE, 1)} volte il 2014. Solo tra il 2024 e il 2025, ${mldIt(IT_SALTO)} miliardi in più. 👀 Dati ufficiali`,
      )} />

      {/* Le notizie su guerra e armi (titoli dei giornali, aggiornati ogni 2 ore) */}
      <ScoopSection theme="defense" max={4} badge={t("Noticia", "Notizia")} />
      <p className="text-xs text-muted mt-2">{t(
        "Titulares de los medios, con el enlace a la fuente. Se actualizan solos varias veces al día.",
        "Titoli dei giornali, con il link alla fonte. Si aggiornano da soli più volte al giorno.",
      )}</p>

      {/* FAQ dalle ricerche vere (suggerimenti di Google) */}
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
        <Link href={it ? "/debito-pubblico/" : "/deuda-nacional/"} className="px-5 py-2.5 rounded-full font-medium text-[#05070f] bg-gradient-to-r from-cyan to-violet hover:brightness-110 transition inline-block">
          {t("¿Cuánto debe el Estado? →", "Quanto deve lo Stato? →")}
        </Link>
        <Link href={it ? "/spesa-sanita/" : "/gasto-sanidad/"} className="px-5 py-2.5 rounded-full font-medium border border-[var(--panel-border)] hover:border-cyan transition inline-block">
          {t("¿Y en sanidad cuánto?", "E per la sanità quanto?")}
        </Link>
        <Link href={it ? "/scandali-soldi-pubblici/" : "/escandalos/"} className="px-5 py-2.5 rounded-full font-medium border border-[var(--panel-border)] hover:border-cyan transition inline-block">
          {t("Todas las noticias", "Tutte le notizie")}
        </Link>
      </nav>

      <footer className="mt-16 pt-8 border-t border-[var(--panel-border)] text-sm text-muted">
        <p><span className="neon-text font-semibold">Cuentas Claras</span> · Made in Italy 🇮🇹</p>
      </footer>
    </main>
  );
}

export default function DifesaClient({ locale, aggiornato }: { locale?: "es" | "it"; aggiornato?: ReactNode }) {
  return (
    <LocaleProvider force={locale}>
      <Inner aggiornato={aggiornato} />
    </LocaleProvider>
  );
}
