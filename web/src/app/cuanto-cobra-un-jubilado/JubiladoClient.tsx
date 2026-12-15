"use client";

import Link from "next/link";
import { LocaleProvider, useLocale } from "@/i18n/LocaleProvider";
import SiteNav from "@/components/SiteNav";
import HeroBanner from "@/components/HeroBanner";
import SimpleExplainer from "@/components/SimpleExplainer";
import ShareBar from "@/components/ShareBar";
import Aggiornato from "@/components/Aggiornato";
import {
  FUENTES, DATA_ES, DATA_IT,
  ES_TIPI, ES_TOT, ES_PENSIONISTI, ES_JUB, ES_JUB_UOMINI, ES_JUB_DONNE, ES_NUOVE_JUB,
  ES_REGIMI, ES_RG, ES_AUT, ES_MINIMOS, ES_MINIMOS_PCT, ES_ANNI_MIN, ES_GAP_JUB, ES_JUB_PCT,
  IT_CAT, IT_TOT, IT_VEC, IT_ASS, IT_VEC_UOMINI, IT_VEC_DONNE, IT_UOMINI, IT_DONNE,
  IT_SOTTO750, IT_SOTTO750_REDDITO, IT_SOTTO750_PCT, IT_SOCIALI, IT_PENSIONATI, IT_PRESTAZIONI,
  IT_ANT_MEDIA, IT_VECPURA_MEDIA, IT_GAP_VEC, IT_ETA, IT_ANNI_MIN,
  ASSEGNO_SOCIALE, ASSEGNO_SOGLIA, ASSEGNO_SOGLIA_CONIUGI, MINIMO_IT,
  eur1, eur2, num, mln, numEs, numIt, type Faq, type Riga,
} from "./dati";
import { ES_GEN, IT_PEREQ } from "../subida-pensiones-2027/dati";

// Quanto prende un pensionato, in Spagna e in Italia. Cifre ufficiali: Seguridad Social
// (novembre 2026) e INPS (pensioni vigenti al 1° gennaio 2026). Il dettaglio delle fonti
// e dei calcoli è in ./dati.ts. Pagina ES = prima la Spagna; pagina IT = prima l'Italia.
// Niente simulazioni «con X anni di contributi»: si spiega solo il meccanismo.

