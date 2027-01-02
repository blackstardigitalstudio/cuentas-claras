"use client";

import Link from "next/link";
import { LocaleProvider, useLocale } from "@/i18n/LocaleProvider";
import SiteNav from "@/components/SiteNav";
import HeroBanner from "@/components/HeroBanner";
import SimpleExplainer from "@/components/SimpleExplainer";
import ShareBar from "@/components/ShareBar";
import Aggiornato from "@/components/Aggiornato";
import {
  FUENTES, PRENSA, SC, SC_VECINO, SC_VOCI, SC_CURIOSI, ES_PARTES, LP, STATO, STATO_2025, STATO_MEDIA, SANTHIA, SC_2027, CARRO, VELA_2025, VIAREGGIO_2027, VIAREGGIO_REGIONE, DATE_ES, DATE_IT,
  BILANCI_IT, CENTO, SCIACCA, VIAREGGIO_COMUNE, CARNEVALI_IT, FAQ_ES, FAQ_IT, fEs, fIt, eurEs, eurIt,
} from "./dati";

// I soldi pubblici dei carnevali. Spagna: quanto spende il comune. Italia: il fondo dello
// Stato, paese per paese, e i bilanci delle fondazioni. Cifre e fonti in ./dati.ts.
// Le cifre di stampa stanno in un riquadro a parte, con il nome del giornale.

