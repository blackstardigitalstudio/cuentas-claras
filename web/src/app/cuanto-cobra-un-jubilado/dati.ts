// Quanto prende un pensionato — SOLO cifre ufficiali, con la fonte. Lette sulla fonte il 15/12/2026.
//
// 🇪🇸 Seguridad Social, nómina de noviembre 2026 (pensiones contributivas en vigor a 1/11/2026).
//    - Nota de prensa del 27/11/2026 (FUENTES.ssNota, copia in La Moncloa FUENTES.ssMoncloa):
//      «la pensión media de jubilación, que perciben cerca de 6,7 millones de personas
//      [...] se sitúa en 1.580,6 euros mensuales»; media del sistema 1.379,1 €; Régimen
//      General 1.738,9 €; Autónomos 1.064,8 €; Carbón 3.016,1 €; viudedad 978,3 €; nuevas
//      altas de jubilación (octubre) 1.680,5 €.
//    - Hoja Excel adjunta «Pensiones 11_2026.xlsx» (FUENTES.ssExcel), fogli «Distrib - regím.»,
//      «Clase, género y edad», «Pensiones - mínimos», «Pensionistas»: numero e importo medio
//      per classe e regime, uomini/donne, pensioni con complemento a mínimos, pensionisti.
//    - Requisiti (età, 15 anni minimi): Seguridad Social, «Jubilación ordinaria» (FUENTES.ssRequisitos).
// 🇮🇹 INPS, Osservatorio statistico «Pensioni vigenti e liquidate», pensioni erogate dall'INPS
//    vigenti all'1/1/2026, pubblicato il 25/03/2026 (FUENTES.inpsNews, PDF FUENTES.inpsPdf).
//    - Tavola 13: numero e importo medio mensile per categoria (vecchiaia, invalidità
//      previdenziale, superstiti, prestazioni assistenziali), per sesso, sotto i 750 €.
//    - Tavola 3: anticipate e vecchiaia in senso stretto, SOLO numero e importo annuo.
//      L'importo medio al mese di queste due è CALCOLO NOSTRO: importo annuo / 13 / numero
//      (la nota 2 del PDF dice che l'annuo è il mese di gennaio × 13).
//    - Tavola 4: pensioni e assegni sociali, 914.621.
//    - Casellario centrale (dati 2025, pubblicato 15/10/2026, FUENTES.inpsCasellario):
//      16.405.073 pensionati, 23.181.898 pensioni (di tutti gli enti, non solo INPS).
//    - Assegno sociale 2026: scheda INPS (aggiornata 20/10/2026, FUENTES.inpsAssegno).
//    - Trattamento minimo 2026: notizia INPS del 22/12/2025, circolare 153/2025 (FUENTES.inpsMinimo).
//    - Requisiti vecchiaia: scheda INPS (aggiornata 12/06/2026, FUENTES.inpsVecchiaia).
//
// Mai numeri scritti a mano nei testi: tutto parte dalle costanti qui sotto.
// Assegno sociale, minimo ed età 2027: INPS, circolare n. 134 del 30/12/2026 e allegato 2, tabella B
// (FUENTES.inps2027), letti il 2/01/2027. Le medie delle pensioni restano quelle del 1/01/2026.
// 2027: qui solo la percentuale già ufficiale (ES_GEN, IT_PEREQ, importate da
// ../subida-pensiones-2027/dati: Consejo de Ministros 15/12/2026 e Gazzetta Ufficiale n. 274
// del 24/11/2026). Gli importi minimi spagnoli stanno su /subida-pensiones-2027/.

import type { Fonte } from "@/lib/jsonld";
import { ES_GEN, IT_PEREQ } from "../subida-pensiones-2027/dati";

