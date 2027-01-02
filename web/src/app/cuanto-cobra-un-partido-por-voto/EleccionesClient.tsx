"use client";

import Link from "next/link";
import { LocaleProvider, useLocale } from "@/i18n/LocaleProvider";
import SiteNav from "@/components/SiteNav";
import HeroBanner from "@/components/HeroBanner";
import SimpleExplainer from "@/components/SimpleExplainer";
import ShareBar from "@/components/ShareBar";
import {
  FUENTES, GENERALES, MUNICIPALES_2023, EUROPEAS_2024, FONDO_2023, FONDO_2024, REF_2025, VOCI_REF_2025, SEZIONE,
  FONDO_IT, EUROPEE_2024_AUMENTO, REF_2026_EXTRA, LEGISLATURA_INIZIO, MILLON_VOTOS,
  FAQ_ES, FAQ_IT, fEs, fIt, eurEs, eurIt, mlnIt,
} from "./dati";

// I soldi pubblici intorno a un voto. Spagna: quanto lo Stato paga ai partiti (BOE).
// Italia: quanto costano i seggi (relazione tecnica alla Camera). Il costo TOTALE di
// un'elezione non ha fonte ufficiale: la pagina lo dice e non lo inventa. Fonti in ./dati.ts.
// Neutralità: nessun nome di partito.

