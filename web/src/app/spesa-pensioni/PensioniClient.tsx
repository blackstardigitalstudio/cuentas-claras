"use client";

import Link from "next/link";
import { LocaleProvider, useLocale } from "@/i18n/LocaleProvider";
import SiteNav from "@/components/SiteNav";
import HeroBanner from "@/components/HeroBanner";
import SimpleExplainer from "@/components/SimpleExplainer";
import ShareBar from "@/components/ShareBar";
import ShareFact from "@/components/ShareFact";
import Aggiornato from "@/components/Aggiornato";
import { INPS_2025, SS_NOV_2026, SS_GASTO_2025, OCSE_PAG_2025 } from "./fonti";

// Cifre UFFICIALI, ricontrollate sulla fonte il 15/12/2026.
// 🇮🇹 INPS, Osservatorio su prestazioni pensionistiche e beneficiari, dati 2025
//    (Casellario centrale dei pensionati, pubblicato il 15/10/2026): 372.450 milioni €
//    (+2,3% sul 2024), 16.405.073 beneficiari, 23.181.898 prestazioni al 31/12/2025.
//    Reddito medio annuo da pensione: 26.031 € uomini, 19.553 € donne.
//    (Il vecchio «1.359,53 € pensione media di vecchiaia» NON si trova in nessuna
//    pubblicazione INPS: tolto.)
// 🇪🇸 Seguridad Social.
//    - Gasto 2025: 182.526 M€ en pensiones contributivas (jubilación, incapacidad
//      permanente, viudedad, orfandad, favor de familiares), ejecución presupuestaria
//      a 31/12/2025, nota del 31/03/2026. (Il vecchio 189.598 M€ non è su fonte ufficiale.)
//    - Nómina de noviembre 2026 (nota del 27/11/2026): casi 10,6 millones de pensiones
//      a 9,6 millones de personas; 14.573,9 M€ al mes + paga extra 14.241 M€;
//      pensión media del sistema 1.379,1 € (+4,7%), de jubilación 1.580,6 € (+4,6%).
// OCSE, Pensions at a Glance 2025: Italia intorno al 16% del PIL, seconda dopo la Grecia.
const IT_TOT = 372450; // milioni €
const IT_SANITA = 148522; // per il confronto: quanto costa la sanità in Italia