export const FUENTES = {
  ssNota: { name: "Seguridad Social · Nota de prensa nómina de pensiones de noviembre 2026 (27/11/2026)", url: "https://www.inclusion.gob.es/documents/20121/0/20261127+NP+PENSIONES+noviembre+26.pdf/767d07bd-e968-4c40-60e4-df2e39f18def?t=1795763363230" },
  ssMoncloa: { name: "La Moncloa · La Seguridad Social abona la paga extraordinaria a 9,6 millones de pensionistas (27/11/2026)", url: "https://www.lamoncloa.gob.es/serviciosdeprensa/notasprensa/inclusion/paginas/2026/271126-paga-extraordinaria-pensiones.aspx" },
  ssExcel: { name: "Seguridad Social · Pensiones contributivas en vigor, noviembre 2026 (Excel)", url: "https://www.inclusion.gob.es/documents/20121/0/Pensiones+11_2026.xlsx/979e45b0-c122-f734-38a3-e7008585cb44?t=1795763382721" },
  ssRequisitos: { name: "Seguridad Social · Jubilación ordinaria: requisitos", url: "https://www.seg-social.es/wps/portal/wss/internet/Trabajadores/PrestacionesPensionesTrabajadores/10963/28393/28396/28472" },
  inpsNews: { name: "INPS · Osservatorio sulle pensioni erogate, vigenti al 1° gennaio 2026 (25/03/2026)", url: "https://www.inps.it/it/it/inps-comunica/notizie/dettaglio-news-page.news.2026.03.online-l-osservatorio-sulle-pensioni-erogate-dall-istituto.html" },
  inpsPdf: { name: "INPS · Osservatorio statistico Pensioni vigenti e liquidate (PDF)", url: "https://servizi2.inps.it/servizi/osservatoristatistici/api/getAllegato/?idAllegato=1037" },
  inpsCasellario: { name: "INPS · Osservatorio su prestazioni pensionistiche e beneficiari, dati 2025 (15/10/2026)", url: "https://www.inps.it/it/it/inps-comunica/notizie/dettaglio-news-page.news.2026.10.osservatorio-su-prestazioni-pensionistiche-e-beneficiari-i-dati-2025.html" },
  inpsAssegno: { name: "INPS · Assegno sociale", url: "https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.assegno-sociale-50184.assegno-sociale.html" },
  inpsMinimo: { name: "INPS · Pensioni 2026: i nuovi importi (22/12/2025)", url: "https://www.inps.it/it/it/inps-comunica/notizie/dettaglio-news-page.news.2025.12.pensioni-2026-i-nuovi-importi-e-le-date-di-pagamento.html" },
  inps2027: { name: "INPS · Circolare n. 134 del 30/12/2026 e allegato 2, rinnovo delle pensioni per il 2027", url: "https://www.inps.it/content/dam/inps-site/it/scorporati/circolari-e-messaggi/2026/12/Circolare_16459/Allegati/18147_Circolare-numero-134-del-30-12-2026.pdf" },
  inpsVecchiaia: { name: "INPS · Pensione di vecchiaia: requisiti", url: "https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.pensione-di-vecchiaia.html" },
} satisfies Record<string, Fonte>;

// Date dei dati (ISO), per <Aggiornato> e per il testo.
export const DATA_ES = "2026-11-27"; // nota della Seguridad Social sulla nómina di novembre 2026
export const DATA_IT = "2026-01-01"; // pensioni INPS vigenti al 1° gennaio 2026
// Data in cui la pagina è nata / è stata cambiata (JSON-LD).
export const PUBBLICATA = "2026-12-15";

// ── 🇪🇸 Spagna, pensioni contributive in vigore a novembre 2026 ─────────
export type Riga = { k: string; es: string; it: string; n: number; media: number };

export const ES_TIPI: Riga[] = [
  { k: "jub", es: "Jubilación", it: "Vecchiaia (jubilación)", n: 6787474, media: 1580.58 },
  { k: "ip", es: "Incapacidad permanente", it: "Invalidità permanente", n: 1062266, media: 1255.78 },
  { k: "viu", es: "Viudedad", it: "Reversibilità (viudedad)", n: 2339759, media: 978.3 },
  { k: "orf", es: "Orfandad", it: "Orfani (orfandad)", n: 331512, media: 554.7 },
  { k: "ff", es: "En favor de familiares", it: "A favore di familiari", n: 47096, media: 826.94 },
];
export const ES_TOT = { n: 10568107, media: 1379.05 };
export const ES_PENSIONISTI = 9555064; // persone (alcune hanno più di una pensione)
export const ES_JUB = ES_TIPI[0];
export const ES_JUB_UOMINI = 1802.8;
export const ES_JUB_DONNE = 1276.37;
export const ES_VIU = ES_TIPI[2];
export const ES_NUOVE_JUB = 1680.51; // nuove pensioni di jubilación, ottobre 2026

