"use client";

import Link from "next/link";
import { LocaleProvider, useLocale } from "@/i18n/LocaleProvider";
import SiteNav from "@/components/SiteNav";
import HeroBanner from "@/components/HeroBanner";
import SimpleExplainer from "@/components/SimpleExplainer";
import ShareBar from "@/components/ShareBar";
import {
  FUENTES, FAQ_ES, FAQ_IT, RISPOSTA_ES, RISPOSTA_IT,
  SUB_FUNC_2025, SUB_TRIM_2026, SEGURIDAD_TRIM, TRIM_Q4_2025, TRIM_Q4_2025_TOT, N_FORMACIONES_ES,
  DUEXMILLE, DUEXMILLE_TOT, DUEXMILLE_SCELTE, DUEXMILLE_PCT, CONTRIBUENTI, UNO_SU, N_PARTITI_IT,
  ES_MLN, ES_TRIM_MLN, IT_MLN, numEs, numIt,
} from "./dati";

// Soldi pubblici ai partiti: Spagna (sovvenzioni del Ministerio del Interior, BOE) e
// Italia (2 per mille, MEF). Fonti e controlli delle somme in ./dati.ts.
// ⚠️ Pagina neutrale per scelta: tabelle intere in ordine di euro, nessun colore per
// partito, nessuna barra, nessun commento. Un solo colore per paese.

const ACC_ES = "#a5b4fc";
const ACC_IT = "#34d399";