function Inner() {
  const { locale } = useLocale();
  const it = locale === "it";
  const t = (es: string, itx: string) => (it ? itx : es);
  const volte = (IT_TOT / IT_SANITA).toFixed(1).replace(".", ",");

  return (
    <main className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 pb-24">
      <SiteNav />
      <div className="mt-6">
        <HeroBanner
          priority
          as="h1"
          src="/photos/money.jpg"
          alt={t("Monedas de euro", "Monete da un euro")}
          kicker={t("👴 Pensiones · la mayor factura pública", "👴 Pensioni · la spesa pubblica più grande")}
          title={t("PENSIONES:", "PENSIONI:")}
          highlight={t("¿QUIÉN LAS PAGA?", "CHI LE PAGA?")}
          stat={t("182.526 M€", "372 miliardi €")}
          statLabel={t("en pensiones en 2025, dato Seguridad Social", "di pensioni nel 2025, dato INPS")}
          accent="#fbbf24"
          accent2="#f43f5e"
        />
        {it ? (
          <Aggiornato date="2025-12-31" source="INPS, Osservatorio pensioni 2025" sourceUrl={INPS_2025} locale="it" />
        ) : (
          <Aggiornato date="2026-11-27" source="Seguridad Social, nómina de noviembre 2026" sourceUrl={SS_NOV_2026} locale="es" />
        )}
      </div>
      <header className="pt-5">
        <p className="text-sm md:text-base text-muted max-w-2xl">
          {t(
            "¿Cuánto cobra de media un jubilado en España? 1.580,6 € al mes en noviembre de 2026, dato de la Seguridad Social: un 4,6% más que hace un año. Y en total el Estado gastó 182.526 millones en pensiones en 2025. Es la factura pública más grande que existe. Aquí ves cuánto cuesta, cuánta gente la cobra y de dónde sale ese dinero.",
            "Quanto spende l'Italia per le pensioni? 372.450 milioni di euro nel 2025, dato INPS: la bolletta pubblica più grande che c'è, più della sanità e più della scuola. Qui vedi quanto costa, quanta gente la prende e da dove escono quei soldi.",
          )}
        </p>
      </header>

      {/* Per te: le domande che la gente fa per sé, non per lo Stato */}
      <section className="mt-5" aria-labelledby="per-te">
        <h2 id="per-te" className="text-sm font-semibold text-muted mb-2">{t("Para ti", "Per te")}</h2>
        <div className="grid sm:grid-cols-2 gap-2.5">
          {(it
            ? [
                { href: "/aumento-pensioni-2027/", label: "Di quanto aumenta la tua pensione nel 2027?" },
                { href: "/quanto-prende-un-pensionato/", label: "Quanto prende un pensionato come te?" },
              ]
            : [
                { href: "/subida-pensiones-2027/", label: "¿Cuánto sube tu pensión en 2027?" },
                { href: "/cuanto-cobra-un-jubilado/", label: "¿Cuánto cobra un jubilado como tú?" },
              ]
          ).map((l) => (
            <Link key={l.href} href={l.href} className="glass min-h-[44px] px-4 py-3 flex items-center justify-between gap-3 font-medium hover:border-cyan transition">
              <span>{l.label}</span>
              <span aria-hidden className="text-cyan">→</span>
            </Link>
          ))}
        </div>
      </section>

      <div className="mt-5">
        <SimpleExplainer title={t("En cristiano", "In parole semplici")} by={t("te lo explica Claro", "te lo spiega Claro")}>
          <p>{t(
            "Aquí está el malentendido más común: tus cotizaciones NO están guardadas en una hucha con tu nombre. El dinero que descuentan de tu nómina hoy se usa hoy mismo para pagar la pensión de los que ya están jubilados. Y cuando te toque a ti, te pagarán los que estén trabajando entonces.",
            "Ecco l'equivoco più diffuso: i tuoi contributi NON sono in un salvadanaio con il tuo nome sopra. I soldi che ti tolgono dalla busta paga oggi servono oggi stesso a pagare la pensione di chi è già in pensione. E quando toccherà a te, te la pagherà chi lavorerà allora.",
          )}</p>
          <p>{t(
            "Por eso importa cuánta gente trabaja y cuánta está jubilada: es una cadena, no una cuenta de ahorro.",
            "Ecco perché conta quanta gente lavora e quanta è in pensione: è una catena, non un libretto di risparmio.",
          )}</p>
        </SimpleExplainer>
      </div>

      {/* I due Paesi */}
      <div className="grid sm:grid-cols-2 gap-3 mt-6">
        {[
          {
            flag: "🇮🇹", name: "Italia", year: t("datos 2025", "dati 2025"),
            tot: t("372.450 M€", "372,5 miliardi €"),
            people: t("16,4 millones de pensionistas", "16,4 milioni di pensionati"),
            media: "26.031 / 19.553 €", mediaLab: t("ingreso medio por pensión al año, hombres / mujeres", "reddito medio da pensione all'anno, uomini / donne"),
            srcs: [{ name: "INPS", url: INPS_2025 }], accent: "#34d399",
          },
          {
            flag: "🇪🇸", name: t("España", "Spagna"), year: t("gasto 2025 · pensionistas nov 2026", "spesa 2025 · pensionati nov 2026"),
            tot: t("182.526 M€", "182,5 miliardi €"),
            people: t("9,6 millones de pensionistas", "9,6 milioni di pensionati"),
            media: "1.580,6 €", mediaLab: t("pensión media de jubilación (al mes)", "pensione media di vecchiaia (al mese)"),
            srcs: [
              { name: t("Seguridad Social, gasto 2025", "Seguridad Social, spesa 2025"), url: SS_GASTO_2025 },
              { name: t("nómina nov 2026", "dati nov 2026"), url: SS_NOV_2026 },
            ],
            accent: "#a5b4fc",
          },
        ].map((c) => (
          <div key={c.name} className="glass p-5 relative overflow-hidden">
            <span className="absolute inset-x-0 top-0 h-px" style={{ background: `linear-gradient(90deg,transparent,${c.accent},transparent)` }} />
            <p className="text-sm font-semibold">{c.flag} {c.name} <span className="text-muted font-normal">· {c.year}</span></p>
            <p className="tabular text-2xl font-bold mt-2" style={{ color: c.accent }}>{c.tot}</p>
            <p className="text-[11px] text-muted">{t("de gasto en pensiones al año", "di spesa per pensioni all'anno")}</p>
            <div className="mt-3 space-y-1.5 text-xs">
              <div className="flex justify-between gap-2">
                <span className="text-muted">{t("Cuánta gente la cobra", "Quanti la prendono")}</span>
                <span className="font-medium text-right">{c.people}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-muted">{c.mediaLab}</span>
                <span className="tabular font-semibold" style={{ color: c.accent }}>{c.media}</span>
              </div>
            </div>
            <p className="text-[11px] text-muted/80 mt-2">
              {t("Fuente", "Fonte")}:{" "}
              {c.srcs.map((s, i) => (
                <span key={s.url}>
                  {i > 0 ? " · " : ""}
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-fg">{s.name}</a>
                </span>
              ))}
            </p>
          </div>
        ))}
      </div>

      {/* Il confronto che colpisce */}
      <section className="mt-8 glass p-5 border border-amber-400/25">
        <h2 className="text-lg font-semibold mb-2">😮 {t("Para que te hagas una idea", "Per farti un'idea")}</h2>
        <p className="text-sm text-muted">
          {t(
            `En Italia las pensiones cuestan ${volte} veces toda la sanidad pública: 372.450 M€ frente a 148.522 M€. Es, con diferencia, la mayor partida de gasto público del país.`,
            `In Italia le pensioni costano ${volte} volte tutta la sanità pubblica: 372,5 miliardi contro 148,5. È di gran lunga la voce di spesa pubblica più grande del Paese.`,
          )}
        </p>
        <ShareFact
          className="mt-2"
          lang={it ? "it" : "es"}
          text={t(
            "👴 Italia se gasta 372.450 M€ al año en pensiones: 2,5 veces todo el gasto sanitario público. Es la mayor factura del Estado. 👀 Datos oficiales",
            "👴 L'Italia spende 372 miliardi l'anno di pensioni: 2,5 volte tutta la sanità pubblica. È la voce più grande del bilancio dello Stato. 👀 Dati ufficiali",
          )}
        />
      </section>

      <ShareBar className="mt-8" lang={it ? "it" : "es"} text={t(
        "👴 Las pensiones son la mayor factura pública: 182.526 M€ en 2025 en España (Seguridad Social), 372.450 M€ en Italia (INPS). Y tus cotizaciones no están en una hucha: pagan las pensiones de hoy. 👀",
        "👴 Le pensioni sono la spesa pubblica più grande: 372 miliardi nel 2025 in Italia (INPS), 182,5 in Spagna (Seguridad Social). E i tuoi contributi non sono in un salvadanaio: pagano le pensioni di oggi. 👀",
      )} />

      {/* FAQ dalle domande PAA reali */}
      <section className="mt-10">
        <h2 className="text-lg font-semibold mb-3">{t("Preguntas frecuentes", "Domande frequenti")}</h2>
        <div className="space-y-2.5">
          {(it
            ? [
                { q: "Quanto spende l'Italia ogni anno per le pensioni?", a: "372.450 milioni di euro nel 2025, cioè quasi 372 miliardi e mezzo, il 2,3% in più del 2024. È la voce di spesa pubblica più grande che c'è: più del doppio della sanità. Fonte: INPS." },
                { q: "Quanti sono i pensionati in Italia?", a: "16,4 milioni di persone a fine 2025, dato INPS. Prendono in tutto 23,2 milioni di pensioni: in media 1,4 a testa, perché c'è chi ne ha più di una." },
                { q: "Che percentuale del PIL spendiamo per le pensioni?", a: "Intorno al 16% del PIL secondo l'OCSE (Pensions at a Glance 2025): tra i Paesi OCSE è una delle quote più alte, seconda solo alla Grecia. Pesano l'età media alta e il numero di pensionati rispetto a chi lavora.", link: OCSE_PAG_2025 },
                { q: "Chi paga le pensioni?", a: "Chi lavora oggi. I contributi che ti tolgono dalla busta paga non finiscono in un salvadanaio con il tuo nome: pagano le pensioni di chi è già in pensione adesso. La tua la pagherà chi lavorerà quando toccherà a te." },
                { q: "Quanto si prende di pensione in media?", a: "Nel 2025 un pensionato italiano ha preso in media 26.031 € l'anno se uomo e 19.553 € se donna, dato INPS: gli uomini prendono il 33% in più. In Spagna la pensione media di vecchiaia è 1.580,6 € al mese a novembre 2026, dato Seguridad Social." },
              ]
            : [
                { q: "¿Cuánto gasta España en pensiones al año?", a: "182.526 millones de euros en 2025 en pensiones contributivas (jubilación, incapacidad, viudedad, orfandad y favor de familiares), un 5,7% más que en 2024, dato de la Seguridad Social. No incluye las clases pasivas de los funcionarios, que paga el Estado aparte." },
                { q: "¿Cuántos pensionistas hay en España?", a: "9,6 millones de personas en noviembre de 2026, dato de la Seguridad Social. Cobran casi 10,6 millones de pensiones, porque hay quien cobra más de una. Solo la nómina de noviembre fueron 14.573,9 millones, más otros 14.241 millones de paga extra." },
                { q: "¿Quién paga las pensiones?", a: "Los que trabajan hoy. Las cotizaciones que te descuentan de la nómina no van a una hucha con tu nombre: pagan las pensiones de los que ya están jubilados. La tuya la pagarán los que trabajen cuando te toque." },
                { q: "¿Cuánto se gasta en pensiones comparado con la sanidad?", a: "Mucho más. En España las pensiones contributivas costaron 182.526 M€ en 2025 frente a los 101.739 M€ de la sanidad pública: 1,8 veces. En Italia la diferencia es aún mayor, 2,5 veces." },
                { q: "¿Cuánto es la pensión media?", a: "1.580,6 € al mes la de jubilación en noviembre de 2026, dato de la Seguridad Social, un 4,6% más que hace un año. Si cuentas todas las pensiones (también viudedad e incapacidad), la media baja a 1.379,1 €." },
              ]
          ).map((f, i) => (
            <details key={i} className="glass p-4" {...(i === 0 ? { open: true } : {})}>
              <summary className="font-medium cursor-pointer marker:text-cyan">{f.q}</summary>
              <p className="text-sm text-muted mt-2">
                {f.a}
                {"link" in f && f.link ? (
                  <>
                    {" "}
                    <a href={f.link} target="_blank" rel="noopener noreferrer" className="underline hover:text-fg">OCSE →</a>
                  </>
                ) : null}
              </p>
            </details>
          ))}
        </div>
      </section>

      <nav className="mt-10 flex flex-wrap gap-3">
        <Link href={it ? "/spesa-sanita/" : "/gasto-sanidad/"} className="px-5 py-2.5 rounded-full font-medium text-[#05070f] bg-gradient-to-r from-cyan to-violet hover:brightness-110 transition inline-block">
          {t("El dinero de la sanidad →", "I soldi della sanità →")}
        </Link>
        <Link href={it ? "/debito-pubblico/" : "/deuda-nacional/"} className="px-5 py-2.5 rounded-full font-medium border border-[var(--panel-border)] hover:border-cyan transition inline-block">
          {t("¿Cuánto debe el Estado?", "Quanto deve lo Stato?")}
        </Link>
      </nav>

      <footer className="mt-16 pt-8 border-t border-[var(--panel-border)] text-sm text-muted">
        <p><span className="neon-text font-semibold">Cuentas Claras</span> · Made in Italy 🇮🇹</p>
      </footer>
    </main>
  );
}

export default function PensioniClient({ locale }: { locale?: "es" | "it" }) {
  return (
    <LocaleProvider force={locale}>
      <Inner />
    </LocaleProvider>
  );
}