// Jubilación per regime (numero, importo medio al mese).
export const ES_REGIMI: Riga[] = [
  { k: "rg", es: "Régimen General (asalariados)", it: "Regime generale (dipendenti)", n: 5101097, media: 1738.87 },
  { k: "aut", es: "Autónomos", it: "Autonomi", n: 1370594, media: 1064.82 },
  { k: "mar", es: "Trabajadores del mar", it: "Lavoratori del mare", n: 62626, media: 1745.98 },
  { k: "carb", es: "Minería del carbón", it: "Miniere di carbone", n: 32656, media: 3016.13 },
  { k: "at", es: "Accidentes de trabajo", it: "Infortuni sul lavoro", n: 52778, media: 1633.99 },
  { k: "ep", es: "Enfermedades profesionales", it: "Malattie professionali", n: 9632, media: 2007.23 },
  { k: "sovi", es: "SOVI (seguro antiguo)", it: "SOVI (vecchia assicurazione)", n: 158091, media: 538.63 },
];
export const ES_RG = ES_REGIMI[0];
export const ES_AUT = ES_REGIMI[1];

// Pensioni con «complemento a mínimos» (lo Stato le porta fino alla minima).
export const ES_MINIMOS = 2117633;

// Requisiti (Seguridad Social, jubilación ordinaria).
export const ES_ANNI_MIN = 15;

// ── 🇮🇹 Italia, pensioni INPS vigenti al 1° gennaio 2026 ────────────────
export const IT_CAT: Riga[] = [
  { k: "vec", es: "Vejez y anticipadas", it: "Vecchiaia e anticipate", n: 11902815, media: 1717.5 },
  { k: "inv", es: "Invalidez (con cotizaciones)", it: "Invalidità previdenziale", n: 820709, media: 1144.4 },
  { k: "sup", es: "Supervivientes (viudedad)", it: "Superstiti (reversibilità)", n: 4116714, media: 878.1 },
  { k: "ass", es: "Asistenciales (sin cotizaciones)", it: "Assistenziali (senza contributi)", n: 4417761, media: 519.0 },
];
export const IT_TOT = { n: 21257999, media: 1283.8 };
export const IT_VEC = IT_CAT[0];
export const IT_SUP = IT_CAT[2];
export const IT_ASS = IT_CAT[3];
export const IT_VEC_UOMINI = 2027.9;
export const IT_VEC_DONNE = 1341.5;
export const IT_UOMINI = 1611.3; // tutte le pensioni
export const IT_DONNE = 1024.4;
export const IT_SOTTO750 = 9704016;
export const IT_SOTTO750_REDDITO = 4091750; // di cui legate a bassi redditi (minimo, maggiorazioni, sociali, invalidi civili)
export const IT_SOCIALI = 914621; // pensioni e assegni sociali

// Tavola 3: anticipate e vecchiaia «pura», numero e importo annuo (milioni €).
const IT_ANT_N = 6969838;
const IT_ANT_ANNUO_MLN = 198572.5;
const IT_VECPURA_N = 4932977;
const IT_VECPURA_ANNUO_MLN = 67188.7;
const MENS_IT = 13;

// Casellario (tutti gli enti, fine 2025).
export const IT_PENSIONATI = 16405073;
export const IT_PRESTAZIONI = 23181898;

// Assegno sociale e minimo 2027 (INPS, circolare 134/2026, allegato 2, tabella B).
export const ASSEGNO_SOCIALE = 563.72; // € al mese, 13 mensilità, senza IRPEF
export const ASSEGNO_SOGLIA = 7328.36; // reddito annuo sotto cui spetta (non sposato)
export const ASSEGNO_SOGLIA_CONIUGI = 14656.72;
export const MINIMO_IT = 631.43; // trattamento minimo 2027, provvisorio (INPS, circolare 134/2026)
export const IT_ETA = "67 anni e un mese";
export const IT_ANNI_MIN = 20;

// ── Calcoli nostri ──────────────────────────────────────────────────
const r1 = (n: number) => Math.round(n * 10) / 10;
export const IT_ANT_MEDIA = r1((IT_ANT_ANNUO_MLN * 1e6) / MENS_IT / IT_ANT_N); // ≈ 2.191,6
export const IT_VECPURA_MEDIA = r1((IT_VECPURA_ANNUO_MLN * 1e6) / MENS_IT / IT_VECPURA_N); // ≈ 1.047,7
export const ES_MINIMOS_PCT = Math.round((ES_MINIMOS / ES_TOT.n) * 100); // 20
export const IT_SOTTO750_PCT = 45.7; // % scritta dall'INPS in Tavola 13 (non ricalcolata: l'INPS arrotonda così)
export const ES_GAP_JUB = Math.round((1 - ES_JUB_DONNE / ES_JUB_UOMINI) * 100); // le donne prendono il 29% in meno
export const IT_GAP_VEC = Math.round((1 - IT_VEC_DONNE / IT_VEC_UOMINI) * 100); // 34
export const ES_JUB_PCT = Math.round((ES_JUB.n / ES_TOT.n) * 100); // 64