function Fonte({ f, label }: { f: { url: string }; label: string }) {
  return <a href={f.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-fg">{label}</a>;
}

function Inner() {
  const { locale } = useLocale();
  const it = locale === "it";
  const t = (es: string, itx: string) => (it ? itx : es);
  const n = (x: number, dec = 0) => (it ? fIt(x, dec) : fEs(x, dec));
  const eur = (x: number, dec = 2) => (it ? eurIt(x, dec) : eurEs(x, dec));

  const kpi = it
    ? [
        { v: eur(SEZIONE.referendum, 0), l: "per ogni sezione (referendum 2025)" },
        { v: fIt(REF_2025.sezioni), l: "sezioni in tutta Italia" },
        { v: eurIt(REF_2025.cartolina), l: "a cartolina per chi vive all'estero (media)" },
      ]
    : [
        { v: eur(GENERALES.votoCongreso), l: "por voto al Congreso (2026)" },
        { v: eur(GENERALES.escano), l: "por escaño (2026)" },
        { v: eur(MUNICIPALES_2023.concejal), l: "por concejal (municipales 2023)" },
      ];

  // 🇪🇸 Le tre elezioni con cifre ufficiali, una scheda ciascuna.
  const elezioniEs = [
    {
      nome: t("Generales", "Politiche"),
      data: t("29 de noviembre de 2026", "29 novembre 2026"),
      fonte: FUENTES.ordenGenerales2026,
      fonteLabel: "Orden HAC/1062/2026",
      righe: [
        { k: t("Por escaño (Congreso o Senado)", "Per seggio (Congresso o Senato)"), v: eur(GENERALES.escano) },
        { k: t("Por voto al Congreso", "Per voto al Congresso"), v: eur(GENERALES.votoCongreso) },
        { k: t("Por voto a cada senador elegido", "Per voto a ogni senatore eletto"), v: eur(GENERALES.votoSenado) },
        { k: t("Envío de papeletas por correo", "Invio delle schede per posta"), v: `${eur(GENERALES.envio)} ${t("por elector", "a elettore")}` },
        { k: t("Tope de gasto en campaña", "Tetto di spesa in campagna"), v: `${eur(GENERALES.tope)} ${t("por habitante", "ad abitante")}` },
      ],
    },
    {
      nome: t("Municipales", "Comunali"),
      data: t("28 de mayo de 2023", "28 maggio 2023"),
      fonte: FUENTES.ordenMunicipales2023,
      fonteLabel: "Orden HFP/329/2023",
      righe: [
        { k: t("Por concejal elegido", "Per consigliere eletto"), v: eur(MUNICIPALES_2023.concejal) },
        { k: t("Por voto", "Per voto"), v: eur(MUNICIPALES_2023.voto) },
        { k: t("Envío de papeletas por correo", "Invio delle schede per posta"), v: `${eur(MUNICIPALES_2023.envio)} ${t("por elector", "a elettore")}` },
        { k: t("Tope de gasto en campaña", "Tetto di spesa in campagna"), v: `${eur(MUNICIPALES_2023.topeHab)} ${t("por habitante", "ad abitante")}` },
      ],
    },
    {
      nome: t("Europeas", "Europee"),
      data: t("9 de junio de 2024", "9 giugno 2024"),
      fonte: FUENTES.ordenEuropeas2024,
      fonteLabel: "Orden HAC/350/2024",
      righe: [
        { k: t("Por eurodiputado", "Per eurodeputato"), v: eur(EUROPEAS_2024.escano) },
        { k: t("Por voto", "Per voto"), v: eur(EUROPEAS_2024.voto) },
      ],
    },
  ];

  const maxVoce = Math.max(...VOCI_REF_2025.map((v) => v.tot));

  // ── Blocchi per paese: il paese della pagina va in alto, l'altro in fondo ──

  const spagnaDettaglio = (
    <section className="mt-10">
      <h2 className="text-lg md:text-xl font-semibold">🇪🇸 {t("Lo que paga el Estado, elección por elección", "Quanto paga lo Stato ai partiti, elezione per elezione")}</h2>
      <p className="text-xs text-cyan/70 mb-4">{t(
        "Lo fija el BOE antes de cada elección. Por voto solo cobran las listas que sacan al menos un escaño o un concejal.",
        "Lo fissa la Gazzetta ufficiale spagnola (BOE) prima di ogni elezione. Per i voti incassano solo le liste che prendono almeno un seggio o un consigliere.",
      )}</p>
      <div className="space-y-3">
        {elezioniEs.map((e) => (
          <div key={e.nome} className="glass p-4">
            <div className="flex items-baseline justify-between gap-2">
              <p className="font-semibold">{e.nome}</p>
              <p className="text-xs text-muted">{e.data}</p>
            </div>
            <ul className="mt-3 space-y-2">
              {e.righe.map((r) => (
                <li key={r.k} className="flex items-baseline justify-between gap-3">
                  <span className="text-sm text-muted">{r.k}</span>
                  <span className="tabular text-sm font-semibold text-amber-300 shrink-0 text-right">{r.v}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs text-muted mt-3">{t("Fuente: ", "Fonte: ")}<Fonte f={e.fonte} label={`BOE, ${e.fonteLabel}`} /></p>
          </div>
        ))}
      </div>
      <p className="text-xs text-muted mt-3">{t(
        `Las cifras de las generales son las mismas que en 2023. Solo sube el envío por correo: de ${eurEs(GENERALES.envio2023)} a ${eurEs(GENERALES.envio)} por elector. Ese dinero solo lo cobra quien saca lo necesario para formar grupo parlamentario propio, y no cuenta dentro del tope de gasto. En las municipales, el tope suma ${eurEs(MUNICIPALES_2023.topeProvincia)} por provincia si la lista va en al menos la mitad de sus municipios.`,
        `Le cifre delle politiche sono le stesse del 2023. Sale solo l'invio per posta: da ${eurIt(GENERALES.envio2023)} a ${eurIt(GENERALES.envio)} a elettore. Quei soldi li prende solo chi ottiene abbastanza eletti per un gruppo parlamentare proprio, e non contano nel tetto di spesa. Alle comunali il tetto sale di ${eurIt(MUNICIPALES_2023.topeProvincia)} per provincia se la lista si presenta in almeno metà dei comuni.`,
      )} <Fonte f={FUENTES.ordenGenerales2023} label={t("Orden de 2023", "Ordine del 2023")} />.</p>
    </section>
  );

  const italiaDettaglio = (
    <section className="mt-10">
      <h2 className="text-lg md:text-xl font-semibold">🇮🇹 {t(`¿En qué se van los ${mlnIt(REF_2025.totale)} millones del referéndum italiano?`, `Dove vanno gli ${mlnIt(REF_2025.totale)} milioni del referendum`)}</h2>
      <p className="text-xs text-cyan/70 mb-4">{t(
        "Referéndum del 8 y 9 de junio de 2025. Es la cuenta del Estado solo para pagar las mesas y avisar por correo a quien vive fuera.",
        "Referendum dell'8 e 9 giugno 2025. È il conto dello Stato solo per pagare i seggi e avvisare per posta chi vive all'estero.",
      )}</p>
      <ul className="space-y-3">
        {VOCI_REF_2025.map((v) => (
          <li key={v.it} className="glass p-3">
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-sm font-medium">{it ? v.it : v.es}</span>
              <span className="tabular text-sm font-semibold text-rose-300 shrink-0">{eur(v.tot, 0)}</span>
            </div>
            <span className="mt-1.5 block h-1.5 rounded-full bg-white/5 overflow-hidden">
              <span className="block h-full rounded-full bg-[#f43f5e]" style={{ width: `${Math.max(1, (v.tot / maxVoce) * 100)}%` }} />
            </span>
            <span className="text-xs text-muted">{n(v.n)} × {eur(v.cad, v.cad % 1 ? 2 : 0)}{v.cad % 1 ? t(" de media", " in media") : ""}</span>
          </li>
        ))}
      </ul>
      <div className="glass p-4 mt-3 flex items-baseline justify-between gap-3 border border-rose-400/25">
        <span className="font-semibold">{t("Total (solo mesas y avisos)", "Totale (solo seggi e cartoline)")}</span>
        <span className="tabular text-lg font-bold text-rose-300 shrink-0">{eur(REF_2025.totale, 0)}</span>
      </div>
      <p className="text-xs text-muted mt-3">{t(
        `Votar el mismo día que en algunos municipios ahorró ${eurEs(REF_2025.risparmio)}: en fechas distintas habrían sido ${eurEs(REF_2025.totaleDateDiverse)}. Repartido entre los más de ${fEs(REF_2025.elettori)} electores, sale a menos de 1,75 € por cabeza (cuenta nuestra).`,
        `Votare lo stesso giorno delle comunali ha fatto risparmiare ${eurIt(REF_2025.risparmio)}: in date diverse sarebbero stati ${eurIt(REF_2025.totaleDateDiverse)}. Diviso tra gli oltre ${fIt(REF_2025.elettori)} elettori, fa meno di 1,75 € a testa (calcolo nostro).`,
      )} {t("Fuente: ", "Fonte: ")}<Fonte f={FUENTES.cameraRef2025} label={t("Cámara de Diputados italiana, informe técnico del DL 27/2025 (pág. 157-160)", "Camera dei deputati, relazione tecnica al DL 27/2025 (pag. 157-160)")} />.</p>
    </section>
  );

  const spagnaInBreve = (
    <section className="mt-10 glass p-5 border border-amber-400/25">
      <h2 className="text-lg font-semibold mb-2">🇪🇸 E in Spagna?</h2>
      <p className="text-sm text-muted">
        Il trucco che quasi nessuno sa: in Spagna lo Stato paga ancora i partiti per ogni voto e per ogni seggio. In Italia no.
        Alle politiche spagnole del 29 novembre 2026 una lista prende {eurIt(GENERALES.votoCongreso)} a voto, se elegge almeno un deputato, e {eurIt(GENERALES.escano)} per ogni seggio.
      </p>
      <div className="mt-3 grid grid-cols-3 gap-2 text-center">
        {[
          { v: eurIt(GENERALES.votoCongreso), l: "a voto" },
          { v: eurIt(GENERALES.escano, 0), l: "a seggio" },
          { v: eurIt(MUNICIPALES_2023.concejal), l: "a consigliere (2023)" },
        ].map((k) => (
          <div key={k.l} className="rounded-xl bg-white/5 py-2 px-1">
            <p className="tabular font-semibold text-amber-300 text-sm">{k.v}</p>
            <p className="text-xs text-muted">{k.l}</p>
          </div>
        ))}
      </div>
      <p className="text-sm text-muted mt-3">
        E il 23 maggio 2027 la Spagna vota in tutti i comuni. Quanto incasseranno i partiti per quel voto non si sa ancora: il Governo lo pubblica dopo aver indetto le elezioni.
      </p>
      <p className="text-xs text-muted mt-2">Fonti: <Fonte f={FUENTES.ordenGenerales2026} label="BOE, Orden HAC/1062/2026" />, <Fonte f={FUENTES.ordenMunicipales2023} label="BOE, Orden HFP/329/2023" />, <Fonte f={FUENTES.ineMunicipales2027} label="INE" />.</p>
    </section>
  );

  const italiaInBreve = (
    <section className="mt-10 glass p-5 border border-rose-400/25">
      <h2 className="text-lg font-semibold mb-2">🇮🇹 ¿Y en Italia?</h2>
      <p className="text-sm text-muted">
        El truco que casi nadie sabe: en Italia el Estado ya no paga a los partidos por voto. Esos reembolsos electorales se abolieron con el decreto ley 149 de 2013. Allí se pueden contar las mesas: en el referéndum de junio de 2025 hicieron falta al menos {fEs(mlnIt(REF_2025.totale))} millones, solo para pagar a quien las atiende y avisar por correo a los italianos que viven fuera.
      </p>
      <div className="mt-3 grid grid-cols-3 gap-2 text-center">
        {[
          { v: eurEs(SEZIONE.referendum, 0), l: "por mesa" },
          { v: fEs(REF_2025.sezioni), l: "mesas" },
          { v: `${fEs(REF_2025.estero / 1e6, 1)} M`, l: "votantes fuera de Italia" },
        ].map((k) => (
          <div key={k.l} className="rounded-xl bg-white/5 py-2 px-1">
            <p className="tabular font-semibold text-rose-300 text-sm">{k.v}</p>
            <p className="text-xs text-muted">{k.l}</p>
          </div>
        ))}
      </div>
      <p className="text-sm text-muted mt-3">
        Italia también vuelve a las urnas: las generales tocan, como muy tarde, a finales de 2027. Todavía no hay fecha oficial.
      </p>
      <p className="text-xs text-muted mt-2">Fuentes: <Fonte f={FUENTES.dl149} label="Normattiva, DL 149/2013" />, <Fonte f={FUENTES.cameraRef2025} label="Cámara de Diputados italiana (2025)" />, <Fonte f={FUENTES.senatoArt61} label="Constitución italiana, art. 61" />.</p>
    </section>
  );

  const faq = it ? FAQ_IT : FAQ_ES;

  return (
    <main className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 pb-24">
      <SiteNav />
      <div className="mt-6">
        <HeroBanner
          priority
          as="h1"
          src={it ? "/photos/italy.jpg" : "/photos/spain.jpg"}
          alt={t("Elecciones en España", "Elezioni in Italia")}
          kicker={t("🗳️ Elecciones · BOE", "🗳️ Elezioni · Camera")}
          title={t("¿CUÁNTO COBRA UN PARTIDO", "QUANTO COSTA")}
          highlight={t("POR CADA VOTO?", "VOTARE?")}
          stat={it ? `${mlnIt(REF_2025.totale)} mln €` : eurEs(GENERALES.votoCongreso)}
          statLabel={t("por voto al Congreso (2026)", "almeno, solo seggi e cartoline (2025)")}
          accent={it ? "#f43f5e" : "#fbbf24"}
          accent2={it ? "#fbbf24" : "#f43f5e"}
        />
      </div>

      {/* La risposta, subito */}
      <header className="pt-5">
        <p className="text-sm md:text-base text-muted max-w-2xl">
          {t(
            `Votas el domingo. El lunes tu voto ya tiene precio: ${eurEs(GENERALES.votoCongreso)} para el partido que elegiste, si saca al menos un diputado. Y cada escaño le suma ${eurEs(GENERALES.escano)}. Lo paga el Estado, con dinero de todos. Aquí tienes las cifras del BOE.`,
            `Vai al seggio, voti, torni a casa. Dietro quella matita ci sono ${fIt(REF_2025.sezioni)} sezioni da pagare. Per il referendum del 2025 lo Stato ha messo in conto almeno ${mlnIt(REF_2025.totale)} milioni, solo per i seggi e le cartoline. Ecco i conti della Camera.`,
          )}
        </p>
      </header>

      <div className="mt-5" data-claro="explainer">
        <SimpleExplainer title={t("En cristiano", "In parole semplici")} by={t("te lo explica Claro", "te lo spiega Claro")}>
          {it ? (
            <>
              <p>Ogni seggio dove voti costa allo Stato circa mille euro solo per chi lo fa funzionare: il presidente, il segretario e gli scrutatori.</p>
              <p>Moltiplica per {fIt(REF_2025.sezioni)} sezioni. Aggiungi le cartoline per avvisare {fIt(REF_2025.estero / 1e6, 1)} milioni di italiani che vivono all&apos;estero. Ecco gli {mlnIt(REF_2025.totale)} milioni.</p>
              <p>E non è tutto. Mancano la polizia ai seggi, le schede da stampare, i comuni che allestiscono le scuole. Per questo diciamo «almeno».</p>
            </>
          ) : (
            <>
              <p>Votas, y tu voto vale 81 céntimos para el partido… si saca escaño. Si tu lista no saca ningún diputado, no cobra nada por tu voto.</p>
              <p>Además, el Estado le paga {eurEs(GENERALES.escano)} por cada escaño. Es una ayuda para la campaña: carteles, mítines, anuncios.</p>
              <p>Ejemplo: una lista con un millón de votos al Congreso cobra {eurEs(MILLON_VOTOS, 0)} solo por los votos. Cuenta nuestra, con la cifra del BOE.</p>
            </>
          )}
        </SimpleExplainer>
      </div>

      {/* I tre numeri */}
      <div className="grid grid-cols-3 gap-2 mt-6">
        {kpi.map((k) => (
          <div key={k.l} className="glass p-3 text-center">
            <p className="tabular text-base sm:text-xl font-bold" style={{ color: it ? "#f43f5e" : "#fbbf24" }}>{k.v}</p>
            <p className="text-xs text-muted mt-1">{k.l}</p>
          </div>
        ))}
      </div>

      {/* Il paese della pagina */}
      {it ? italiaDettaglio : spagnaDettaglio}

      {/* Il costo totale: la risposta onesta */}
      <section className="mt-10 glass p-5 border border-cyan/25">
        <h2 className="text-lg font-semibold mb-2">🧾 {t("¿Cuánto cuestan unas elecciones en total?", "E il costo totale?")}</h2>
        <p className="text-sm text-muted">{t(
          "No hay una cifra oficial publicada del coste total. Nadie la publica con su desglose. Lo que sí es oficial:",
          "Un numero ufficiale del costo totale non esiste. Nessuno lo pubblica con il dettaglio. Quello che è ufficiale:",
        )}</p>
        {it ? (
          <ul className="mt-3 space-y-2 text-sm text-muted list-disc pl-5">
            <li>Referendum di giugno 2025: almeno <span className="tabular font-semibold text-fg">{eurIt(REF_2025.totale, 0)}</span>, solo seggi e cartoline. <Fonte f={FUENTES.cameraRef2025} label="Camera" /></li>
            <li>Ogni anno, dal 2024 al 2027, lo Stato tiene da parte <span className="tabular font-semibold text-fg">{mlnIt(FONDO_IT)} milioni</span> per le elezioni. È il salvadanaio, non il costo di un voto. <Fonte f={FUENTES.cameraRef2025} label="Camera (2025-2027)" />, <Fonte f={FUENTES.cameraEuropee2024} label="Camera (2024)" /></li>
            <li>Europee 2024: <span className="tabular font-semibold text-fg">{eurIt(EUROPEE_2024_AUMENTO)}</span>. È solo l&apos;aumento del 15% dei compensi ai seggi, non tutto il conto. <Fonte f={FUENTES.cameraEuropee2024} label="Camera" /></li>
            <li>Referendum di marzo 2026: <span className="tabular font-semibold text-fg">{eurIt(REF_2026_EXTRA, 0)}</span> di costi in più previsti dal decreto 196/2025. Solo quelli aggiuntivi. <Fonte f={FUENTES.cameraRef2026} label="Camera, dossier" /></li>
          </ul>
        ) : (
          <ul className="mt-3 space-y-2 text-sm text-muted list-disc pl-5">
            <li>Junio de 2023: el Gobierno sacó <span className="tabular font-semibold text-fg">{eurEs(FONDO_2023)}</span> del Fondo de Contingencia para pagar las generales del 23 de julio. Es solo la parte que salió de ese fondo. <Fonte f={FUENTES.hacienda2023} label="Hacienda" /></li>
            <li>Julio de 2024: otros <span className="tabular font-semibold text-fg">{eurEs(FONDO_2024)}</span> del mismo fondo para pagar a los partidos las subvenciones electorales. Mezcla anticipos de las municipales y generales de 2023 y de las europeas de 2024. <Fonte f={FUENTES.hacienda2024} label="Hacienda" /></li>
            <li>Y lo que cobra cada partido por votos y escaños, que tienes arriba.</li>
          </ul>
        )}
      </section>

      {/* L'aggancio del 2027 */}
      <section className="mt-6 glass p-5 border border-violet-400/25">
        {it ? (
          <>
            <h2 className="text-lg font-semibold mb-2">🗓️ Nel 2027 si torna a votare</h2>
            <p className="text-sm text-muted">
              Le Camere di oggi si sono riunite la prima volta il {LEGISLATURA_INIZIO}. Durano cinque anni, poi si vota entro 70 giorni.
              Quindi si vota al più tardi entro la fine del 2027. Oggi non c&apos;è nessuna data ufficiale.
            </p>
            <p className="text-xs text-muted mt-2">Fonti: <Fonte f={FUENTES.cameraSeduta1} label="Camera, prima seduta della XIX legislatura" />, <Fonte f={FUENTES.senatoArt61} label="Costituzione, art. 61" />.</p>
          </>
        ) : (
          <>
            <h2 className="text-lg font-semibold mb-2">🗓️ 23 de mayo de 2027: municipales</h2>
            <p className="text-sm text-muted">
              Ese domingo se vota en todos los ayuntamientos de España. Para 2027 todavía no hay cifra oficial de lo que cobrará cada partido: la orden sale en el BOE después de la convocatoria.
              En 2023 fueron {eurEs(MUNICIPALES_2023.concejal)} por concejal y {eurEs(MUNICIPALES_2023.voto)} por voto.
            </p>
            <p className="text-sm text-muted mt-2">
              Y una regla nueva desde octubre de 2026: para cobrar, cada partido firma que no tiene condenados por rebelión, terrorismo o delitos graves contra las instituciones. Ni en sus listas ni en su dirección.
            </p>
            <p className="text-xs text-muted mt-2">Fuentes: <Fonte f={FUENTES.ineMunicipales2027} label="INE" />, <Fonte f={FUENTES.rd809} label="BOE, Real Decreto 809/2026" />.</p>
          </>
        )}
      </section>

      {/* L'altro paese */}
      {it ? spagnaInBreve : italiaInBreve}

      <ShareBar className="mt-8" lang={it ? "it" : "es"} text={t(
        `🗳️ Cada voto al Congreso vale ${eurEs(GENERALES.votoCongreso)} para el partido, si saca escaño. Y cada escaño, ${eurEs(GENERALES.escano)}. Lo paga el Estado. 👀 Cifras del BOE`,
        `🗳️ Il referendum del 2025 è costato almeno ${mlnIt(REF_2025.totale)} milioni solo per seggi e cartoline. Una sezione costa ${fIt(SEZIONE.referendum)} €. 👀 I conti della Camera`,
      )} />

      {/* FAQ dalle ricerche vere */}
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
        <p className="text-xs text-muted mt-3">{t(
          `Cifras oficiales comprobadas el 15/12/2026. En el referéndum italiano de 2025, menos de ${eurEs(1.75)} por elector solo en mesas y avisos: no es el coste total.`,
          `Cifre ufficiali controllate il 15/12/2026. Nel referendum 2025, meno di ${eurIt(1.75)} a elettore solo per seggi e cartoline: non il costo totale.`,
        )}</p>
      </section>

      <nav className="mt-10 flex flex-wrap gap-3">
        <Link href={it ? "/stipendi-politici/" : "/sueldos-politicos/"} className="px-5 py-2.5 rounded-full font-medium text-[#05070f] bg-gradient-to-r from-cyan to-violet hover:brightness-110 transition inline-block">
          {t("Sueldos de los políticos", "Stipendi dei politici")}
        </Link>
        <Link href={it ? "/quanto-prende-uno-scrutatore/" : "/cuanto-cobra-una-mesa-electoral/"} className="px-5 py-2.5 rounded-full font-medium border border-[var(--panel-border)] hover:border-cyan transition inline-block">
          {t("¿Te toca mesa? Cuánto cobras", "Quanto prende uno scrutatore")}
        </Link>
        <Link href={it ? "/quanto-guadagna-un-deputato/" : "/cuanto-gana-un-diputado/"} className="px-5 py-2.5 rounded-full font-medium border border-[var(--panel-border)] hover:border-cyan transition inline-block">
          {t("¿Cuánto gana un diputado?", "Quanto guadagna un deputato?")}
        </Link>
        <Link href={it ? "/due-per-mille-partiti/" : "/subvenciones-partidos-politicos/"} className="px-5 py-2.5 rounded-full font-medium border border-[var(--panel-border)] hover:border-cyan transition inline-block">
          {t("¿Cuánto reciben los partidos al año?", "Il 2 per mille ai partiti")}
        </Link>
      </nav>

      <footer className="mt-16 pt-8 border-t border-[var(--panel-border)] text-sm text-muted">
        <p><span className="neon-text font-semibold">Cuentas Claras</span> · Made in Italy 🇮🇹</p>
      </footer>
    </main>
  );
}

export default function EleccionesClient({ locale }: { locale?: "es" | "it" }) {
  return (
    <LocaleProvider force={locale}>
      <Inner />
    </LocaleProvider>
  );
}