function Fonte({ f, label }: { f: { url: string }; label: string }) {
  return <a href={f.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-fg">{label}</a>;
}

function Inner() {
  const { locale } = useLocale();
  const it = locale === "it";
  const t = (es: string, itx: string) => (it ? itx : es);
  const n = (v: number, dec = 0) => (it ? numIt(v, dec) : numEs(v, dec));
  const faq = it ? FAQ_IT : FAQ_ES;

  // ── Tabella Spagna: 4° trimestre 2025, intera ──
  const tablaEs = (
    <section className="mt-8" aria-labelledby="tabla-es">
      <h2 id="tabla-es" className="text-lg md:text-xl font-semibold">
        🇪🇸 {t("Partido a partido: un trimestre (octubre-diciembre 2025)", "Partito per partito: un trimestre (ottobre-dicembre 2025)")}
      </h2>
      <p className="text-[11px] text-cyan/70 mb-4">
        {t(
          `${N_FORMACIONES_ES} formaciones, ordenadas por euros. Nombres como en el BOE; la sigla entre paréntesis es nuestra. Las marcadas «Sumar» van dentro de Coalición Sumar.`,
          `${N_FORMACIONES_ES} formazioni, in ordine di euro. Nomi come nel BOE; la sigla tra parentesi è nostra. Quelle segnate «Sumar» stanno dentro la Coalición Sumar.`,
        )}
      </p>
      <div className="glass overflow-x-auto">
        <table className="w-full text-sm">
          <caption className="sr-only">
            {t(
              "Subvenciones estatales para gastos de funcionamiento de los partidos con representación en el Congreso, cuarto trimestre de 2025",
              "Sovvenzioni statali per le spese di funzionamento dei partiti con seggi al Congreso, quarto trimestre 2025",
            )}
          </caption>
          <thead>
            <tr className="text-left text-[11px] uppercase tracking-wider text-muted">
              <th scope="col" className="px-3 py-2.5 font-medium">{t("Formación política", "Partito")}</th>
              <th scope="col" className="px-3 py-2.5 font-medium text-right whitespace-nowrap">{t("Euros en el trimestre", "Euro nel trimestre")}</th>
            </tr>
          </thead>
          <tbody>
            {TRIM_Q4_2025.map((r) => (
              <tr key={r.nombre} className="border-t border-[var(--panel-border)]">
                <th scope="row" className="px-3 py-2.5 text-left font-normal">
                  {r.nombre}
                  {r.sigla && <span className="text-muted"> ({r.sigla})</span>}
                  {r.coal && <span className="ml-1.5 text-[10px] uppercase tracking-wide text-muted border border-[var(--panel-border)] rounded px-1 py-px whitespace-nowrap">Sumar</span>}
                </th>
                <td className="px-3 py-2.5 text-right tabular whitespace-nowrap">{n(r.euros, 2)} €</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t border-[var(--panel-border)] font-semibold">
              <th scope="row" className="px-3 py-2.5 text-left">{t("Total del trimestre", "Totale del trimestre")}</th>
              <td className="px-3 py-2.5 text-right tabular whitespace-nowrap" style={{ color: ACC_ES }}>{n(TRIM_Q4_2025_TOT, 2)} €</td>
            </tr>
          </tfoot>
        </table>
      </div>
      <p className="text-[11px] text-muted mt-3">
        {t(
          "El año entero son cuatro trimestres parecidos. Tras las elecciones generales del 29 de noviembre de 2026, el reparto cambiará con los nuevos escaños y votos. ",
          "L'anno intero sono quattro trimestri simili. Dopo le elezioni generali del 29 novembre 2026 la divisione cambierà con i nuovi seggi e voti. ",
        )}
        {t("Fuente: ", "Fonte: ")}
        <Fonte f={FUENTES.boeQ4_2025} label={t("BOE-A-2026-1645, Ministerio del Interior (Resolución de 9/01/2026)", "BOE-A-2026-1645, Ministerio del Interior (Resolución del 9/01/2026)")} />
        {t(". Total 2025: suma nuestra de ", ". Totale 2025: somma nostra di ")}
        <Fonte f={FUENTES.boeQ1_2025} label="BOE-A-2025-7942" />{", "}
        <Fonte f={FUENTES.boeQ2_2025} label="BOE-A-2025-13293" />{", "}
        <Fonte f={FUENTES.boeQ3_2025} label="BOE-A-2025-20240" />{t(" y ", " e ")}
        <Fonte f={FUENTES.boeQ4_2025} label="BOE-A-2026-1645" />.
      </p>
    </section>
  );

  // ── Tabella Italia: 2 per mille, intera ──
  const tablaIt = (
    <section className="mt-8" aria-labelledby="tabla-it">
      <h2 id="tabla-it" className="text-lg md:text-xl font-semibold">
        🇮🇹 {t("El 2 por mil, partido a partido (declaraciones 2025)", "Il 2 per mille, partito per partito (dichiarazioni 2025)")}
      </h2>
      <p className="text-[11px] text-cyan/70 mb-4">
        {t(
          `Los ${N_PARTITI_IT} partidos admitidos, ordenados por euros. Nombres como en la tabla del MEF.`,
          `Tutti i ${N_PARTITI_IT} partiti ammessi, in ordine di euro. Nomi come nella tabella del MEF.`,
        )}
      </p>
      <div className="glass overflow-x-auto">
        <table className="w-full text-sm">
          <caption className="sr-only">
            {t(
              "2 por mil del IRPF a los partidos políticos, declaraciones 2025 (rentas 2024)",
              "Due per mille IRPEF ai partiti politici, dichiarazioni 2025 (redditi 2024)",
            )}
          </caption>
          <thead>
            <tr className="text-left text-[11px] uppercase tracking-wider text-muted">
              <th scope="col" className="px-3 py-2.5 font-medium">{t("Partido", "Partito")}</th>
              <th scope="col" className="px-3 py-2.5 font-medium text-right">{t("Elecciones", "Scelte")}</th>
              <th scope="col" className="px-3 py-2.5 font-medium text-right">{t("Euros", "Euro")}</th>
            </tr>
          </thead>
          <tbody>
            {DUEXMILLE.map((r) => (
              <tr key={r.nome} className="border-t border-[var(--panel-border)]">
                <th scope="row" className="px-3 py-2.5 text-left font-normal">{r.nome}</th>
                <td className="px-3 py-2.5 text-right tabular text-muted whitespace-nowrap">{n(r.scelte)}</td>
                <td className="px-3 py-2.5 text-right tabular whitespace-nowrap">{n(r.euro)} €</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t border-[var(--panel-border)] font-semibold">
              <th scope="row" className="px-3 py-2.5 text-left">{t("Total", "Totale")}</th>
              <td className="px-3 py-2.5 text-right tabular whitespace-nowrap">{n(DUEXMILLE_SCELTE)}</td>
              <td className="px-3 py-2.5 text-right tabular whitespace-nowrap" style={{ color: ACC_IT }}>{n(DUEXMILLE_TOT)} €</td>
            </tr>
          </tfoot>
        </table>
      </div>
      <p className="text-[11px] text-muted mt-3">
        {t(
          "Un detalle: euros y elecciones no van a la par. Cada firma vale el 2 por mil del impuesto sobre la renta de quien la pone. Por eso Europa Verde-Verdi tiene más elecciones que Sinistra Italiana, pero menos euros. Las dos Lega son dos partidos distintos. El total puede no coincidir al euro con la suma por los redondeos, lo avisa el propio MEF. ",
          "Da sapere: euro e scelte non vanno di pari passo. Ogni firma vale il 2 per mille dell'IRPEF di chi la mette. Per questo Europa Verde-Verdi ha più scelte di Sinistra Italiana, ma meno euro. Le due Leghe sono due soggetti diversi. Il totale può non tornare all'euro con la somma per gli arrotondamenti, lo avvisa il MEF stesso. ",
        )}
        {t("Fuente: ", "Fonte: ")}
        <Fonte f={FUENTES.mef2xmille} label={t("MEF, Dipartimento delle Finanze, declaraciones 2025 (rentas 2024)", "MEF, Dipartimento delle Finanze, dichiarazioni 2025 (redditi 2024)")} />.
      </p>
    </section>
  );

  // ── Riquadro dell'altro paese: solo il totale + il link alla pagina sorella ──
  const otroEs = (
    <section className="mt-10 glass p-5" aria-labelledby="otro-es">
      <h2 id="otro-es" className="text-lg font-semibold mb-2">🇪🇸 E in Spagna?</h2>
      <p className="tabular text-2xl font-bold" style={{ color: ACC_ES }}>{numIt(SUB_FUNC_2025 / 1e6, 1)} mln €</p>
      <p className="text-sm text-muted mt-1">
        Nel 2025 lo Stato spagnolo ha dato {numIt(SUB_FUNC_2025, 2)} € ai partiti con seggi al Congreso, per le spese di tutti i giorni.
        Qui non decide chi paga le tasse: lo divide la legge, secondo seggi e voti. Si paga a rate ogni mese.
      </p>
      <Link href="/subvenciones-partidos-politicos/" className="mt-3 inline-block text-sm underline hover:text-fg">
        La tabella spagnola completa, partito per partito →
      </Link>
    </section>
  );
  const otroIt = (
    <section className="mt-10 glass p-5" aria-labelledby="otro-it">
      <h2 id="otro-it" className="text-lg font-semibold mb-2">🇮🇹 ¿Y en Italia?</h2>
      <p className="tabular text-2xl font-bold" style={{ color: ACC_IT }}>{numEs(DUEXMILLE_TOT / 1e6, 1)} M€</p>
      <p className="text-sm text-muted mt-1">
        En Italia un decreto-ley de finales de 2013 quitó los reembolsos electorales y el dinero público directo a los partidos.
        Ahora existe el 2 por mil: una casilla en la declaración de la renta. Si firmas, una parte de tu impuesto va al partido que eliges.
        En las declaraciones de 2025 sumó {numEs(DUEXMILLE_TOT)} €, elegidos por más o menos 1 de cada {UNO_SU} contribuyentes.
      </p>
      <Link href="/due-per-mille-partiti/" className="mt-3 inline-block text-sm underline hover:text-fg">
        La tabla italiana completa, partido a partido →
      </Link>
    </section>
  );

  const kpis = it
    ? [
        { v: `${IT_MLN} mln €`, l: "dal 2 per mille nel 2025", c: ACC_IT },
        { v: `~1 su ${UNO_SU}`, l: `contribuenti sceglie un partito (${DUEXMILLE_PCT})`, c: ACC_IT },
        { v: String(N_PARTITI_IT), l: "partiti ammessi", c: ACC_IT },
      ]
    : [
        { v: `${ES_MLN} M€`, l: "en 2025, para gastos de funcionamiento", c: ACC_ES },
        { v: `${ES_TRIM_MLN} M€`, l: "cada trimestre, en cuotas mensuales", c: ACC_ES },
        { v: String(N_FORMACIONES_ES), l: "formaciones cobran", c: ACC_ES },
      ];

  return (
    <main className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 pb-24">
      <SiteNav />
      <div className="mt-6">
        <HeroBanner
          priority
          as="h1"
          src="/photos/money.jpg"
          alt={t("Dinero público para los partidos políticos", "Soldi pubblici per i partiti politici")}
          kicker={t("🏛️ BOE · Ministerio del Interior", "🏛️ MEF · Dipartimento delle Finanze")}
          title={t("¿CUÁNTO DINERO RECIBEN LOS", "QUANTO PRENDONO I")}
          highlight={t("PARTIDOS?", "PARTITI?")}
          stat={it ? `${IT_MLN} mln €` : `${ES_MLN} M€`}
          statLabel={t("en 2025", "dal 2 per mille (2025)")}
          accent={it ? ACC_IT : ACC_ES}
          accent2="#22d3ee"
        />
      </div>

      <header className="pt-5">
        {/* La risposta diretta in alto: è quella che Google e i motori con l'AI citano. */}
        <p className="text-base md:text-lg max-w-2xl">{it ? RISPOSTA_IT : RISPOSTA_ES}</p>
        <p className="text-sm text-muted max-w-2xl mt-2">
          {t(
            "Solo cifras oficiales, con la fuente. Sin comentarios sobre nadie.",
            "Solo cifre ufficiali, con la fonte. Nessun commento su nessuno.",
          )}
        </p>
      </header>

      <div className="mt-5" data-claro="explainer">
        <SimpleExplainer title={t("En cristiano", "In parole semplici")} by={t("te lo explica Claro", "te lo spiega Claro")}>
          {it ? (
            <>
              <p>Nella dichiarazione dei redditi c&apos;è una casella: se firmi, una piccola parte delle tue tasse va al partito che scegli.</p>
              <p>Non paghi di più. Se non firmi, non cambia niente sulle tue tasse. Ogni firma vale il 2 per mille dell&apos;IRPEF di chi la mette: per questo chi paga più IRPEF porta più euro.</p>
            </>
          ) : (
            <>
              <p>Cada mes el Estado transfiere una cuota a los partidos con diputados, según escaños y votos.</p>
              <p>La ley parte el dinero en tres trozos iguales: uno se reparte por escaños y los otros dos por votos de las últimas elecciones al Congreso. Sale de los Presupuestos, o sea, de tus impuestos.</p>
            </>
          )}
        </SimpleExplainer>
      </div>

      <div className="grid grid-cols-3 gap-3 mt-6">
        {kpis.map((k) => (
          <div key={k.l} className="glass p-4 text-center">
            <p className="tabular text-lg md:text-2xl font-semibold" style={{ color: k.c }}>{k.v}</p>
            <p className="text-[11px] text-muted mt-1">{k.l}</p>
          </div>
        ))}
      </div>

      {it ? tablaIt : tablaEs}

      {/* Solo Spagna: le altre voci, citate senza giudizio. */}
      {!it && (
        <section className="mt-10" aria-labelledby="mas-dinero">
          <h2 id="mas-dinero" className="text-lg md:text-xl font-semibold mb-3">¿Hay más dinero aparte?</h2>
          <ul className="space-y-2.5 text-sm">
            <li className="glass p-4">
              <p className="font-medium">🔒 Gastos de seguridad</p>
              <p className="text-muted mt-1">
                Es otra partida. En 2026 son {numEs(SEGURIDAD_TRIM, 2)} € cada trimestre.
                Fuente: <Fonte f={FUENTES.boeSeg_Q3_2026} label="BOE-A-2026-21210" />.
              </p>
            </li>
            <li className="glass p-4">
              <p className="font-medium">🗳️ Subvenciones electorales</p>
              <p className="text-muted mt-1">
                Cuando hay elecciones, los partidos cobran también por cada voto y cada escaño.{" "}
                <Link href="/cuanto-cobra-un-partido-por-voto/" className="underline hover:text-fg">Cuánto cobra un partido por voto →</Link>
              </p>
            </li>
            <li className="glass p-4">
              <p className="font-medium">📜 Lo nuevo de octubre de 2026</p>
              <p className="text-muted mt-1">
                Desde el 10 de octubre de 2026, para cobrar las subvenciones electorales cada partido entrega una declaración. Dice, entre otras cosas,
                que no tiene en sus órganos ni en sus listas a personas condenadas por rebelión, terrorismo o delitos graves
                contra las Instituciones del Estado (<Fonte f={FUENTES.rd809_2026} label="Real Decreto 809/2026" />).
                Otro real decreto regula las ayudas a las fundaciones ligadas a los partidos (<Fonte f={FUENTES.rd852_2026} label="Real Decreto 852/2026" />).
              </p>
            </li>
          </ul>
          <p className="text-[11px] text-muted mt-3">
            En 2026 la cuota de funcionamiento sigue igual: {numEs(SUB_TRIM_2026, 2)} € en cada uno de los tres primeros trimestres
            (<Fonte f={FUENTES.boeQ3_2026} label="BOE-A-2026-21209" />, el último). Reparto por escaños y votos: <Fonte f={FUENTES.lo8_2007} label="Ley Orgánica 8/2007, art. 3" />.
          </p>
        </section>
      )}

      {/* Solo Italia: i rimborsi aboliti. */}
      {it && (
        <section className="mt-10 glass p-5" aria-labelledby="rimborsi">
          <h2 id="rimborsi" className="text-lg font-semibold mb-2">E i rimborsi elettorali?</h2>
          <p className="text-sm text-muted">
            Non ci sono più. Il decreto-legge 149 del 28 dicembre 2013, diventato legge 13 del 2014, ha abolito i rimborsi elettorali
            e i contributi pubblici diretti ai partiti. Al loro posto: il 2 per mille, che scegli tu, e uno sconto sulle tasse per chi
            dona a un partito. Fonte: <Fonte f={FUENTES.dl149_2013} label="D.L. 149/2013 (Normattiva)" />.
          </p>
          <p className="text-[11px] text-muted mt-3">
            {numIt(DUEXMILLE_SCELTE)} scelte su {numIt(CONTRIBUENTI)} contribuenti (dato provvisorio MEF, anno d&apos;imposta 2023).
            I dati delle dichiarazioni 2026 non sono ancora usciti.
          </p>
        </section>
      )}

      {it ? otroEs : otroIt}

      <ShareBar
        className="mt-6"
        lang={it ? "it" : "es"}
        text={t(
          `🏛️ En 2025 el Estado dio ${ES_MLN} millones de euros a los partidos con escaño en el Congreso. La tabla completa del BOE, partido a partido 👇`,
          `🏛️ Nel 2025 il 2 per mille ha portato ${IT_MLN} milioni di euro ai partiti. Lo sceglie circa 1 contribuente su ${UNO_SU}. La tabella completa del MEF 👇`,
        )}
      />

      <section className="mt-10">
        <h2 className="text-lg font-semibold mb-3">{t("Preguntas frecuentes", "Domande frequenti")}</h2>
        <div className="space-y-2.5">
          {faq.map((f, i) => (
            <details key={f.q} className="glass p-4" {...(i === 0 ? { open: true } : {})}>
              <summary className="font-medium cursor-pointer marker:text-cyan">{f.q}</summary>
              <p className="text-sm text-muted mt-2">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <nav className="mt-10 flex flex-wrap gap-3" aria-label={t("Páginas relacionadas", "Pagine collegate")}>
        <Link href={it ? "/quanto-costano-le-elezioni/" : "/cuanto-cobra-un-partido-por-voto/"} className="px-5 py-2.5 rounded-full font-medium text-[#05070f] bg-gradient-to-r from-cyan to-violet hover:brightness-110 transition inline-block">
          {t("Cuánto cobra un partido por voto →", "Quanto costano le elezioni →")}
        </Link>
        <Link href={it ? "/stipendi-politici/" : "/sueldos-politicos/"} className="px-5 py-2.5 rounded-full font-medium border border-[var(--panel-border)] hover:border-cyan transition inline-block">
          {t("Cuánto cobra un político", "Quanto guadagna un politico")}
        </Link>
      </nav>

      <footer className="mt-16 pt-8 border-t border-[var(--panel-border)] text-sm text-muted">
        <p><span className="neon-text font-semibold">Cuentas Claras</span> · Made in Italy 🇮🇹</p>
      </footer>
    </main>
  );
}

export default function PartidosClient({ locale }: { locale?: "es" | "it" }) {
  return (
    <LocaleProvider force={locale}>
      <Inner />
    </LocaleProvider>
  );
}