// Formati. "de-DE" per lo spagnolo: mette il punto anche sui numeri a 4 cifre (1.580).
export const numEs = (n: number, dec = 0) => n.toLocaleString("de-DE", { minimumFractionDigits: dec, maximumFractionDigits: dec });
// Anche per l'italiano "de-DE": stessi separatori, ma "it-IT" non mette il punto sui numeri a 4 cifre (1283,8).
export const numIt = (n: number, dec = 0) => n.toLocaleString("de-DE", { minimumFractionDigits: dec, maximumFractionDigits: dec });
// Euro con un decimale, come li pubblicano Seguridad Social e INPS (1.580,6 €).
export const eur1 = (n: number, it = false) => `${(it ? numIt : numEs)(n, 1)} €`;
// Euro con i centesimi (546,24 €).
export const eur2 = (n: number, it = false) => `${(it ? numIt : numEs)(n, 2)} €`;
export const num = (n: number, it = false) => (it ? numIt : numEs)(n);
// Milioni con una cifra decimale: 6,8 millones / 6,8 milioni.
export const mln = (n: number, it = false) => `${(it ? numIt : numEs)(n / 1e6, 1)} ${it ? "milioni" : "millones"}`;

// ── Title e description (il layout aggiunge « · Cuentas Claras») ────
export const TITLE_ES = `¿Cuánto cobra un jubilado en España? ${numEs(Math.floor(ES_JUB.media))} €, tipo a tipo`;
// La cifra è la media per PENSIONE (Tavola 13 INPS), non per pensionato: molti ne prendono più di una.
export const TITLE_IT = `Quanto prende un pensionato? Pensione media INPS ${numIt(Math.round(IT_TOT.media))} €`;
export const DESC_ES = `Un jubilado cobra de media ${eur1(ES_JUB.media)} al mes en noviembre de 2026, dato Seguridad Social. Pero un autónomo, ${eur1(ES_AUT.media)}, y una viuda, ${eur1(ES_VIU.media)}. Pensión a pensión, con la fuente.`;
export const DESC_IT = `Una pensione INPS vale in media ${eur1(IT_TOT.media, true)} al mese, dato INPS al 1° gennaio 2026. Ma quasi una su due sta sotto i 750 €. Vecchiaia, reversibilità, assegno sociale: tipo per tipo.`;

export const KEYWORDS_ES = [
  "cuánto cobra un jubilado en España",
  "pensión media de jubilación",
  "pensión media España 2026",
  "cuánto cobra un jubilado",
  "pensión media de viudedad",
  "pensión media autónomos",
  "cuántos pensionistas hay en España",
];
export const KEYWORDS_IT = [
  "quanto prende un pensionato",
  "pensione media Italia",
  "quanto prende un pensionato sociale",
  "pensione media INPS",
  "assegno sociale 2027",
  "pensione di reversibilità media",
  "pensione media di vecchiaia",
];

// ── Risposta diretta (in alto: è quella che citano Google e le IA) ──
export const RISPOSTA_ES = `Un jubilado cobra de media ${eur1(ES_JUB.media)} brutos al mes en noviembre de 2026, dato de la Seguridad Social, en 14 pagas. Si contamos todas las pensiones (también viudedad, incapacidad y orfandad), la media baja a ${eur1(ES_TOT.media)}. Y depende mucho de dónde cotizaste: ${eur1(ES_RG.media)} si eras asalariado, ${eur1(ES_AUT.media)} si eras autónomo.`;
export const RISPOSTA_IT = `Una pensione pagata dall'INPS vale in media ${eur1(IT_TOT.media, true)} lordi al mese, dato INPS al 1° gennaio 2026. Chi è in pensione di vecchiaia o anticipata prende in media ${eur1(IT_VEC.media, true)}. Chi ha solo l'assegno sociale prende ${eur2(ASSEGNO_SOCIALE, true)} al mese nel 2027. E quasi una pensione su due sta sotto i 750 €.`;

// ── FAQ (stesso testo nel JSON-LD e sulla pagina) ───────────────────
export type Faq = { q: string; a: string };

