"use client";

import Link from "next/link";
import { LocaleProvider, useLocale } from "@/i18n/LocaleProvider";
import SiteNav from "@/components/SiteNav";
import HeroBanner from "@/components/HeroBanner";
import SimpleExplainer from "@/components/SimpleExplainer";
import ShareBar from "@/components/ShareBar";
import {
  FUENTES, FAQ_ES, FAQ_IT, RISPOSTA_ES, RISPOSTA_IT,
  CARGOS_CONGRESO, COMISION_MIN, COMISION_MAX, DIP_ASIG, DIP_IND_FUERA, DIP_IND_MADRID, DIP_TOT_FUERA, DIP_TOT_MADRID, CESE_MAX, CESE_MAX_MESI, SEN_ASIG, SEN_DIFF,
  IT_LORDO, IT_LORDO_ANNO, IT_SENZA_TAGLI, IT_NETTO, IT_NETTO_ADD, IT_RIT_FINE_MANDATO, IT_RIT_SANITA, IT_RIT_PENSIONE, IT_PENSIONE_PCT,
  IT_LORDO_ALTRO_LAVORO, IT_NETTO_ALTRO_LAVORO, IT_DIARIA, IT_DIARIA_ANNO, IT_DIARIA_ASSENZA, IT_DIARIA_COMMISSIONI,
  IT_RIMBORSO, IT_RIMBORSO_ANNO, IT_TRASPORTI, IT_TELEFONO, IT_TELEFONO_PRIMA, IT_FINE_MANDATO_ANNO, IT_FINE_MANDATO_5, IT_COLLAB,
  eurEs, numEs,
} from "./dati";

// Quanto guadagna un deputato: la pagina ES parla del diputado spagnolo (Italia come confronto),
// la pagina IT del deputato italiano (Spagna come confronto). Fonti e date in ./dati.ts.

const eur = eurEs; // stesso formato nelle due lingue: 3.366,99 € · 10.435 €

