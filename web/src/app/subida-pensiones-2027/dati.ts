// Subida de las pensiones 2027 (España) y rivalutazione 2027 (Italia).
// SOLO cifras oficiales, leídas en la fuente el 15/12/2026. Nada escrito a mano en los textos:
// todo sale de las constantes de abajo.
//
// 🇪🇸 ESPAÑA
// 🔹 Seguridad Social, revista, 15/12/2026 (FUENTES.ssAprobada) y Referencia del Consejo de
//    Ministros del 15/12/2026 (FUENTES.moncloa): el Consejo de Ministros en funciones aprueba el
//    Real Decreto-ley de revalorización. +3,5% general desde el 1/01/2027. Mínimas «en torno al
//    8,8%», con cónyuge a cargo y viudedad con cargas familiares +14,2%, no contributivas e IMV
//    +14,1%. Mínima de jubilación ≥65 años: 14.266 €/año sin cónyuge (13.106,80 en 2026) y
//    20.088,6 €/año con cónyuge a cargo (17.592,40 en 2026). Brecha de género: 38,2 €/mes por hijo.
//    9,6 millones de personas con 10,6 millones de pensiones contributivas + 722.400 de Clases
//    Pasivas; 12,8 millones de pensiones y 11,7 millones de pensionistas en total.
//    774,5 €/año más para la pensión media de jubilación (aprox.), 676 €/año la media del sistema.
// 🔹 BOE núm. 311, 16/12/2026, Real Decreto-ley 46/2026 (FUENTES.boe), leído el 26/12/2026:
//    pensión máxima 3.481,00 €/mes y 48.734,00 €/año (art. 1); no contributiva 10.045,00 €/año
//    (art. 2.5); mínimas de jubilación y viudedad en €/año (anexo I). El IMV NO tiene importe en
//    el decreto: solo escribimos el % que da la Seguridad Social.
// 🔹 BOE núm. 318, 24/12/2026 (FUENTES.boeConv): convalidado el 22/12/2026 por la Diputación
//    Permanente del Congreso.
// 🔹 Seguridad Social, revista, 27/11/2026 (FUENTES.ss27nov): pensión media de jubilación de
//    noviembre 2026 = 1.580,6 €/mes; mínimas 2,1 millones de personas, no contributivas 475.000,
//    IMV 2,8 millones.
// 🔹 Seguridad Social, revista, 13/11/2026 (FUENTES.ss13nov): no contributiva 2026 = 628,8 €.
// 🔹 INE, IPC noviembre 2026, nota del 15/12/2026 (FUENTES.ine): tasa anual 4,0%.
// 🔹 Ley 21/2021 (FUENTES.ley21): la subida = IPC medio de diciembre a noviembre.
// 🔹 Real Decreto-ley 2/2023 (FUENTES.rdl2_2023): subida extra de mínimas y no contributivas.
//
// 🇮🇹 ITALIA
// 🔹 Gazzetta Ufficiale n. 274 del 24/11/2026, DM MEF-Lavoro 13/11/2026 (FUENTES.gu):
//    art. 1: +1,4 definitivo dal 1/01/2026; art. 2: +3,2 dal 1/01/2027 «salvo conguaglio».
//    L'ISTAT (comunicazione 30/10/2026) ha stimato ottobre, novembre e dicembre 2026.
// 🔹 INPS, notizia del 22/12/2025 sulla circolare n. 153 (del 19/12/2025) (FUENTES.inps2026): trattamento minimo
//    2026 = 611,85 €/mese (circa 7.954 € l'anno, 13 mensilità); rivalutazione piena fino a
//    4 volte il minimo, ridotta sopra.
// 🔹 Camera dei deputati, Temi «Politiche previdenziali» (FUENTES.camera, agg. 21/11/2026):
//    regime a fasce dell'art. 1, c. 478, L. 160/2019: 100% fino a 4 volte il minimo, 90% tra 4 e
//    5 volte, 75% oltre 5 volte. Aumento extra per chi prende il minimo (L. 207/2024, c. 177):
//    +2,2 punti nel 2025 e +1,3 punti nel 2026, e basta: per il 2027 la legge non lo prevede.
//    Queste fasce valgono fino al 2026: per il 2027 c'è la legge 242/2026, qui sotto.
// 🔹 Legge 30/12/2026 n. 242 (Bilancio 2027), art. 1 comma 234, GU n. 302 del 30/12/2026, S.O. 48/L
//    (FUENTES.manovra), letta il 2/01/2027: nel 2027 100% fino a 4 volte il minimo; sopra, la
//    percentuale ridotta vale «con riferimento all'importo complessivo» (su TUTTA la pensione, non a
//    scaglioni): 90% fino a 5 volte, 60% fino a 6, 47% fino a 8, 37% fino a 10, 32% oltre.
//    Clausola di salvaguardia: chi sta poco sopra una soglia non può finire sotto chi sta alla soglia.
// 🔹 INPS, circolare n. 134 del 30/12/2026 (FUENTES.inps2027): minimo 2027 = 631,43 €/mese e
//    8.208,59 €/anno (provvisorio, come il +3,2%); soglie calcolate sul minimo 2026 (4 volte = 2.447,40 €).
//    ⚠️ A gennaio l'INPS ha pagato con le percentuali del disegno di legge (85% e 53% al posto di
//    90% e 60%): il ricalcolo non ha ancora una data. Ricontrollare.
// 🔹 INPS, comunicato stampa 11/11/2026 (FUENTES.inpsGennaio): aumento dalla rata di gennaio 2027
//    per tutti; se la legge cambia le regole, conguaglio dopo.