function Fonte({ f, label }: { f: { name: string; url: string }; label?: string }) {
  return <a href={f.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-fg">{label ?? f.name}</a>;
}

function Inner() {
  const { locale } = useLocale();
  const it = locale === "it";
  const t = (es: string, itx: string) => (it ? itx : es);
  const eur = (x: number, dec = 0) => (it ? eurIt(x, dec) : eurEs(x, dec));
  const f1 = (x: number) => (it ? fIt(x, 1) : fEs(x, 1));
  const colore = it ? "#f43f5e" : "#fbbf24";

  const kpi = it
    ? [
        { v: String(STATO.ammessi), l: `carnevali con il contributo, su ${STATO.domande} domande` },
        { v: eurIt(STATO.massimo), l: "il massimo, a Putignano" },
        { v: eurIt(STATO_MEDIA), l: "in media a carnevale (conto nostro)" },
      ]
    : [
        { v: eurEs(SC_VECINO), l: "por vecino (cuenta nuestra)" },
        { v: `${fEs(SC_VOCI[0].eur / 1e6, 1)} M€`, l: "para artistas" },
        { v: eurEs(SC_CURIOSI.sardina), l: "para la Sardina" },
      ];

  // 🇪🇸 Santa Cruz, voce per voce
  const santaCruz = (
    <section className="mt-10">
      <h2 className="text-lg md:text-xl font-semibold">🇪🇸 {t("Santa Cruz de Tenerife: ¿en qué se van 7 millones?", "Santa Cruz de Tenerife: dove vanno 7 milioni?")}</h2>
      <p className="text-xs text-cyan/70 mb-4">{t("Presupuesto de 2026, solo Carnaval. Las partidas más grandes.", "Bilancio di previsione 2026, solo Carnevale. Le voci più grandi.")}</p>
      <ul className="space-y-3">
        {SC_VOCI.map((v) => (
          <li key={v.es} className="glass p-3">
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-sm font-medium">{it ? v.it : v.es}</span>
              <span className="tabular text-sm font-semibold text-amber-300 shrink-0">{eur(v.eur)}</span>
            </div>
            <span className="mt-1.5 block h-1.5 rounded-full bg-white/5 overflow-hidden">
              <span className="block h-full rounded-full bg-[#fbbf24]" style={{ width: `${(v.eur / SC_VOCI[0].eur) * 100}%` }} />
            </span>
          </li>
        ))}
      </ul>
      <div className="glass p-4 mt-3 flex items-baseline justify-between gap-3 border border-amber-400/25">
        <span className="font-semibold">{t("Total, con todo lo demás", "Totale, con tutto il resto")}</span>
        <span className="tabular text-lg font-bold text-amber-300 shrink-0">{eur(SC.total)}</span>
      </div>
      <p className="text-sm text-muted mt-3">{t(
        `Dos detalles curiosos. Los fuegos artificiales y el confeti cuestan ${eurEs(SC_CURIOSI.fuegos)}. Los premios a los ganadores de los concursos, ${eurEs(SC_CURIOSI.premios)}.`,
        `Due dettagli curiosi. Fuochi e coriandoli costano ${eurIt(SC_CURIOSI.fuegos)}. I premi ai vincitori dei concorsi, ${eurIt(SC_CURIOSI.premios)}.`,
      )}</p>
      <p className="text-sm text-muted mt-2">{t(
        `¿Y al final? El alcalde habló de ${fEs(SC.gastado, 1)} millones gastados. De ellos, ${fEs(SC.fuera, 1)} millones llegaron de patrocinios, ayudas y puestos de venta. Lo cuenta `,
        `E alla fine? Il sindaco ha parlato di ${fIt(SC.gastado, 1)} milioni spesi. Di questi, ${fIt(SC.fuera, 1)} milioni sono arrivati da sponsor, contributi e bancarelle. Lo racconta `,
      )}<Fonte f={PRENSA.santaCruz} />.</p>
      <p className="text-sm text-muted mt-2">{t(
        `¿Y en 2027? El ayuntamiento da ${fEs(SC_2027.fiestas, 1)} millones a toda el área de Fiestas, no solo al Carnaval. Para el Carnaval, el concejal habla de unos ${fEs(SC_2027.prensa, 1)} millones. Lo cuenta `,
        `E nel 2027? Il comune dà ${fIt(SC_2027.fiestas, 1)} milioni a tutta l'area Feste, non solo al Carnevale. Per il Carnevale l'assessore parla di circa ${fIt(SC_2027.prensa, 1)} milioni. Lo racconta `,
      )}<Fonte f={PRENSA.sc2027} />.</p>
      <p className="text-xs text-muted mt-3">{t("Fuentes: ", "Fonti: ")}<Fonte f={FUENTES.santaCruz} />, <Fonte f={FUENTES.sc2027} />.</p>
    </section>
  );

  const lasPalmas = (
    <section className="mt-6 glass p-5 border border-violet-400/25">
      <h2 className="text-lg font-semibold mb-2">📰 {t("Las Palmas de Gran Canaria: lo que dice la prensa", "Las Palmas de Gran Canaria: cosa dice la stampa")}</h2>
      <p className="text-sm text-muted">{t(
        "Aquí no hemos encontrado el documento del ayuntamiento con el total. Estas cifras las dan los periódicos, que citan papeles municipales:",
        "Qui non abbiamo trovato il documento del comune con il totale. Queste cifre le danno i giornali, che citano carte del comune:",
      )}</p>
      <ul className="mt-3 space-y-2 text-sm text-muted list-disc pl-5">
        <li>{t(
          `Carnaval de 2026: unos ${f1(LP.gastado)} millones gastados. El año empezó con ${f1(LP.previsto)} millones para Carnaval y fiestas. Todavía no es la cuenta definitiva.`,
          `Carnevale 2026: circa ${f1(LP.gastado)} milioni spesi. L'anno era partito con ${f1(LP.previsto)} milioni per Carnevale e feste. Non è ancora il conto definitivo.`,
        )} <Fonte f={PRENSA.lpGasto} /></li>
        <li>{t(
          `En octubre de 2026 el ayuntamiento puso otros ${eurEs(LP.extra)} para pagar lo que faltaba.`,
          `A ottobre 2026 il comune ha messo altri ${eurIt(LP.extra)} per pagare quello che mancava.`,
        )} <Fonte f={PRENSA.lpExtra} /></li>
        <li>{t(
          `Para 2027 se prevén ${LP.previsto2027} millones. Solo los artistas pasan de ${fEs(LP.artistas2026, 2)} a ${fEs(LP.artistas2027, 1)} millones.`,
          `Per il 2027 se ne prevedono ${LP.previsto2027}. Solo gli artisti passano da ${fIt(LP.artistas2026, 2)} a ${fIt(LP.artistas2027, 1)} milioni.`,
        )} <Fonte f={PRENSA.lp2027} /></li>
        <li>{t(`El concierto de Marc Anthony, en 2026: ${eurEs(LP.marc)}, impuestos incluidos.`, `Il concerto di Marc Anthony, nel 2026: ${eurIt(LP.marc)}, tasse comprese.`)} <Fonte f={PRENSA.marc} /></li>
      </ul>
      <p className="text-sm text-muted mt-3">{t(
        `Un trozo sí es oficial: en noviembre de 2025 el pleno añadió ${eurEs(LP.pleno2025)} para organizar el Carnaval de 2026. `,
        `Un pezzo ufficiale c'è: a novembre 2025 il consiglio comunale ha aggiunto ${eurIt(LP.pleno2025)} per organizzare il Carnevale 2026. `,
      )}<Fonte f={FUENTES.lpPleno} /></p>
    </section>
  );

  const altriEs = (
    <section className="mt-10">
      <h2 className="text-lg md:text-xl font-semibold">{t("Cádiz, Badajoz, Águilas y Vilanova: solo una parte", "Cadice, Badajoz, Águilas e Vilanova: solo una parte")}</h2>
      <p className="text-xs text-cyan/70 mb-4">{t("Estas cifras son oficiales, pero no son el coste de toda la fiesta.", "Queste cifre sono ufficiali, ma non sono il costo di tutta la festa.")}</p>
      <ul className="space-y-3">
        {[
          { c: "Cádiz", v: ES_PARTES.coac, d: t("Lo máximo en premios del COAC 2027, adultos", "Il massimo in premi del concorso COAC 2027, adulti"), f: FUENTES.coac },
          { c: "Badajoz", v: ES_PARTES.badajoz, d: t("Premios y ayudas de los concursos de 2027. Suma nuestra de seis bases", "Premi e aiuti dei concorsi 2027. Somma nostra di sei bandi"), f: FUENTES.badajoz },
          { c: "Águilas", v: ES_PARTES.aguilas, d: t("Al año, para la Federación de Peñas. Incluye actos de verano", "L'anno, alla federazione dei gruppi. Compresi eventi estivi"), f: FUENTES.aguilas },
          { c: "Vilanova i la Geltrú", v: ES_PARTES.vilanova, d: t("En 2026, para la federación que organiza el Carnaval", "Nel 2026, alla federazione che organizza il Carnevale"), f: FUENTES.vilanova },
        ].map((r) => (
          <li key={r.c} className="glass p-4">
            <div className="flex items-baseline justify-between gap-3">
              <span className="font-semibold">{r.c}</span>
              <span className="tabular font-semibold text-amber-300 shrink-0">{eur(r.v)}</span>
            </div>
            <p className="text-sm text-muted mt-1">{r.d}</p>
            <p className="text-xs text-muted mt-1">{t("Fuente: ", "Fonte: ")}<Fonte f={r.f} /></p>
          </li>
        ))}
      </ul>
    </section>
  );

  // 🇮🇹 Il fondo dello Stato, tutti e 85
  const statoIt = (
    <section className="mt-10">
      <h2 className="text-lg md:text-xl font-semibold">🇮🇹 {t("Lo que paga el Estado italiano, pueblo a pueblo", "Quanto dà lo Stato, paese per paese")}</h2>
      <p className="text-xs text-cyan/70 mb-4">{t(`Los ${STATO.ammessi} carnavales históricos con dinero de ${STATO.anno}, por orden de euros.`, `Gli ${STATO.ammessi} carnevali storici con i soldi del ${STATO.anno}, in ordine di euro. Scorri la tabella per trovare il tuo.`)}</p>
      <div className="glass overflow-x-auto max-h-[32rem] overflow-y-auto" tabIndex={0} role="region" aria-label={t("Tabla de los carnavales", "Tabella dei carnevali")}>
        <table className="w-full text-sm">
          <caption className="sr-only">{t("Ayudas del Estado italiano a los carnavales históricos, 2026", "Contributi dello Stato ai carnevali storici, 2026")}</caption>
          <thead>
            <tr className="text-left text-xs text-muted sticky top-0 bg-[#0b1020]">
              <th scope="col" className="px-3 py-2.5 font-medium">{t("Carnaval", "Carnevale")}</th>
              <th scope="col" className="px-3 py-2.5 font-medium text-right">{t("Puntos", "Punti")}</th>
              <th scope="col" className="px-3 py-2.5 font-medium text-right">{t("Euros", "Euro")}</th>
            </tr>
          </thead>
          <tbody>
            {CARNEVALI_IT.map((r) => (
              <tr key={r.c} className="border-t border-white/5">
                <th scope="row" className="px-3 py-2 font-medium text-left">{r.c}</th>
                <td className="tabular px-3 py-2 text-right text-muted">{r.punti}</td>
                <td className="tabular px-3 py-2 text-right font-semibold text-rose-300 whitespace-nowrap">{eur(r.eur, 2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="glass p-4 mt-3 flex items-baseline justify-between gap-3 border border-rose-400/25">
        <span className="font-semibold">{t("Total", "Totale")}</span>
        <span className="tabular text-lg font-bold text-rose-300 shrink-0">{eur(STATO.totale, 2)}</span>
      </div>
      <p className="text-xs text-muted mt-3">{t(
        "El dinero va al ayuntamiento, a la fundación o a la asociación que organiza la fiesta. Fuente: ",
        "I soldi vanno al comune, alla fondazione o all'associazione che organizza la festa. Fonte: ",
      )}<Fonte f={FUENTES.micDecreto} />.</p>
    </section>
  );

  const truccoIt = (
    <section className="mt-6 glass p-5 border border-cyan/25">
      <h2 className="text-lg font-semibold mb-2">🎭 Il trucco: decide un voto</h2>
      <p className="text-sm text-muted">Una commissione dà un punteggio a ogni carnevale, fino a 100. Sotto {STATO.soglia} non prendi niente. Più punti hai, più soldi arrivano.</p>
      <p className="text-sm text-muted mt-2">Ci sono due tetti. Lo Stato copre al massimo il {STATO.quotaMax}% delle spese ammesse. E non dà mai più di quello che hai chiesto. Per questo Remanzacco ha 71 punti come Saluzzo, ma prende meno della metà.</p>
      <p className="text-sm text-muted mt-2">Nel 2026 quasi tutti prendono meno. La torta è quasi uguale, ma le fette sono {STATO.ammessi}: nel 2025 erano {STATO_2025.ammessi}. Santhià aveva {eurIt(SANTHIA.a2024, 2)} per il 2024, con le regole vecchie. Per il 2025 ne ha avuti {eurIt(SANTHIA.a2025, 2)}, per il 2026 {eurIt(SANTHIA.a2026, 2)}.</p>
      <p className="text-xs text-muted mt-2">Fonti: <Fonte f={FUENTES.micDecreto} />, <Fonte f={FUENTES.micDecreto2025} />, <Fonte f={FUENTES.micPagamenti} />.</p>
    </section>
  );

  const bilanciIt = (
    <section className="mt-10">
      <h2 className="text-lg md:text-xl font-semibold">Chi dà i soldi a chi organizza: tre bilanci</h2>
      <p className="text-xs text-cyan/70 mb-4">Gli anni sono diversi: non è una classifica. Le spese che il Comune paga da solo, come i vigili o la pulizia, qui possono mancare.</p>
      <div className="space-y-3">
        {BILANCI_IT.map((b) => (
          <div key={b.c} className="glass p-4">
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="font-semibold">{b.c}</h3>
              <p className="text-xs text-muted">{b.anno}</p>
            </div>
            <ul className="mt-3 space-y-2">
              {[["Comune", b.comune], ["Regione", b.regione], ["Stato", b.stato], ["Biglietti venduti", b.biglietti]].map(([k, v]) => (
                <li key={k} className="flex items-baseline justify-between gap-3">
                  <span className="text-sm text-muted">{k}</span>
                  <span className="tabular text-sm font-semibold text-rose-300 shrink-0">{eurIt(v as number)}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs text-muted mt-3">{b.notaIt} Fonte: <Fonte f={b.f} />.</p>
          </div>
        ))}
        <div className="glass p-4">
          <h3 className="font-semibold">Quanto costa un carro?</h3>
          <p className="text-sm text-muted mt-1">A Putignano, nel 2025, ogni carro ha avuto {eurIt(CARRO.putignano)} di contributo. <Fonte f={FUENTES.putignano2025} label="Bilancio 2025" /></p>
          <p className="text-sm text-muted mt-2">A Sciacca, per il 2027, sono {eurIt(CARRO.sciacca)} a carro. Lo scrive il <Fonte f={PRENSA.sciacca2027} />.</p>
        </div>
        <div className="glass p-4">
          <h3 className="font-semibold">Cento e Sciacca</h3>
          <p className="text-sm text-muted mt-1">Cento, 2026: la Regione mette {eurIt(CENTO.regione)} su un progetto da {eurIt(CENTO.progetto)}. <Fonte f={FUENTES.cento} label="Regione Emilia-Romagna" /></p>
          <p className="text-sm text-muted mt-2">Sciacca, 2026: il Comune ha presentato alla Regione un conto di {eurIt(SCIACCA.spesa, 2)}. La Regione ne ha pagati {eurIt(SCIACCA.regione, 2)}. <Fonte f={FUENTES.sciacca} label="Regione Siciliana" /></p>
        </div>
      </div>
    </section>
  );

  const mancaIt = (
    <section className="mt-6 glass p-5 border border-violet-400/25">
      <h2 className="text-lg font-semibold mb-2">🔎 Viareggio e Venezia: cosa manca</h2>
      <p className="text-sm text-muted"><strong className="text-fg">Viareggio.</strong> Per il 2027 la Fondazione prevede un bilancio da {eurIt(VIAREGGIO_2027)} (lo scrive <Fonte f={PRENSA.viareggio2027} />). Lo Stato, per il 2026, ne ha assegnati {eurIt(STATO.viareggio, 2)}. Per il Comune la stampa parla di {eurIt(VIAREGGIO_COMUNE)} nel 2026 e cita una delibera. <Fonte f={PRENSA.viareggio} />. La Regione Toscana, per legge, mette fino a {eurIt(VIAREGGIO_REGIONE.a2026)} per il 2026: per il 2025 era fino a un milione. <Fonte f={FUENTES.toscana} />, <Fonte f={FUENTES.toscana2025} /></p>
      <p className="text-sm text-muted mt-2"><strong className="text-fg">Venezia.</strong> Una cifra solo per il Carnevale non l&apos;abbiamo ancora trovata. Nel 2025 il Comune ha riconosciuto {eurIt(VELA_2025)} a Vela, la sua società, per tutti gli eventi della città insieme. Nell&apos;elenco dei contributi dello Stato Venezia non c&apos;è. <Fonte f={FUENTES.vela} /></p>
    </section>
  );

  const spagnaInBreve = (
    <section className="mt-10 glass p-5 border border-amber-400/25">
      <h2 className="text-lg font-semibold mb-2">🇪🇸 E in Spagna?</h2>
      <p className="text-sm text-muted">A Santa Cruz de Tenerife il Carnevale 2026 aveva {eurIt(SC.total)} nel bilancio di Fiestas, l&apos;ente del comune che lo organizza. Attento a non confrontarli con gli {fIt(STATO.totale / 1e6, 1)} milioni di qui: là è tutta la festa, qui solo l&apos;aiuto dello Stato.</p>
      <p className="text-sm text-muted mt-2">Solo per gli artisti ci sono {eurIt(SC_VOCI[0].eur)}. Per i gruppi, {eurIt(SC_VOCI[2].eur)}, compresa la prima rata del 2027.</p>
      <p className="text-xs text-muted mt-2">Fonte: <Fonte f={FUENTES.santaCruz} />.</p>
    </section>
  );

  const italiaInBreve = (
    <section className="mt-10 glass p-5 border border-rose-400/25">
      <h2 className="text-lg font-semibold mb-2">🇮🇹 ¿Y en Italia?</h2>
      <p className="text-sm text-muted">Allí el Estado también pone dinero, pero poco. Para 2026 asignó {eurEs(STATO.totale)} a {STATO.ammessi} carnavales. Viareggio, el más famoso, se llevó {eurEs(STATO.viareggio)}.</p>
      <p className="text-sm text-muted mt-2">El resto llega de otros sitios. En Acireale, en 2025, el ayuntamiento puso {eurEs(BILANCI_IT[0].comune)} y las entradas dejaron {eurEs(BILANCI_IT[0].biglietti)}.</p>
      <p className="text-xs text-muted mt-2">Fuentes: <Fonte f={FUENTES.micDecreto} />, <Fonte f={FUENTES.acireale} />.</p>
    </section>
  );

  // Quando è: la prima cosa che la gente cerca a gennaio.
  const quando = (
    <section className="mt-10 glass p-5 border border-cyan/25">
      <h2 className="text-lg font-semibold mb-2">📅 {t("¿Cuándo es el Carnaval 2027?", "Quando è il Carnevale 2027?")}</h2>
      <p className="text-sm text-muted">{t("El Martes de Carnaval cae el 9 de febrero. Pero cada ciudad va a su ritmo:", "Il martedì grasso è il 9 febbraio. Ma ogni città ha le sue date:")}</p>
      <ul className="mt-3 space-y-2 text-sm">
        {(it ? DATE_IT : DATE_ES).map((r) => (
          <li key={r.c}><strong>{r.c}.</strong> <span className="text-muted">{r.d}. <Fonte f={r.f} /></span></li>
        ))}
      </ul>
    </section>
  );

  const faq = it ? FAQ_IT : FAQ_ES;
  const secondario = "px-5 py-2.5 rounded-full font-medium border border-[var(--panel-border)] hover:border-cyan transition inline-block";

  return (
    <main className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 pb-24">
      <SiteNav />
      <div className="mt-6">
        <HeroBanner
          priority
          as="h1"
          src={it ? "/photos/italy.jpg" : "/photos/spain.jpg"}
          alt={t("El dinero del Carnaval en España", "I soldi del Carnevale in Italia")}
          kicker={t("🎭 Carnaval · Dinero público", "🎭 Carnevale · Soldi pubblici")}
          title={t("¿CUÁNTO CUESTA", "QUANTO COSTA")}
          highlight={t("EL CARNAVAL?", "IL CARNEVALE?")}
          stat={it ? `${fIt(STATO.totale / 1e6, 1)} mln €` : `${fEs(SC.total / 1e6)} M€`}
          statLabel={t("Santa Cruz de Tenerife, presupuesto de 2026", `dallo Stato a ${STATO.ammessi} carnevali (2026)`)}
          accent={colore}
          accent2={it ? "#fbbf24" : "#f43f5e"}
        />
      </div>

      <header className="pt-5">
        {/* In spagnolo niente riga con la data: il documento di Santa Cruz non ne riporta una certa. */}
        {it && <Aggiornato date="2026-11-26" source="Ministero della Cultura" sourceUrl={FUENTES.micDecreto.url} locale="it" />}
        <p className="text-sm md:text-base text-muted max-w-2xl mt-2">{t(
          `Sales a la calle disfrazado y la fiesta parece gratis. No lo es. En Santa Cruz de Tenerife, el Carnaval de 2026 tenía ${eurEs(SC.total)} en el presupuesto de Fiestas, la entidad del ayuntamiento que lo organiza. Son unos ${SC_VECINO} € por vecino. Aquí ves en qué se van.`,
          `Guardi passare i carri e tiri i coriandoli. Ma chi paga? Lo Stato mette ${eurIt(STATO.totale)}, divisi tra ${STATO.ammessi} carnevali. Il resto? Nei tre bilanci che abbiamo letto arriva da Comune, Regione, biglietti e sponsor. Ecco i conti, paese per paese.`,
        )}</p>
      </header>

      <div className="mt-5" data-claro="explainer">
        <SimpleExplainer title={t("En cristiano", "In parole semplici")} by={t("te lo explica Claro", "te lo spiega Claro")}>
          {it ? (
            <>
              <p>Pensa a una festa di paese. Qualcuno deve pagare il palco, le luci, la musica e chi fa la sicurezza.</p>
              <p>Lo Stato dà una mano piccola: al massimo {eurIt(STATO.massimo)} a carnevale. Nei bilanci che abbiamo letto, la parte grossa la mettono Comune, Regione e chi compra il biglietto.</p>
            </>
          ) : (
            <>
              <p>Piensa en una fiesta enorme. Alguien tiene que pagar el escenario, las luces, los cantantes y a los grupos.</p>
              <p>En Santa Cruz paga sobre todo el ayuntamiento, con dinero de todos. Una parte vuelve con patrocinios y puestos de venta.</p>
            </>
          )}
        </SimpleExplainer>
      </div>

      <div className="grid grid-cols-3 gap-2 mt-6">
        {kpi.map((k) => (
          <div key={k.l} className="glass p-3 text-center">
            <p className="tabular text-base sm:text-xl font-bold" style={{ color: colore }}>{k.v}</p>
            <p className="text-xs text-muted mt-1">{k.l}</p>
          </div>
        ))}
      </div>

      {it ? <>{statoIt}{truccoIt}{bilanciIt}{mancaIt}{quando}{spagnaInBreve}</> : <>{santaCruz}{lasPalmas}{altriEs}{quando}{italiaInBreve}</>}

      <ShareBar className="mt-8" lang={it ? "it" : "es"} text={t(
        `🎭 El Carnaval de Santa Cruz de Tenerife: ${eurEs(SC.total)} en 2026. Solo para artistas, ${eurEs(SC_VOCI[0].eur)}. 👀 Mira en qué se va el resto`,
        `🎭 Lo Stato divide ${eurIt(STATO.totale)} tra ${STATO.ammessi} carnevali. A Viareggio ne vanno ${eurIt(STATO.viareggio)}. 👀 Guarda quanto prende il tuo`,
      )} />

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
        <p className="text-xs text-muted mt-3">{t("Cifras comprobadas el 2/01/2027.", "Cifre controllate il 2/01/2027.")}</p>
      </section>

      <nav className="mt-10 flex flex-wrap gap-3">
        <Link href={it ? "/dove-vanno-i-soldi-pubblici/" : "/en-que-se-gasta-el-dinero-publico/"} className="px-5 py-2.5 rounded-full font-medium text-[#05070f] bg-gradient-to-r from-cyan to-violet hover:brightness-110 transition inline-block">
          {t("¿En qué se gasta el dinero público?", "Dove vanno i soldi pubblici")}
        </Link>
        <Link href={it ? "/it/viareggio/" : "/es/santa-cruz-de-tenerife/"} className={secondario}>
          {t("Las cuentas de Santa Cruz de Tenerife", "I conti del comune di Viareggio")}
        </Link>
        <Link href={it ? "/it/acireale/" : "/es/las-palmas-de-gran-canaria/"} className={secondario}>
          {t("Las cuentas de Las Palmas", "I conti del comune di Acireale")}
        </Link>
      </nav>

      <footer className="mt-16 pt-8 border-t border-[var(--panel-border)] text-sm text-muted">
        <p><span className="neon-text font-semibold">Cuentas Claras</span> · Made in Italy 🇮🇹</p>
      </footer>
    </main>
  );
}

export default function CarnavalClient({ locale }: { locale?: "es" | "it" }) {
  return (
    <LocaleProvider force={locale}>
      <Inner />
    </LocaleProvider>
  );
}