export const FAQ_ES: Faq[] = [
  {
    q: "¿Cuánto cobra un jubilado en España?",
    a: `${eur1(ES_JUB.media)} brutos al mes de media en noviembre de 2026, dato de la Seguridad Social. Hay ${mln(ES_JUB.n)} de pensiones de jubilación. Los hombres cobran ${eur1(ES_JUB_UOMINI)} y las mujeres ${eur1(ES_JUB_DONNE)}.`,
  },
  {
    q: "¿Cuál es la pensión media en España?",
    a: `Contando todas las pensiones contributivas, ${eur1(ES_TOT.media)} al mes en noviembre de 2026. Solo las de jubilación, ${eur1(ES_JUB.media)}. La media general es más baja porque incluye viudedad (${eur1(ES_VIU.media)}) y orfandad (${eur1(ES_TIPI[3].media)}). Dato de la Seguridad Social.`,
  },
  {
    q: "¿Cuánto cobra un autónomo jubilado?",
    a: `${eur1(ES_AUT.media)} al mes de media, frente a ${eur1(ES_RG.media)} de quien cotizó como asalariado en el Régimen General. Datos de la Seguridad Social, noviembre de 2026.`,
  },
  {
    q: "¿Cuánto cobra de media una pensión de viudedad?",
    a: `${eur1(ES_VIU.media)} al mes en noviembre de 2026, según la Seguridad Social. Hay ${num(ES_VIU.n)} pensiones de viudedad y nueve de cada diez las cobran mujeres.`,
  },
  {
    q: "¿Cuántos pensionistas hay en España?",
    a: `${num(ES_PENSIONISTI)} personas cobran ${num(ES_TOT.n)} pensiones contributivas (hay quien cobra dos, por ejemplo jubilación y viudedad). Datos de la Seguridad Social a noviembre de 2026.`,
  },
  {
    q: "¿Cuánto subirán las pensiones en 2027?",
    a: `Un ${numEs(ES_GEN, 1)}% desde el 1 de enero de 2027: está en el BOE del 16/12/2026 (Real Decreto-ley 46/2026) y el Congreso lo convalidó el 22/12/2026. Las mínimas suben más: lo tienes en nuestra página sobre la subida de las pensiones de 2027.`,
  },
];

export const FAQ_IT: Faq[] = [
  {
    q: "Quanto prende un pensionato in Italia?",
    a: `In media ${eur1(IT_TOT.media, true)} lordi al mese per ogni pensione pagata dall'INPS, dato al 1° gennaio 2026. Gli uomini ${eur1(IT_UOMINI, true)}, le donne ${eur1(IT_DONNE, true)}. Ma molti pensionati prendono più di una pensione: ${mln(IT_PRESTAZIONI, true)} di pensioni per ${mln(IT_PENSIONATI, true)} di persone a fine 2025.`,
  },
  {
    q: "Qual è la pensione media di vecchiaia in Italia?",
    a: `${eur1(IT_VEC.media, true)} lordi al mese, contando insieme vecchiaia e anticipate (dato INPS al 1° gennaio 2026). Uomini ${eur1(IT_VEC_UOMINI, true)}, donne ${eur1(IT_VEC_DONNE, true)}.`,
  },
  {
    q: "Quanto prende un pensionato sociale?",
    a: `L'assegno sociale nel 2027 vale ${eur2(ASSEGNO_SOCIALE, true)} al mese per 13 mensilità, senza tasse. Spetta per intero a chi non ha redditi; se non sei sposato, il tuo reddito deve stare sotto ${eur2(ASSEGNO_SOGLIA, true)} l'anno. Fonte: INPS, circolare n. 134 del 30/12/2026.`,
  },
  {
    q: "Quanto prende in media una pensione di reversibilità?",
    a: `${eur1(IT_SUP.media, true)} lordi al mese le pensioni ai superstiti, dato INPS al 1° gennaio 2026. Sono ${num(IT_SUP.n, true)}: quasi nove su dieci vanno a donne.`,
  },
  {
    q: "Quante pensioni sono sotto i 750 euro?",
    a: `${num(IT_SOTTO750, true)}: il ${numIt(IT_SOTTO750_PCT, 1)}% delle pensioni INPS al 1° gennaio 2026. Non vuol dire che tutti quei pensionati vivano con 750 €: molti hanno anche un'altra pensione.`,
  },
  {
    q: "Quanto aumentano le pensioni nel 2027?",
    a: `Del ${numIt(IT_PEREQ, 1)}% provvisorio dal 1° gennaio 2027 (decreto in Gazzetta Ufficiale del 24/11/2026). Il minimo diventa ${eur2(MINIMO_IT, true)} al mese, l'assegno sociale ${eur2(ASSEGNO_SOCIALE, true)}. Sopra 4 volte il minimo l'aumento è più basso. Tutto nella nostra pagina sull'aumento delle pensioni 2027.`,
  },
];

export const faqLd = (faq: Faq[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});