function Fonte({ f, label }: { f: { url: string }; label: string }) {
  return <a href={f.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-fg">{label}</a>;
}

function Tabella({ righe, tot, it, col, totLabel }: { righe: Riga[]; tot?: { n: number; media: number }; it: boolean; col: [string, string, string]; totLabel?: string }) {
  return (
    <div className="glass p-3 sm:p-4 overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-xs text-muted text-left">
            <th className="font-normal pb-2 pr-2">{col[0]}</th>
            <th className="font-normal pb-2 px-2 text-right">{col[1]}</th>
            <th className="font-normal pb-2 pl-2 text-right">{col[2]}</th>
          </tr>
        </thead>
        <tbody>
          {righe.map((r) => (
            <tr key={r.k} className="border-t border-white/5">
              <td className="py-2 pr-2">{it ? r.it : r.es}</td>
              <td className="py-2 px-2 text-right tabular whitespace-nowrap text-muted">{num(r.n, it)}</td>
              <td className="py-2 pl-2 text-right tabular whitespace-nowrap font-semibold text-emerald-300">{eur1(r.media, it)}</td>
            </tr>
          ))}
          {tot && (
            <tr className="border-t border-white/15">
              <td className="py-2 pr-2 font-semibold">{totLabel}</td>
              <td className="py-2 px-2 text-right tabular whitespace-nowrap font-semibold">{num(tot.n, it)}</td>
              <td className="py-2 pl-2 text-right tabular whitespace-nowrap font-semibold text-cyan">{eur1(tot.media, it)}</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

function Inner({ faq, risposta }: { faq: Faq[]; risposta: string }) {
  const { locale } = useLocale();
  const it = locale === "it";
  const t = (es: string, itx: string) => (it ? itx : es);
  const e1 = (n: number) => eur1(n, it);
  const e2 = (n: number) => eur2(n, it);
  const n0 = (n: number) => num(n, it);
  const m1 = (n: number) => mln(n, it);
  const pct = (n: number) => (it ? numIt : numEs)(n, Number.isInteger(n) ? 0 : 1);

  const colTipo: [string, string, string] = [t("Tipo de pensión", "Tipo di pensione"), t("Pensiones", "Pensioni"), t("Media al mes", "Media al mese")];

  // ── Blocco Spagna ──
  const spagna = (
    <section className="mt-10" id="espana">
      <h2 className="text-lg md:text-xl font-semibold">🇪🇸 {t("Cuánto cobra un jubilado en España, tipo a tipo", "Quanto prende un pensionato in Spagna, tipo per tipo")}</h2>
      <p className="text-xs text-cyan/70 mb-4">{t(
        "Pensiones contributivas en vigor en noviembre de 2026. Euros brutos al mes, en 14 pagas.",
        "Pensioni contributive spagnole in vigore a novembre 2026. Euro lordi al mese, per 14 mensilità.",
      )}</p>
      <div className="grid grid-cols-3 gap-3 mb-4">
        {[
          { v: e1(ES_JUB.media), l: t("jubilación, media al mes", "vecchiaia, media al mese"), c: "#34d399" },
          { v: e1(ES_TOT.media), l: t("media de todas las pensiones", "media di tutte le pensioni"), c: "#22d3ee" },
          { v: m1(ES_PENSIONISTI), l: t("de pensionistas", "di pensionati"), c: "#a5b4fc" },
        ].map((k) => (
          <div key={k.l} className="glass p-4 text-center">
            <p className="tabular text-base md:text-2xl font-semibold" style={{ color: k.c }}>{k.v}</p>
            <p className="text-[11px] text-muted mt-1">{k.l}</p>
          </div>
        ))}
      </div>
      <Tabella righe={ES_TIPI} tot={ES_TOT} it={it} col={colTipo} totLabel={t("Todas las pensiones", "Tutte le pensioni")} />
      <p className="text-sm text-muted mt-3">{t(
        `La jubilación es la grande: ${ES_JUB_PCT} de cada 100 pensiones. Los hombres jubilados cobran ${e1(ES_JUB_UOMINI)} de media y las mujeres ${e1(ES_JUB_DONNE)}: un ${ES_GAP_JUB}% menos. Quien se jubiló en octubre de 2026 empieza con ${e1(ES_NUOVE_JUB)} de media.`,
        `La vecchiaia è la parte grossa: ${ES_JUB_PCT} pensioni su 100. Gli uomini in pensione prendono in media ${e1(ES_JUB_UOMINI)}, le donne ${e1(ES_JUB_DONNE)}: il ${ES_GAP_JUB}% in meno. Chi è andato in pensione a ottobre 2026 parte da ${e1(ES_NUOVE_JUB)} di media.`,
      )}</p>

      <h3 className="text-base font-semibold mt-8 mb-2">{t("¿Asalariado o autónomo? Cambia mucho", "Dipendente o autonomo? Cambia tanto")}</h3>
      <p className="text-xs text-cyan/70 mb-3">{t("Solo pensiones de jubilación, según dónde cotizaste.", "Solo pensioni di vecchiaia, secondo dove hai versato i contributi.")}</p>
      <Tabella righe={ES_REGIMI} it={it} col={[t("Régimen", "Regime"), t("Pensiones", "Pensioni"), t("Media al mes", "Media al mese")]} />
      <p className="text-sm text-muted mt-3">{t(
        `Un asalariado jubilado cobra ${e1(ES_RG.media)}. Un autónomo, ${e1(ES_AUT.media)}. La pensión sigue a lo que pagaste: menos cotización, menos pensión.`,
        `Un dipendente in pensione prende ${e1(ES_RG.media)}. Un autonomo, ${e1(ES_AUT.media)}. La pensione segue quello che hai versato: meno contributi, meno pensione.`,
      )}</p>
      <p className="text-xs text-muted mt-2">
        {t("Fuente: ", "Fonte: ")}<Fonte f={FUENTES.ssNota} label={t("Seguridad Social, nota del 27/11/2026", "Seguridad Social, nota del 27/11/2026")} />
        {" · "}<Fonte f={FUENTES.ssExcel} label={t("tablas de noviembre 2026 (Excel)", "tabelle di novembre 2026 (Excel)")} />
        {t(". Porcentajes: cálculo nuestro.", ". Percentuali: calcolo nostro.")}
      </p>
    </section>
  );

  // ── Blocco Italia ──
  const italia = (
    <section className="mt-10" id="italia">
      <h2 className="text-lg md:text-xl font-semibold">🇮🇹 {t("Cuánto cobra un jubilado en Italia, tipo a tipo", "Quanto prende un pensionato in Italia, tipo per tipo")}</h2>
      <p className="text-xs text-cyan/70 mb-4">{t(
        "Pensiones pagadas por el INPS en vigor el 1 de enero de 2026. Euros brutos al mes.",
        "Pensioni pagate dall'INPS, in vigore al 1° gennaio 2026. Euro lordi al mese.",
      )}</p>
      <div className="grid grid-cols-3 gap-3 mb-4">
        {[
          { v: e1(IT_VEC.media), l: t("vejez y anticipadas, media al mes", "vecchiaia e anticipate, media al mese"), c: "#34d399" },
          { v: e1(IT_TOT.media), l: t("media de todas las pensiones", "media di tutte le pensioni"), c: "#22d3ee" },
          { v: `${pct(IT_SOTTO750_PCT)}%`, l: t("de las pensiones, por debajo de 750 €", "delle pensioni sotto i 750 €"), c: "#fbbf24" },
        ].map((k) => (
          <div key={k.l} className="glass p-4 text-center">
            <p className="tabular text-base md:text-2xl font-semibold" style={{ color: k.c }}>{k.v}</p>
            <p className="text-[11px] text-muted mt-1">{k.l}</p>
          </div>
        ))}
      </div>
      <Tabella righe={IT_CAT} tot={IT_TOT} it={it} col={colTipo} totLabel={t("Todas las pensiones", "Tutte le pensioni")} />
      <p className="text-sm text-muted mt-3">{t(
        `Dentro de «vejez» hay dos mundos. La pensión anticipada, de quien se jubiló antes con muchos años cotizados, ronda los ${e1(IT_ANT_MEDIA)} al mes. La de vejez «pura», de quien esperó a la edad legal, ronda los ${e1(IT_VECPURA_MEDIA)}. Estas dos medias son cálculo nuestro con las cifras del INPS.`,
        `Dentro la «vecchiaia» ci sono due mondi. La pensione anticipata, di chi è uscito prima con tanti anni di contributi, è in media di circa ${e1(IT_ANT_MEDIA)} al mese. Quella di vecchiaia «pura», di chi ha aspettato l'età, è di circa ${e1(IT_VECPURA_MEDIA)}. Queste due medie sono un nostro calcolo sulle cifre INPS.`,
      )}</p>
      <p className="text-sm text-muted mt-2">{t(
        `Hombres y mujeres: ${e1(IT_UOMINI)} contra ${e1(IT_DONNE)} de media. En las pensiones de vejez, ${e1(IT_VEC_UOMINI)} contra ${e1(IT_VEC_DONNE)}: ellas cobran un ${IT_GAP_VEC}% menos.`,
        `Uomini e donne: ${e1(IT_UOMINI)} contro ${e1(IT_DONNE)} in media. Nelle pensioni di vecchiaia, ${e1(IT_VEC_UOMINI)} contro ${e1(IT_VEC_DONNE)}: le donne prendono il ${IT_GAP_VEC}% in meno.`,
      )}</p>

      <div className="mt-6 glass p-5 border border-amber-400/25">
        <h3 className="text-base font-semibold mb-2">🧓 {t("¿Y el «pensionista social»? El assegno sociale", "E il pensionato sociale? L'assegno sociale")}</h3>
        <p className="text-sm text-muted">{t(
          `Es la ayuda para quien no llegó a tener una pensión propia y tiene pocos ingresos. En 2026 vale ${e2(ASSEGNO_SOCIALE)} al mes, en 13 pagas, y no paga impuestos. Entera solo si no tienes ingresos. Si no estás casado, tus ingresos deben quedar por debajo de ${e2(ASSEGNO_SOGLIA)} al año. Si estás casado, los de la pareja por debajo de ${e2(ASSEGNO_SOGLIA_CONIUGI)}.`,
          `È l'aiuto per chi non è arrivato ad avere una pensione sua e ha pochi redditi. Nel 2026 vale ${e2(ASSEGNO_SOCIALE)} al mese, per 13 mensilità, ed è senza tasse. Lo prendi intero solo se non hai redditi. Se non sei sposato, il tuo reddito deve stare sotto ${e2(ASSEGNO_SOGLIA)} l'anno. Se sei sposato, quello della coppia sotto ${e2(ASSEGNO_SOGLIA_CONIUGI)}.`,
        )}</p>
        <p className="text-sm text-muted mt-2">{t(
          `Pensiones y assegni sociales pagados por el INPS: ${n0(IT_SOCIALI)}. Todas las prestaciones sin cotizaciones juntas (con las de invalidez civil) dan ${e1(IT_ASS.media)} de media al mes.`,
          `Pensioni e assegni sociali pagati dall'INPS: ${n0(IT_SOCIALI)}. Tutte le prestazioni senza contributi messe insieme (con quelle agli invalidi civili) fanno ${e1(IT_ASS.media)} in media al mese.`,
        )}</p>
        <p className="text-xs text-muted mt-2">
          {t("Fuente: ", "Fonte: ")}<Fonte f={FUENTES.inpsAssegno} label={t("INPS, assegno sociale 2026", "INPS, assegno sociale 2026")} />
          {t(". La cifra de 2027 llega con la circular del INPS sobre 2027: ", ". La cifra 2027 arriva con la circolare INPS sul 2027: ")}
          <Link href={it ? "/aumento-pensioni-2027/" : "/subida-pensiones-2027/"} className="underline hover:text-fg">{t("subida de 2027", "aumento 2027")}</Link>.
        </p>
      </div>

      <p className="text-xs text-muted mt-3">
        {t("Fuente: ", "Fonte: ")}<Fonte f={FUENTES.inpsNews} label={t("INPS, Observatorio de pensiones (1/1/2026)", "INPS, Osservatorio pensioni (1/1/2026)")} />
        {" · "}<Fonte f={FUENTES.inpsPdf} label={t("informe completo (PDF, tablas 3 y 13)", "rapporto completo (PDF, tavole 3 e 13)")} />
        {t(
          ". Aquí solo están las pensiones del INPS: las de otros entes no entran, por eso el total de todos los entes es más alto.",
          ". Qui ci sono solo le pensioni INPS: quelle di altri enti non entrano, per questo il totale di tutti gli enti è più alto.",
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
          kicker={t("👵 Pensiones · noviembre 2026", "👵 Pensioni · 2026")}
          title={t("¿CUÁNTO COBRA", "QUANTO PRENDE")}
          highlight={t("UN JUBILADO?", "UN PENSIONATO?")}
          stat={it ? e1(IT_TOT.media) : e1(ES_JUB.media)}
          statLabel={t("pensión media de jubilación, al mes", "pensione media INPS, al mese")}
          accent="#34d399"
          accent2="#22d3ee"
        />
      </div>

      {it ? (
        <Aggiornato date={DATA_IT} source="INPS, Osservatorio pensioni" sourceUrl={FUENTES.inpsNews.url} locale="it" />
      ) : (
        <Aggiornato date={DATA_ES} source="Seguridad Social, nómina de noviembre 2026" sourceUrl={FUENTES.ssNota.url} locale="es" />
      )}

      <header className="pt-4">
        {/* La risposta diretta va in alto: è quella che citano Google e le IA. */}
        <p className="text-base md:text-lg max-w-2xl">{risposta}</p>
      </header>

      <div className="mt-5" data-claro="explainer">
        <SimpleExplainer title={t("En cristiano", "In parole semplici")} by={t("te lo explica Claro", "te lo spiega Claro")}>
          <p>{t(
            "Piensa en una hucha. Cada mes que trabajas, una parte de tu nómina se va a la Seguridad Social. Esa hucha no se guarda para ti: paga las pensiones de hoy. A cambio, el día que te jubilas te toca a ti.",
            "Pensa a un salvadanaio. Ogni mese che lavori, una parte della busta paga va all'INPS. Quei soldi non restano lì per te: pagano le pensioni di oggi. In cambio, quando vai in pensione tocca a te.",
          )}</p>
          <p>{it
            ? `Quanto prendi dipende da quanto hai versato e da quando esci. Chi ha cominciato a lavorare dal 1996 ha un conto che cresce con i contributi: all'uscita diventa un assegno al mese, e più tardi esci, più alto è l'assegno. Chi ha contributi di prima ha una parte calcolata sugli ultimi stipendi. Per la pensione di vecchiaia servono ${IT_ETA} anni nel 2026 e almeno ${IT_ANNI_MIN} anni di contributi.`
            : `Lo que cobras depende de dos cosas: cuánto cotizaste en tus últimos años de trabajo (eso es la «base reguladora») y cuántos años cotizaste en total. Más años, más porcentaje de esa base. Hacen falta al menos ${ES_ANNI_MIN} años cotizados. En 2026 te jubilas a los 65 si llevas 38 años y 3 meses cotizados; si no, a los 66 años y 10 meses.`}</p>
          <p>{it
            ? `Il trucco: una pensione bassa non vuol dire un pensionato povero. A fine 2025 c'erano ${m1(IT_PRESTAZIONI)} di pensioni per ${m1(IT_PENSIONATI)} di persone: tanti ne prendono due, per esempio la propria e quella di reversibilità. Delle ${n0(IT_SOTTO750)} pensioni sotto i 750 €, solo ${n0(IT_SOTTO750_REDDITO)} sono aiuti legati a un reddito basso. Per alcune pensioni basse c'è l'«integrazione al minimo»: nel 2026 il minimo è ${e2(MINIMO_IT)} al mese, valore provvisorio INPS.`
            : `El truco: si tu pensión sale muy baja, el Estado te la sube hasta la mínima. Es el «complemento a mínimos», y lo cobran ${n0(ES_MINIMOS)} pensiones: una de cada cinco (${ES_MINIMOS_PCT}%). Por eso la media no lo cuenta todo.`}</p>
        </SimpleExplainer>
      </div>

      {it ? italia : spagna}

      <section className="mt-10 glass p-5 border border-cyan/25">
        <h2 className="text-lg font-semibold mb-2">⚖️ {t("¿Y en el otro país?", "E nell'altro Paese?")}</h2>
        <p className="text-sm text-muted">{it
          ? `In Spagna un pensionato di vecchiaia prende in media ${e1(ES_JUB.media)} al mese (Seguridad Social, novembre 2026), ma per 14 mensilità. In Italia la pensione di vecchiaia o anticipata fa ${e1(IT_VEC.media)} (INPS, 1° gennaio 2026), per 13 mensilità. Le date e i conteggi non sono identici: il confronto va preso con le pinze.`
          : `En Italia, una pensión de vejez o anticipada del INPS es de ${e1(IT_VEC.media)} al mes de media (1 de enero de 2026), en 13 pagas. En España, la de jubilación es de ${e1(ES_JUB.media)} (noviembre de 2026), en 14 pagas. Fechas y forma de contar no son iguales: compáralas con cuidado.`}</p>
      </section>

      {it ? spagna : italia}

      <section className="mt-10 glass p-5 border border-violet-400/25">
        <h2 className="text-lg font-semibold mb-2">📅 {t("¿Y en 2027?", "E nel 2027?")}</h2>
        <p className="text-sm text-muted">{t(
          `En España las pensiones contributivas suben un ${pct(ES_GEN)}% el 1 de enero de 2027: lo aprobó el Consejo de Ministros el 15/12/2026, dato Seguridad Social, y falta que salga en el BOE. En Italia suben un ${pct(IT_PEREQ)}% provisional (decreto en la Gazzetta Ufficiale del 24/11/2026); las cifras del mínimo llegan con la circular del INPS.`,
          `In Italia le pensioni salgono del ${pct(IT_PEREQ)}% provvisorio dal 1° gennaio 2027 (decreto in Gazzetta Ufficiale del 24/11/2026). Minimo e assegno sociale 2027 arrivano con la circolare INPS. In Spagna salgono del ${pct(ES_GEN)}%: l'ha approvato il Consiglio dei ministri il 15/12/2026, dato Seguridad Social, e manca la pubblicazione sul BOE.`,
        )}</p>
        <div className="mt-3 flex flex-wrap gap-3">
          <Link href={it ? "/aumento-pensioni-2027/" : "/subida-pensiones-2027/"} className="px-5 py-2.5 rounded-full font-medium text-[#05070f] bg-gradient-to-r from-cyan to-violet hover:brightness-110 transition inline-block">
            {t("Subida de las pensiones 2027 →", "Aumento delle pensioni 2027 →")}
          </Link>
          <Link href={it ? "/subida-pensiones-2027/" : "/aumento-pensioni-2027/"} className="px-5 py-2.5 rounded-full font-medium border border-[var(--panel-border)] hover:border-cyan transition inline-block">
            {t("Y en Italia", "E in Spagna")}
          </Link>
        </div>
      </section>

      <ShareBar className="mt-6" lang={it ? "it" : "es"} text={t(
        `👵 Un jubilado cobra de media ${e1(ES_JUB.media)} al mes en España, pero un autónomo ${e1(ES_AUT.media)} 👀 Datos de la Seguridad Social`,
        `👵 Una pensione INPS vale in media ${e1(IT_TOT.media)} al mese, ma quasi una su due sta sotto i 750 € 👀 Dati INPS`,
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
        <Link href={it ? "/spesa-pensioni/" : "/gasto-pensiones/"} className="px-5 py-2.5 rounded-full font-medium text-[#05070f] bg-gradient-to-r from-cyan to-violet hover:brightness-110 transition inline-block">
          {t("¿Cuánto gasta el Estado en pensiones? →", "Quanto spende lo Stato in pensioni? →")}
        </Link>
        <Link href={it ? "/stipendi-professioni/" : "/sueldos-profesiones/"} className="px-5 py-2.5 rounded-full font-medium border border-[var(--panel-border)] hover:border-cyan transition inline-block">
          {t("¿Y los sueldos?", "E gli stipendi?")}
        </Link>
        <Link href={it ? "/come-lavoriamo/" : "/metodologia/"} className="px-5 py-2.5 rounded-full font-medium border border-[var(--panel-border)] hover:border-cyan transition inline-block">
          {t("Cómo trabajamos los datos", "Come lavoriamo sui dati")}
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
export default function JubiladoClient({ locale, faq, risposta }: { locale?: "es" | "it"; faq: Faq[]; risposta: string }) {
  return (
    <LocaleProvider force={locale}>
      <Inner faq={faq} risposta={risposta} />
    </LocaleProvider>
  );
}