function Fonte({ f, label }: { f: { url: string }; label: string }) {
  return <a href={f.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-fg">{label}</a>;
}

type Riga = { k: string; sub?: string; v: string; c?: string };

function Tabella({ rows }: { rows: Riga[] }) {
  return (
    <ul className="divide-y divide-white/5">
      {rows.map((r) => (
        <li key={r.k} className="flex items-baseline justify-between gap-3 py-2.5">
          <span className="min-w-0">
            <span className="text-sm font-medium block">{r.k}</span>
            {r.sub && <span className="text-xs text-muted block">{r.sub}</span>}
          </span>
          <span className="tabular text-sm font-semibold shrink-0 text-right" style={{ color: r.c }}>{r.v}</span>
        </li>
      ))}
    </ul>
  );
}

function Inner() {
  const { locale } = useLocale();
  const it = locale === "it";
  const t = (es: string, itx: string) => (it ? itx : es);
  const faq = it ? FAQ_IT : FAQ_ES;

  // 🇪🇸 Il diputado, voce per voce (Congreso, 1/12/2026).
  const righeEs: Riga[] = [
    { k: t("Asignación (la base)", "Stipendio base (asignación)"), sub: t("igual para todos · paga IRPF", "uguale per tutti · tassata"), v: eur(DIP_ASIG), c: "#fbbf24" },
    { k: t("Indemnización para gastos, fuera de Madrid", "Rimborso spese, eletti fuori Madrid"), sub: t("sin IRPF", "esentasse"), v: eur(DIP_IND_FUERA), c: "#34d399" },
    { k: t("Indemnización para gastos, por Madrid", "Rimborso spese, eletti a Madrid"), sub: t("sin IRPF", "esentasse"), v: eur(DIP_IND_MADRID), c: "#34d399" },
    { k: t("Total al mes, fuera de Madrid", "Totale al mese, fuori Madrid"), sub: t("antes de impuestos · suma nuestra", "prima delle tasse · somma nostra"), v: eur(DIP_TOT_FUERA) },
    { k: t("Total al mes, por Madrid", "Totale al mese, a Madrid"), sub: t("antes de impuestos · suma nuestra", "prima delle tasse · somma nostra"), v: eur(DIP_TOT_MADRID) },
  ];

  // 🇮🇹 Il deputato, voce per voce (Camera; valido fino al 31/12/2027).
  const righeIt: Riga[] = [
    { k: t("Sueldo (indennità), bruto", "Stipendio (indennità), lordo"), sub: t(`${eur(IT_LORDO_ANNO)} al año · congelado desde 2012`, `${eur(IT_LORDO_ANNO)} l'anno · fermo dal 2012`), v: eur(IT_LORDO), c: "#f43f5e" },
    { k: t("− Pensión", "− Pensione"), sub: t(`${numEs(IT_PENSIONE_PCT, 2)}% del bruto · cálculo nuestro`, `${numEs(IT_PENSIONE_PCT, 2)}% del lordo · calcolo nostro`), v: `−${eur(IT_RIT_PENSIONE)}` },
    { k: t("− Indemnización de fin de mandato", "− Assegno di fine mandato"), sub: t("se la paga él mismo", "se lo paga da solo"), v: `−${eur(IT_RIT_FINE_MANDATO)}` },
    { k: t("− Asistencia sanitaria", "− Assistenza sanitaria integrativa"), v: `−${eur(IT_RIT_SANITA)}` },
    { k: t("− IRPF y recargos regionales y municipales", "− IRPEF e addizionali regionali e comunali"), sub: t("impuestos sobre la renta", "tasse sul reddito"), v: t("el resto", "il resto") },
    { k: t("Neto, antes de los recargos", "Netto, prima delle addizionali"), sub: t("12 meses, con los impuestos de 2024", "per 12 mesi, con le tasse del 2024"), v: eur(IT_NETTO), c: "#34d399" },
    { k: t("Neto con los recargos medios", "Netto con le addizionali medie"), v: `~${eur(IT_NETTO_ADD)}`, c: "#34d399" },
  ];
  const extraIt: Riga[] = [
    { k: t("Dieta (diaria)", "Diaria"), sub: t(`gastos de estancia en Roma · ${eur(IT_DIARIA_ANNO)} al año`, `spese di soggiorno a Roma · ${eur(IT_DIARIA_ANNO)} l'anno`), v: eur(IT_DIARIA), c: "#a5b4fc" },
    { k: t("Gastos de mandato", "Rimborso spese di mandato"), sub: t(`paga a los colaboradores · ${eur(IT_RIMBORSO_ANNO)} al año`, `paga i collaboratori · ${eur(IT_RIMBORSO_ANNO)} l'anno`), v: eur(IT_RIMBORSO), c: "#a5b4fc" },
    { k: t("Transporte casa–aeropuerto", "Trasporti casa–aeroporto"), sub: t("a tanto alzado, cada tres meses · hasta / más de 100 km", "forfettario, a trimestre · fino a / oltre 100 km"), v: `${eur(IT_TRASPORTI.fino100)} / ${eur(IT_TRASPORTI.oltre100)}`, c: "#a5b4fc" },
    { k: t("Teléfono", "Telefono"), sub: t(`al año · antes de 2014 eran ${eur(IT_TELEFONO_PRIMA)}`, `l'anno · prima del 2014 erano ${eur(IT_TELEFONO_PRIMA)}`), v: eur(IT_TELEFONO), c: "#a5b4fc" },
  ];

  const kpi = it
    ? [
        { v: eur(IT_LORDO), l: "lordi al mese", c: "#f43f5e" },
        { v: `~${eur(IT_NETTO_ADD)}`, l: "netti con le addizionali", c: "#34d399" },
        { v: eur(Math.floor(IT_DIARIA)), l: "di diaria al mese", c: "#a5b4fc" },
      ]
    : [
        { v: eur(DIP_ASIG), l: "de base al mes, con IRPF", c: "#fbbf24" },
        { v: eur(DIP_IND_FUERA), l: "más para gastos, sin IRPF", c: "#34d399" },
        { v: `${CESE_MAX_MESI}`, l: "mensualidades como máximo al irse", c: "#a5b4fc" },
      ];

  // Sezione del Paese principale e del Paese di confronto: l'ordine cambia con la lingua.
  const sezioneEs = (
    <section className="mt-10" key="es">
      <h2 className="text-lg md:text-xl font-semibold">🇪🇸 {t("Lo que cobra un diputado, partida a partida", `In Spagna, ${eur(DIP_ASIG)} lordi di base`)}</h2>
      <p className="text-xs text-cyan/70 mb-3">{t(
        "Brutos al mes. Todos los diputados cobran la misma base. Lo que cambia es la parte para gastos: depende de si vienen de fuera de Madrid.",
        "Lordi al mese. Tutti i deputati spagnoli prendono la stessa base. Cambia solo il rimborso spese: dipende da dove sono eletti. Il netto dipende dalle tasse di ognuno: non lo diamo.",
      )}</p>
      <div className="glass p-4"><Tabella rows={righeEs} /></div>
      <p className="text-xs text-muted mt-2">
        {t("Fuente: ", "Fonte: ")}<Fonte f={FUENTES.congreso} label={t("Congreso de los Diputados, régimen económico (actualizado el 1/12/2026)", "Congreso de los Diputados, régimen económico (aggiornato al 1/12/2026)")} />.
        {t(
          ` Un senador cobra de base ${eur(SEN_ASIG)}, ${eur(SEN_DIFF)} más (`,
          ` Un senatore spagnolo prende di base ${eur(SEN_ASIG)}, ${eur(SEN_DIFF)} in più (`,
        )}<Fonte f={FUENTES.senado} label={t("Senado, 15/09/2026", "Senado, 15/09/2026")} />).
      </p>
      <h3 className="text-base font-semibold mt-6 mb-1">{t("¿Y si tiene un cargo? Los extras", "E chi ha una carica? Gli extra")}</h3>
      <p className="text-xs text-cyan/70 mb-3">{t(
        "Brutos al mes, base incluida. Pagan IRPF. La suma es nuestra, con las cifras del Congreso.",
        "Lordi al mese, base compresa. Sono tassati. La somma è nostra, con le cifre del Congreso.",
      )}</p>
      <ul className="glass p-4 space-y-1.5 text-sm">
        {CARGOS_CONGRESO.map((c) => (
          <li key={c.es} className="flex justify-between gap-3">
            <span className="text-muted">{it ? c.it : c.es}</span>
            <span className="font-medium tabular whitespace-nowrap">{eur(c.total)}</span>
          </li>
        ))}
      </ul>
      <p className="text-xs text-muted mt-2">{t(
        `Los cargos de comisión también tienen un extra: de ${eur(COMISION_MIN)} a ${eur(COMISION_MAX)} al mes, según el cargo.`,
        `Anche chi ha un incarico in commissione prende un extra: da ${eur(COMISION_MIN)} a ${eur(COMISION_MAX)} al mese, secondo l'incarico.`,
      )}</p>
    </section>
  );

  const sezioneIt = (
    <section className="mt-10" key="it">
      <h2 className="text-lg md:text-xl font-semibold">🇮🇹 {t(`En Italia, ${eur(IT_LORDO)} brutos`, "Dal lordo al netto, voce per voce")}</h2>
      <p className="text-xs text-cyan/70 mb-3">{t(
        "Al mes. Es el sueldo de un diputado de la Cámara italiana, congelado desde 2012. Sin los recortes serían " + eur(IT_SENZA_TAGLI) + ".",
        "Al mese. Lo stipendio è fermo dal 2012: senza i tagli sarebbe " + eur(IT_SENZA_TAGLI) + ".",
      )}</p>
      <div className="glass p-4"><Tabella rows={righeIt} /></div>
      <div className="glass p-4 mt-3 border border-amber-400/25">
        <p className="text-sm">
          <span className="font-semibold">🔍 {t("El truco: ", "Il trucco: ")}</span>
          {t(
            `si el diputado tiene otro trabajo que le da al menos el 15% de su sueldo, cobra menos: ${eur(IT_LORDO_ALTRO_LAVORO)} brutos, unos ${eur(IT_NETTO_ALTRO_LAVORO)} netos.`,
            `se il deputato ha un altro lavoro che gli rende almeno il 15% dell'indennità, prende meno: ${eur(IT_LORDO_ALTRO_LAVORO)} lordi, circa ${eur(IT_NETTO_ALTRO_LAVORO)} netti.`,
          )}
        </p>
      </div>
      <h3 className="text-base font-semibold mt-6 mb-1">{t("Además del sueldo (no es sueldo)", "Oltre allo stipendio (e non è stipendio)")}</h3>
      <p className="text-xs text-cyan/70 mb-3">{t(
        "Son reembolsos para vivir en Roma, pagar colaboradores y viajar. No se suman al neto.",
        "Sono rimborsi per stare a Roma, pagare i collaboratori e viaggiare. Non si sommano al netto.",
      )}</p>
      <div className="glass p-4"><Tabella rows={extraIt} /></div>
      <ul className="text-sm text-muted mt-3 space-y-2">
        <li>{t(
          `La dieta baja con las ausencias: ${eur(IT_DIARIA_ASSENZA)} menos por cada día que falta en el pleno cuando hay votación electrónica. Cuenta como presente si vota al menos el 30% de las votaciones del día. Por faltar a comisiones, hasta ${eur(IT_DIARIA_COMMISSIONI)} menos al mes.`,
          `La diaria cala con le assenze: ${eur(IT_DIARIA_ASSENZA)} in meno per ogni giorno di assenza in Aula con voto elettronico. Sei presente se voti almeno il 30% delle votazioni del giorno. Per le assenze in commissione e giunta, fino a ${eur(IT_DIARIA_COMMISSIONI)} in meno al mese.`,
        )}</li>
        <li>{t(
          `Con los gastos de mandato puede contratar hasta 3 colaboradores. Si no tiene, recibe la mitad a tanto alzado; la otra mitad, como mucho, solo con facturas. A 31/10/2025 había ${IT_COLLAB.contratti} contratos de ${IT_COLLAB.deputati} diputados, con sueldos de ${eur(IT_COLLAB.min)} a ${eur(IT_COLLAB.max)} brutos al año.`,
          `Con il rimborso spese può pagare fino a 3 collaboratori. Chi non li ha ne riceve metà forfettaria; l'altra metà, al massimo, solo contro spese documentate. Al 31/10/2025 c'erano ${IT_COLLAB.contratti} contratti attivi per ${IT_COLLAB.deputati} deputati, con stipendi lordi annui da ${eur(IT_COLLAB.min)} a ${eur(IT_COLLAB.max)}: il ${IT_COLLAB.pctFascia} sta tra ${eur(IT_COLLAB.min)} e ${eur(IT_COLLAB.fascia)}.`,
        )}</li>
        <li>{t(
          "Tiene además tarjetas gratis para autopistas, trenes, barcos y aviones, solo dentro de Italia.",
          "Ha poi tessere gratuite per autostrade, treni, navi e aerei, solo per spostarsi in Italia.",
        )}</li>
      </ul>
      <p className="text-xs text-muted mt-3">
        {t("Fuentes: ", "Fonti: ")}<Fonte f={FUENTES.camera} label={t("Cámara de Diputados italiana, «Il trattamento economico dei deputati»", "Camera dei deputati, Il trattamento economico dei deputati")} />, <Fonte f={FUENTES.cameraTabella4} label={t("Cámara, colaboradores a 31/10/2025", "Camera, collaboratori al 31/10/2025")} />.
        {t(
          " Las cifras están congeladas hasta el 31/12/2027. Quien decide es la propia Cámara, con un techo fijado por la ley 1261/1965: una doceava parte del sueldo máximo de un presidente de sección del Tribunal Supremo italiano.",
          " Le cifre sono bloccate fino al 31/12/2027. Gli importi li fissa l'Ufficio di Presidenza della Camera, con un tetto messo dalla legge 1261/1965 (art. 1): un dodicesimo dello stipendio annuo massimo di un presidente di sezione della Cassazione.",
        )}
      </p>
    </section>
  );

  return (
    <main className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 pb-24">
      <SiteNav />
      <div className="mt-6">
        <HeroBanner
          priority
          as="h1"
          src={it ? "/photos/italy.jpg" : "/photos/spain.jpg"}
          alt={t("España", "Italia")}
          kicker={t("🏛️ Congreso · 2026", "🏛️ Camera dei deputati")}
          title={t("¿CUÁNTO GANA", "QUANTO GUADAGNA")}
          highlight={t("UN DIPUTADO?", "UN DEPUTATO?")}
          stat={it ? `${numEs(Math.floor(IT_NETTO))} €` : eur(DIP_ASIG)}
          statLabel={t("brutos al mes de base", "netti al mese (prima delle addizionali)")}
          accent={it ? "#f43f5e" : "#fbbf24"}
          accent2="#34d399"
        />
      </div>

      {/* Risposta diretta: è quello che Google mostra e che chi cerca vuole leggere subito */}
      <header className="pt-5">
        <p className="text-base md:text-lg font-medium max-w-2xl">{it ? RISPOSTA_IT : RISPOSTA_ES}</p>
      </header>

      <div className="mt-5" data-claro="explainer">
        <SimpleExplainer title={t("En cristiano", "In parole semplici")} by={t("te lo explica Claro", "te lo spiega Claro")}>
          {it ? (
            <>
              <p>Lordo {eur(IT_LORDO)}, in tasca circa {eur(IT_NETTO_ADD)}: ecco dove va la differenza.</p>
              <p>Pensa alla tua busta paga. Prima ti tolgono i contributi per la pensione. Poi l&apos;assicurazione sanitaria. Poi le tasse.</p>
              <p>Al deputato tolgono anche una quota che ritrova alla fine, come una liquidazione: l&apos;assegno di fine mandato. Se lo paga da solo, mese dopo mese.</p>
              <p>Diaria e rimborsi arrivano a parte. Coprono Roma, i collaboratori, i viaggi. Per questo non li contiamo come stipendio.</p>
            </>
          ) : (
            <>
              <p>Piensa en tu nómina: una parte paga IRPF, la de gastos no.</p>
              <p>Un diputado tiene una base, la asignación, igual para todos. Esa paga IRPF como tu sueldo.</p>
              <p>Encima recibe dinero para gastos, más alto si viene de fuera de Madrid. Esa parte no paga IRPF. Por eso dos diputados con el mismo cargo no cobran lo mismo.</p>
              <p>Cuánto le queda en neto depende de su IRPF. Por eso no damos esa cifra.</p>
            </>
          )}
        </SimpleExplainer>
      </div>

      {/* KPI */}
      <div className="grid grid-cols-3 gap-2 sm:gap-3 mt-6">
        {kpi.map((k) => (
          <div key={k.l} className="glass p-3 sm:p-4 text-center">
            <p className="tabular text-base sm:text-xl md:text-2xl font-semibold" style={{ color: k.c }}>{k.v}</p>
            <p className="text-[11px] sm:text-xs text-muted mt-1">{k.l}</p>
          </div>
        ))}
      </div>

      {/* Paese principale */}
      {it ? sezioneIt : sezioneEs}

      {/* Quando lascia il seggio */}
      <section className="mt-10 glass p-5 border border-cyan/25">
        <h2 className="text-lg font-semibold mb-2">🚪 {t("Cuando deja el escaño", "Quando lascia il seggio")}</h2>
        {it ? (
          <div className="text-sm text-muted space-y-2">
            <p><span className="font-semibold text-fg">Assegno di fine mandato.</span> È come una liquidazione: l&apos;80% del lordo mensile per ogni anno di mandato, o frazione di almeno sei mesi. Vuol dire {eur(IT_FINE_MANDATO_ANNO)} per anno. Dopo una legislatura intera di 5 anni, {eur(IT_FINE_MANDATO_5)} (calcolo nostro, come esempio). Lo finanzia lui, con i {eur(IT_RIT_FINE_MANDATO)} che gli trattengono ogni mese.</p>
            <p><span className="font-semibold text-fg">Pensione.</span> Dal 1° gennaio 2012 il vitalizio non c&apos;è più: la pensione si calcola sui contributi versati, come per tutti. Arriva a 65 anni con almeno 5 anni effettivi di mandato. Ogni anno di mandato in più abbassa l&apos;età di un anno, fino a 60.</p>
            <p className="text-xs">Fonte: <Fonte f={FUENTES.camera} label="Camera dei deputati, Il trattamento economico dei deputati" />, <Fonte f={FUENTES.cameraBoc} label="Bollettino n. 20 del 2024 (blocco fino al 31/12/2027)" />.</p>
          </div>
        ) : (
          <div className="text-sm text-muted space-y-2">
            <p><span className="font-semibold text-fg">Indemnización por cese.</span> Una mensualidad de la base ({eur(DIP_ASIG)}) por cada año de mandato, o fracción de más de seis meses. Como mucho {CESE_MAX_MESI}: {eur(CESE_MAX)} (cálculo nuestro).</p>
            <p>El truco: solo la cobra quien no tiene ningún otro ingreso, público o privado. Un sueldo, una pensión o una dieta la hacen incompatible.</p>
            <p><span className="font-semibold text-fg">El pago tras la disolución.</span> Las Cortes se disolvieron el 6 de octubre de 2026, hubo elecciones el 29 de noviembre y las nuevas Cámaras se constituyeron el 23 de diciembre. Para el hueco, la Mesa de la Diputación Permanente aprobó el 13 de octubre un pago único: todo lo que habrían cobrado desde el día después del decreto de disolución hasta la víspera de las elecciones. Paga IRPF entero y es incompatible con cualquier otro ingreso, público o privado, y con una pensión.</p>
            <p className="text-xs">Fuentes: <Fonte f={FUENTES.congresoCese} label="Congreso, Reglamento de pensiones parlamentarias (art. 12)" />, <Fonte f={FUENTES.congreso} label="Congreso, régimen económico y ayudas" />, <Fonte f={FUENTES.boeDisolucion} label="BOE, real decreto de disolución" />.</p>
          </div>
        )}
      </section>

      {/* Paese di confronto */}
      {it ? sezioneEs : sezioneIt}

      <ShareBar className="mt-8" lang={it ? "it" : "es"} text={t(
        `🏛️ Un diputado cobra ${eur(DIP_ASIG)} brutos al mes de base. Si viene de fuera de Madrid, ${eur(DIP_IND_FUERA)} más para gastos, sin IRPF. 👀 Cifras del Congreso`,
        `🏛️ Un deputato prende ${eur(IT_LORDO)} lordi al mese: in tasca ${eur(IT_NETTO)} prima delle addizionali. Poi ${eur(IT_DIARIA)} di diaria e ${eur(IT_RIMBORSO)} di rimborsi. 👀 Dati della Camera`,
      )} />

      {/* FAQ: stesso testo del JSON-LD (./dati.ts) */}
      <section className="mt-10">
        <h2 className="text-lg font-semibold mb-3">{t("Preguntas frecuentes", "Domande frequenti")}</h2>
        <div className="space-y-2.5">
          {faq.map((f, i) => (
            <details key={i} className="glass p-4" {...(i === 0 ? { open: true } : {})}>
              <summary className="font-medium cursor-pointer marker:text-cyan">{f.q}</summary>
              <p className="text-sm text-muted mt-2">{f.a}</p>
              {it && i === faq.length - 1 && (
                <p className="text-sm mt-2"><Link href="/quanto-guadagna-un-senatore-in-spagna/" className="underline hover:text-cyan">E un senatore spagnolo? →</Link></p>
              )}
            </details>
          ))}
        </div>
      </section>

      <nav className="mt-10 flex flex-wrap gap-3">
        <Link href={it ? "/stipendi-politici/" : "/sueldos-politicos/"} className="px-5 py-2.5 rounded-full font-medium text-[#05070f] bg-gradient-to-r from-cyan to-violet hover:brightness-110 transition inline-block">
          {t("Todos los sueldos políticos →", "Tutti gli stipendi dei politici →")}
        </Link>
        <Link href={it ? "/quanto-guadagna-un-senatore-in-spagna/" : "/cuanto-cobra-un-senador/"} className="px-5 py-2.5 rounded-full font-medium border border-[var(--panel-border)] hover:border-cyan transition inline-block">
          {t("¿Y un senador?", "E un senatore in Spagna?")}
        </Link>
        <Link href={it ? "/quanto-guadagna-un-ministro/" : "/cuanto-cobra-un-ministro/"} className="px-5 py-2.5 rounded-full font-medium border border-[var(--panel-border)] hover:border-cyan transition inline-block">
          {t("¿Y un ministro?", "E un ministro?")}
        </Link>
      </nav>

      <footer className="mt-16 pt-8 border-t border-[var(--panel-border)] text-sm text-muted">
        <p><span className="neon-text font-semibold">Cuentas Claras</span> · Made in Italy 🇮🇹</p>
      </footer>
    </main>
  );
}

export default function DiputadoClient({ locale }: { locale?: "es" | "it" }) {
  return (
    <LocaleProvider force={locale}>
      <Inner />
    </LocaleProvider>
  );
}