import type { Fonte } from "@/lib/jsonld";

export const FUENTES = {
  ssAprobada: { name: "Seguridad Social · Aprobada la revalorización de las pensiones en 2027 (15/12/2026)", url: "https://revista.seg-social.es/-/aprobada-la-revalorizacion-de-casi-13-millones-de-pensiones-y-prestaciones-en-2027" },
  boe: { name: "BOE núm. 311 (16/12/2026) · Real Decreto-ley 46/2026, revalorización de las pensiones públicas", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-26373" },
  boe2026: { name: "BOE · Real Decreto 241/2026, revalorización de las pensiones en 2026", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-6977" },
  inpsCedolino: { name: "INPS · Il cedolino di pensione di gennaio 2027 (18/12/2026)", url: "https://www.inps.it/it/it/inps-comunica/notizie/dettaglio-news-page.news.2026.12.pensionati-il-cedolino-di-pensione-di-gennaio-2027.html" },
  boeConv: { name: "BOE núm. 318 (24/12/2026) · Convalidación del Real Decreto-ley 46/2026", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-27038" },
  inpsGennaio: { name: "INPS · Comunicato stampa: perequazione da gennaio, aumento subito nel cedolino (11/11/2026)", url: "https://www.inps.it/content/dam/inps-site/it/scorporati/comunicati-stampa/2026/11/11/Comunicato_52671/Allegati/62003_cs-perequazioni-pensioni.pdf" },
  moncloa: { name: "La Moncloa · Referencia del Consejo de Ministros (15/12/2026)", url: "https://www.lamoncloa.gob.es/consejodeministros/referencias/Paginas/2026/20261215-referencia-rueda-de-prensa-ministros.aspx" },
  ss27nov: { name: "Seguridad Social · Las pensiones contributivas subirán el 3,5% en 2027 (27/11/2026)", url: "https://revista.seg-social.es/-/mas-de-10-6-millones-de-pensiones-contributivas%C2%A0subiran-el-3-5-por-ciento-y-las-minimas-y-no-contributivas-lo-haran-entre-el-8-8-y-el-14-2-en-2027" },
  ss13nov: { name: "Seguridad Social · Primer paso para la revalorización de 2027 (13/11/2026)", url: "https://revista.seg-social.es/-/el-consejo-de-ministros-da-el-primer-paso-para-la-revalorizacion-de-las-pensiones-en-2027" },
  ine: { name: "INE · IPC de noviembre de 2026 (15/12/2026)", url: "https://www.ine.es/dyngs/Prensa/IPC1126.htm" },
  ley21: { name: "BOE · Ley 21/2021 de garantía del poder adquisitivo de las pensiones", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2021-21652" },
  rdl2_2023: { name: "BOE · Real Decreto-ley 2/2023 (pensiones mínimas y no contributivas)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2023-6967" },
  gu: { name: "Gazzetta Ufficiale n. 274 del 24/11/2026 · DM 13/11/2026, perequazione delle pensioni dal 1° gennaio 2027", url: "https://www.gazzettaufficiale.it/atto/serie_generale/caricaDettaglioAtto/originario?atto.dataPubblicazioneGazzetta=2026-11-24&atto.codiceRedazionale=26A06133" },
  inps2026: { name: "INPS · Pensioni 2026: i nuovi importi (circolare n. 153 del 19/12/2025)", url: "https://www.inps.it/it/it/inps-comunica/notizie/dettaglio-news-page.news.2025.12.pensioni-2026-i-nuovi-importi-e-le-date-di-pagamento.html" },
  manovra: { name: "Legge 30/12/2026 n. 242 (Bilancio 2027), art. 1 comma 234 · Gazzetta Ufficiale n. 302 del 30/12/2026", url: "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:legge:2026-12-30;242" },
  inps2027: { name: "INPS · Circolare n. 134 del 30/12/2026, rinnovo delle pensioni per il 2027", url: "https://www.inps.it/content/dam/inps-site/it/scorporati/circolari-e-messaggi/2026/12/Circolare_16459/Allegati/18147_Circolare-numero-134-del-30-12-2026.pdf" },
  camera: { name: "Camera dei deputati · Temi, politiche previdenziali (21/11/2026)", url: "https://temi.camera.it/temi/politiche-previdenziali-1.html" },
} satisfies Record<string, Fonte>;

// Date dei DATI (ISO), per «Aggiornato al…» e dateModified.
export const DATA_ES = "2026-12-24"; // BOE: Real Decreto-ley 46/2026 (16/12) y convalidación (24/12)
export const DATA_IT = "2026-12-30"; // legge di Bilancio in Gazzetta e circolare INPS 134/2026
export const PUBBLICATA = "2026-12-15";
export const RIVISTA = "2027-01-02"; // ultima revisione vera delle pagine (dateModified)

// ── 🇪🇸 España ──────────────────────────────────────────────────────
export const ES_GEN = 3.5; // % pensiones contributivas
export const ES_MIN = 8.8; // % mínimas («en torno al»)
export const ES_CONY = 14.2; // % mínimas con cónyuge a cargo y viudedad con cargas familiares
export const ES_PNC = 14.1; // % no contributivas e IMV
export const ES_IPC_NOV = 4.0; // INE, tasa anual noviembre 2026
export const ES_PAGAS = 14;
// Pensión mínima de jubilación, titular con 65 años o más, € al AÑO.
export const ES_MIN_SOLO = { 2026: 13106.8, 2027: 14266 }; // hogar unipersonal (sin cónyuge)
export const ES_MIN_CONY = { 2026: 17592.4, 2027: 20088.6 }; // con cónyuge a cargo
// BOE, Real Decreto-ley 46/2026: importes 2027 en € al AÑO (14 pagas).
export const ES_MAX_2027 = { mes: 3481, anno: 48734 }; // pensión máxima, art. 1
export const ES_PNC_2027 = 10045; // no contributiva, art. 2.5
export const ES_MIN_MENOR65 = { solo: 13347.6, cony: 20088.6 }; // jubilación, menos de 65 años
export const ES_MIN_NOCARGO = { m65: 13542.2, menor65: 12615.4 }; // jubilación, cónyuge no a cargo
export const ES_VIUDEDAD_2027 = { cargas: 20088.6, m65: 14266, m60: 13347.6, menor60: 10810.8 };
// Importes 2026 en € al AÑO: BOE, Real Decreto 241/2026 (FUENTES.boe2026), anexo I. Leídos el 26/12/2026.
export const ES_2026 = { menor65: 12262.6, viuCargas: 17592.4, viu65: 13106.8, viu60: 12262.6, viuMenor60: 9931.6, brechaMes: 36.9, maxMes: 3359.6 };
export const ES_PNC_2026 = 628.8; // no contributiva, € al mes en 2026
export const ES_BRECHA_2027 = 38.2; // complemento brecha de género, € al mes por hijo
export const ES_MEDIA_JUB = 1580.6; // pensión media de jubilación, noviembre 2026, € al mes
export const ES_EXTRA_JUB = 774.5; // € más al año con la pensión media de jubilación (aprox., SS)
export const ES_EXTRA_SIST = 676; // € más al año con la pensión media del sistema (SS)
export const ES_PERSONAS = 9.6; // millones de personas con pensión contributiva
export const ES_PENSIONES = 10.6; // millones de pensiones contributivas
export const ES_CLASES_PASIVAS = 722400;
export const ES_TOT_PENSIONES = 12.8; // millones de pensiones y prestaciones revalorizadas
export const ES_PERS_MIN = 2.1; // millones con pensión mínima
export const ES_PERS_PNC = 475000; // personas con no contributiva
export const ES_PERS_IMV = 2.8; // millones de personas con IMV

// ── 🇮🇹 Italia ──────────────────────────────────────────────────────
export const IT_PEREQ = 3.2; // % provvisorio dal 1/01/2027
export const IT_PEREQ_2026 = 1.4; // % definitivo 2026 (uguale al provvisorio: niente conguaglio)
export const IT_TM_2026 = 611.85; // trattamento minimo 2026, € al mese
export const IT_MENS = 13;
export const IT_EXTRA_MIN_2026 = 1.3; // punti in più nel 2026 per chi prende il minimo (L. 207/2024)

// ── Calcoli nostri ──────────────────────────────────────────────────
const r2 = (n: number) => Math.round(n * 100) / 100;
export const ES_MIN_SOLO_MES = { 2026: r2(ES_MIN_SOLO[2026] / ES_PAGAS), 2027: r2(ES_MIN_SOLO[2027] / ES_PAGAS) }; // 936,2 → 1.019
export const ES_MIN_CONY_MES = { 2026: r2(ES_MIN_CONY[2026] / ES_PAGAS), 2027: r2(ES_MIN_CONY[2027] / ES_PAGAS) }; // 1.256,6 → 1.434,9
export const alMes = (anno: number) => r2(anno / ES_PAGAS); // € al mes en 14 pagas (cálculo nuestro)
export const ES_MEDIA_JUB_2027 = Math.round(ES_MEDIA_JUB * (1 + ES_GEN / 100)); // ~1.636
export const IT_TM_2027 = 631.43; // INPS, circolare 134/2026 (provvisorio come il +3,2%)
export const IT_TM_2027_ANNO = 8208.59; // INPS, circolare 134/2026
export const IT_TM_DIFF = r2(IT_TM_2027 - IT_TM_2026); // 19,58
export const IT_4X = r2(IT_TM_2026 * 4); // 2.447,40: soglia scritta dall'INPS (circolare 134/2026)
// Legge 242/2026, art. 1 c. 234: quota dell'aumento secondo la pensione TOTALE, su tutto l'importo.
export const IT_FASCE = [
  { fino: 4, quota: 100 },
  { fino: 5, quota: 90 },
  { fino: 6, quota: 60 },
  { fino: 8, quota: 47 },
  { fino: 10, quota: 37 },
  { fino: Infinity, quota: 32 },
].map((f) => ({ ...f, soglia: f.fino === Infinity ? Infinity : r2(IT_TM_2026 * f.fino), pct: r2((IT_PEREQ * f.quota) / 100) }));
// Aumento lordo al mese. Con la clausola di salvaguardia: chi è poco sopra una soglia arriva
// almeno a quella soglia con l'aumento pieno della fascia sotto.
export function aumentoIT(n: number): number {
  const i = IT_FASCE.findIndex((f) => n <= f.soglia);
  const base = (n * IT_FASCE[i].quota * IT_PEREQ) / 10000;
  if (i === 0) return r2(base);
  const sotto = IT_FASCE[i - 1];
  const garantito = sotto.soglia * (1 + (sotto.quota * IT_PEREQ) / 10000) - n;
  return r2(Math.max(base, garantito));
}
export const sube = (n: number, pct: number) => r2(n * pct / 100);

// Tabelle per importo (Spagna: sotto il tetto massimo; Italia: tutte le fasce della legge 242/2026).
export const ES_ESEMPI = [800, 1000, 1200, 1500, 2000, 2500];
export const IT_ESEMPI = [800, 1000, 1500, 2000, 2400, 2800, 3500, 4500, 6000];

// Formati. "de-DE" per lo spagnolo: mette il punto anche sui numeri a 4 cifre.
export const numEs = (n: number, dec = 0) => n.toLocaleString("de-DE", { minimumFractionDigits: dec, maximumFractionDigits: dec });
export const numIt = (n: number, dec = 0) => n.toLocaleString("de-DE", { minimumFractionDigits: dec, maximumFractionDigits: dec });
export const eur = (n: number, it = false) => `${(it ? numIt : numEs)(n, Number.isInteger(n) ? 0 : 2)} €`;
export const pct = (n: number, it = false) => `${(it ? numIt : numEs)(n, Number.isInteger(n) ? 0 : 1)}%`;

// ── Title e description (il layout aggiunge « · Cuentas Claras») ────
export const TITLE_ES = `Subida pensiones 2027: +${pct(ES_GEN)}, tabla y pensión mínima`;
export const TITLE_IT = `Aumento pensioni 2027: +${pct(IT_PEREQ, true)}, tabella e pensione minima`;
export const DESC_ES = `Las pensiones suben un ${pct(ES_GEN)} el 1 de enero de 2027: ya está en el BOE. Las mínimas, hasta un ${pct(ES_CONY)}. Tabla con jubilación, viudedad y no contributiva, y cuánto te sube a ti.`;
export const DESC_IT = `Dal 1° gennaio 2027 le pensioni salgono del ${pct(IT_PEREQ, true)}, ma sopra ${numIt(IT_4X, 2)} € al mese di meno: lo dice la Manovra 2027. Tabella per importo e pensione minima.`;

export const KEYWORDS_ES = [
  "subida pensiones 2027",
  "subida pensiones 2027 tabla",
  "subida pensiones mínimas 2027",
  "pensión mínima 2027",
  "revalorización pensiones 2027",
  "cuánto suben las pensiones en 2027",
  "pensiones no contributivas 2027",
  "pensión máxima 2027",
  "pensión mínima de viudedad 2027",
];
export const KEYWORDS_IT = [
  "aumento pensioni 2027",
  "aumento pensioni 2027 tabella",
  "rivalutazione pensioni 2027 tabella",
  "rivalutazione pensioni 2027",
  "perequazione pensioni 2027",
  "pensione minima 2027",
];

// ── Risposta diretta (in alto: è quella che citano Google e le IA) ──
export const RISPOSTA_ES = `Las pensiones contributivas suben un ${pct(ES_GEN)} el 1 de enero de 2027: lo fija el Real Decreto-ley 46/2026, publicado en el BOE el 16 de diciembre y convalidado por el Congreso el 22. Las mínimas suben en torno al ${pct(ES_MIN)}, y un ${pct(ES_CONY)} si tienes cónyuge a cargo. Las no contributivas y el Ingreso Mínimo Vital, un ${pct(ES_PNC)}.`;
export const RISPOSTA_IT = `Dal 1° gennaio 2027 le pensioni aumentano del ${pct(IT_PEREQ, true)}: lo fissa il decreto MEF-Lavoro del 13 novembre 2026, in Gazzetta Ufficiale il 24 novembre 2026. L'aumento è pieno fino a ${eur(IT_4X, true)} lordi al mese. Sopra scende per gradini, fino a circa l'1% per le pensioni più alte: lo dice la legge di Bilancio 2027. Il ${pct(IT_PEREQ, true)} è provvisorio: se l'inflazione vera del 2026 sarà diversa, la differenza si sistema nel 2028.`;

// ── FAQ (stesso testo nel JSON-LD e nella pagina) ───────────────────
export type Faq = { q: string; a: string };

export const FAQ_ES: Faq[] = [
  {
    q: "¿Cuánto suben las pensiones en 2027?",
    a: `Un ${pct(ES_GEN)} las contributivas, desde el 1 de enero de 2027. Es la media del IPC entre diciembre de 2025 y noviembre de 2026, como manda la Ley 21/2021. Está en el Real Decreto-ley 46/2026 (BOE del 16/12/2026) y el Congreso lo convalidó el 22/12/2026.`,
  },
  {
    q: "¿Cuánto es la pensión mínima en 2027?",
    a: `La mínima de jubilación con 65 años o más queda en ${eur(ES_MIN_SOLO[2027])} al año si vives solo y ${eur(ES_MIN_CONY[2027])} con cónyuge a cargo. En 14 pagas son ${eur(ES_MIN_SOLO_MES[2027])} y ${eur(ES_MIN_CONY_MES[2027])} al mes (cálculo nuestro). Con menos de 65 años y sin cónyuge, ${eur(ES_MIN_MENOR65.solo)} al año. Si tu cónyuge no está a tu cargo, algo menos: ${eur(ES_MIN_NOCARGO.m65)} con 65 años o más y ${eur(ES_MIN_NOCARGO.menor65)} con menos. Fuente: BOE, Real Decreto-ley 46/2026.`,
  },
  {
    q: "¿Cuánto suben las pensiones mínimas y las no contributivas en 2027?",
    a: `Las mínimas, en torno al ${pct(ES_MIN)}. Las de jubilación con cónyuge a cargo y las de viudedad con cargas familiares, un ${pct(ES_CONY)}. Las no contributivas y el Ingreso Mínimo Vital, un ${pct(ES_PNC)}. La no contributiva queda en ${eur(ES_PNC_2027)} al año: ${eur(alMes(ES_PNC_2027))} al mes en 14 pagas. Fuentes: BOE, Real Decreto-ley 46/2026 (importes) y Seguridad Social, 15/12/2026 (porcentajes).`,
  },
  {
    q: "¿Cuánto es la pensión mínima de viudedad en 2027?",
    a: `Depende de la edad y de si tienes cargas familiares. Con cargas, ${eur(ES_VIUDEDAD_2027.cargas)} al año. Con 65 años o más, o con discapacidad del 65% o más, ${eur(ES_VIUDEDAD_2027.m65)}. Entre 60 y 64 años, ${eur(ES_VIUDEDAD_2027.m60)}. Con menos de 60, ${eur(ES_VIUDEDAD_2027.menor60)}. Fuente: BOE, Real Decreto-ley 46/2026, anexo I.`,
  },
  {
    q: "¿Cuál es la pensión máxima en 2027?",
    a: `${eur(ES_MAX_2027.mes)} brutos al mes (${eur(ES_MAX_2027.anno)} al año) para las pensiones que empiezan en 2027. Si ya cobrabas la máxima, la tuya sube un ${pct(ES_GEN)}. Fuente: BOE, Real Decreto-ley 46/2026, art. 1.`,
  },
  {
    q: "¿Cuándo cobro la pensión con la subida?",
    a: "La subida cuenta desde el 1 de enero de 2027, así que ya va en la pensión de enero. Está todo aprobado: salió en el BOE el 16/12/2026 y el Congreso lo convalidó el 22/12/2026.",
  },
  {
    q: `¿Cuánto me sube a mí si cobro ${eur(1000)}?`,
    a: `Con una pensión contributiva de ${eur(1000)} al mes, ${eur(sube(1000, ES_GEN))} más al mes: ${eur(1000 + sube(1000, ES_GEN))}. En 14 pagas, ${eur(sube(1000, ES_GEN) * ES_PAGAS)} más al año (cálculo nuestro). Si cobras complemento a mínimos, te toca la subida de las mínimas.`,
  },
  {
    q: "¿Y en Italia cuánto suben las pensiones en 2027?",
    a: `Un ${pct(IT_PEREQ)} provisional desde el 1 de enero de 2027, según el decreto publicado en la Gazzetta Ufficiale el 24/11/2026. Es entero hasta ${eur(IT_4X)} brutos al mes (4 veces la mínima del INPS). Por encima, la ley de Presupuestos italiana de 2027 lo recorta: del ${pct(IT_FASCE[1].quota)} del aumento al ${pct(IT_FASCE[5].quota)} en las pensiones más altas.`,
  },
];

export const FAQ_IT: Faq[] = [
  {
    q: "Di quanto aumentano le pensioni nel 2027?",
    a: `Del ${pct(IT_PEREQ, true)} dal 1° gennaio 2027. Lo fissa il decreto MEF-Lavoro del 13/11/2026, in Gazzetta Ufficiale n. 274 del 24/11/2026. È provvisorio: l'ISTAT ha stimato gli ultimi tre mesi del 2026 e l'eventuale differenza si sistema nel 2028.`,
  },
  {
    q: "Quanto è la pensione minima nel 2027?",
    a: `Il trattamento minimo 2026 è ${eur(IT_TM_2026, true)} al mese (INPS). Nel 2027 diventa ${eur(IT_TM_2027, true)}, cioè ${eur(IT_TM_2027_ANNO, true)} l'anno in ${IT_MENS} mensilità. Lo scrive l'INPS nella circolare n. 134 del 30/12/2026. È provvisorio, come il ${pct(IT_PEREQ, true)}.`,
  },
  {
    q: "L'aumento del 3,2% vale per tutte le pensioni?",
    a: `No. È pieno fino a ${eur(IT_4X, true)} lordi al mese, cioè 4 volte il minimo. Sopra conta la pensione totale: 90% dell'aumento fino a ${eur(IT_FASCE[1].soglia, true)}, 60% fino a ${eur(IT_FASCE[2].soglia, true)}, 47% fino a ${eur(IT_FASCE[3].soglia, true)}, 37% fino a ${eur(IT_FASCE[4].soglia, true)}, 32% oltre. La percentuale ridotta vale su tutta la pensione, non solo sulla parte in più. Lo dice la legge di Bilancio 2027 (legge 242/2026, comma 234).`,
  },
  {
    q: "Quando arriva l'aumento delle pensioni?",
    a: "Con la pensione di gennaio 2027: il 4 gennaio alle Poste, il 5 in banca (INPS, 18/12/2026). Quasi tutti quelli che prendono tra 4 e 6 volte il minimo a gennaio trovano qualche euro meno del dovuto: l'INPS ha fatto i conti prima della legge, con l'85% e il 53% invece del 90% e del 60%. La circolare INPS prevede di rifare i conti, ma non dice ancora quando.",
  },
  {
    q: `Quanto prendo in più con una pensione di ${eur(1000, true)}?`,
    a: `${eur(sube(1000, IT_PEREQ), true)} lordi in più al mese: ${eur(1000 + sube(1000, IT_PEREQ), true)}. In 13 mensilità sono ${eur(r2(sube(1000, IT_PEREQ) * IT_MENS), true)} lordi in più l'anno (calcolo nostro).`,
  },
  {
    q: "E in Spagna di quanto aumentano le pensioni nel 2027?",
    a: `Del ${pct(ES_GEN, true)} dal 1° gennaio 2027: il decreto è nel BOE del 16/12/2026 e il Congreso l'ha confermato il 22/12/2026. Le minime salgono di più: circa l'${pct(ES_MIN, true)}, fino al ${pct(ES_CONY, true)}.`,
  },
];

export const faqLd = (faq: Faq[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});
