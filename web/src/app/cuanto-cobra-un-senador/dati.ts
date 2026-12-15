// Quanto prende un senatore spagnolo — SOLO cifre ufficiali, con la fonte.
//
// 🔹 Senado, «Régimen económico de los senadores», pagina aggiornata il 15/09/2026
//    (FUENTES.senado). Testo ufficiale: «Todas las percepciones incluidas en este apartado
//    de retribuciones se perciben en 14 pagas y están sometidas al régimen general de
//    retención y tributación fiscales». L'indemnización por gastos «se percibe en 14 pagas».
// 🔹 Congreso, «Régimen económico y ayudas de los diputados», actualizado 1/12/2026
//    (FUENTES.congreso): asignación del diputado, solo per il confronto.
// 🔹 BOE-A-2026-20742, Real Decreto 806/2026 (BOE 6/10/2026, FUENTES.boeDisolucion):
//    Cortes sciolte, elezioni generali il 29/11/2026, nuove Camere il 23/12/2026.
// 🔹 Camera dei deputati, «Trattamento economico» (FUENTES.camera): indennità lorda
//    di un deputato italiano, solo per il confronto sulla pagina IT.
//
// Tutti i totali (anno, mese con l'indemnización, differenze) sono CALCOLO NOSTRO
// fatto qui sotto dalle cifre ufficiali: nei testi non si scrive nessun numero a mano.

import type { Fonte } from "@/lib/jsonld";

export const FUENTES = {
  senado: { name: "Senado · Régimen económico de los senadores (15/09/2026)", url: "https://www.senado.es/web/composicionorganizacion/senadores/regimeneconomico/index.html" },
  boeDisolucion: { name: "BOE · Real Decreto 806/2026 de disolución de las Cortes", url: "https://www.boe.es/boe/dias/2026/10/06/pdfs/BOE-A-2026-20742.pdf" },
  congreso: { name: "Congreso · Régimen económico y ayudas de los diputados (1/12/2026)", url: "https://www.congreso.es/es/cem/regecodip" },
  camera: { name: "Camera dei deputati · Trattamento economico dei deputati", url: "https://www.camera.it/deputati/trattamento-economico" },
} satisfies Record<string, Fonte>;

// ── Senado (15/09/2026) ─────────────────────────────────────────────
// Asignación constitucional, uguale per tutti, € lordi al mese. Paga IRPF.
export const ASIG = 3417.54;
// Mensilità all'anno (sia l'asignación sia l'indemnización).
export const PAGAS = 14;
// Indemnización por gastos (alloggio e vitto), € al mese, 14 pagas.
// Esente da IRPF: art. 17.2 b) Ley 35/2006 (BOE-A-2006-20764).
export const IND_FUERA = 2193.5; // eletto fuori Madrid
export const IND_MADRID = 1046.08; // eletto o designato da Madrid

// Complementi mensili per incarico (14 pagas, pagano IRPF), «además de la asignación».
// Regola ufficiale: non si sommano tra loro, tranne Presidente del Senado + presidente di
// commissione, e portavoz (o adjunto) di gruppo + un incarico in commissione.
export type Complemento = { es: string; it: string; importi: number[] };
export const COMPLEMENTI: { gruppo: { es: string; it: string }; righe: Complemento[] }[] = [
  {
    gruppo: { es: "Mesa del Senado", it: "Ufficio di presidenza (Mesa)" },
    righe: [
      { es: "Presidente del Senado", it: "Presidente del Senado", importi: [3738.69, 5457.72] },
      { es: "Vicepresidente", it: "Vicepresidente", importi: [1471.72, 3335.16] },
      { es: "Secretario de la Mesa", it: "Segretario della Mesa", importi: [1149.12, 3064.88] },
    ],
  },
  {
    gruppo: { es: "Grupos parlamentarios", it: "Gruppi parlamentari" },
    righe: [
      { es: "Portavoz de grupo", it: "Capogruppo (portavoz)", importi: [3245.51] },
      { es: "Portavoz adjunto", it: "Vice capogruppo (portavoz adjunto)", importi: [2534.75] },
    ],
  },
  {
    gruppo: { es: "Comisiones", it: "Commissioni" },
    righe: [
      { es: "Presidente de comisión", it: "Presidente di commissione", importi: [1738.36] },
      { es: "Vicepresidente de comisión", it: "Vicepresidente di commissione", importi: [1270.96] },
      { es: "Secretario de comisión", it: "Segretario di commissione", importi: [847.3] },
      { es: "Portavoz en comisión", it: "Portavoce in commissione", importi: [1270.96] },
      { es: "Portavoz adjunto en comisión", it: "Vice portavoce in commissione", importi: [847.3] },
    ],
  },
];
export const PRES_SENADO = COMPLEMENTI[0].righe[0].importi; // [3.738,69 , 5.457,72]

// Rimborsi: non sono stipendio (stessa fonte).
export const TAXI_ANNO = 3000; // Tarjeta-Taxi, credito massimo annuo, solo Comunidad de Madrid
export const EURO_KM = 0.26; // auto propria, più i pedaggi
export const DIETA_ES = 120; // € al giorno, missione ufficiale in Spagna
export const DIETA_EXT = 150; // € al giorno, missione ufficiale all'estero

// ── Confronti ───────────────────────────────────────────────────────
export const DIP_ASIG = 3366.99; // Congreso, asignación del diputado, € lordi/mese (1/12/2026)
export const DEP_IT = 10435; // Camera, indennità lorda mensile di un deputato italiano

// ── Calcoli nostri ──────────────────────────────────────────────────
const r2 = (n: number) => Math.round(n * 100) / 100;
export const ASIG_ANNO = r2(ASIG * PAGAS); // 47.845,56
export const MESE_FUERA = r2(ASIG + IND_FUERA); // 5.611,04
export const MESE_MADRID = r2(ASIG + IND_MADRID); // 4.463,62
export const ANNO_FUERA = r2(MESE_FUERA * PAGAS); // 78.554,56
export const ANNO_MADRID = r2(MESE_MADRID * PAGAS); // 62.490,68
export const DIFF_DIP = r2(ASIG - DIP_ASIG); // 50,55

// Formati. "de-DE" per lo spagnolo: mette il punto anche sui numeri a 4 cifre (3.417).
export const numEs = (n: number, dec = 0) => n.toLocaleString("de-DE", { minimumFractionDigits: dec, maximumFractionDigits: dec });
export const numIt = (n: number, dec = 0) => n.toLocaleString("it-IT", { minimumFractionDigits: dec, maximumFractionDigits: dec });
// Euro con i centesimi solo se ci sono (3.417,54 € · 3.000 €).
export const eur = (n: number, it = false) => `${(it ? numIt : numEs)(n, Number.isInteger(n) ? 0 : 2)} €`;

// ── Title e description (il layout aggiunge « · Cuentas Claras») ────
export const TITLE_ES = `¿Cuánto cobra un senador? ${numEs(Math.floor(ASIG))} € y extras`;
export const TITLE_IT = "Quanto guadagna un senatore in Spagna?";
export const DESC_ES = `Un senador cobra ${eur(ASIG)} brutos al mes en ${PAGAS} pagas: ${numEs(Math.round(ASIG_ANNO))} € al año. Encima, hasta ${eur(IND_FUERA)} al mes sin IRPF. Cargo a cargo, con datos del Senado.`;
export const DESC_IT = `Un senatore spagnolo prende ${eur(ASIG, true)} lordi al mese per ${PAGAS} mensilità, più fino a ${eur(IND_FUERA, true)} al mese esentasse. Incarico per incarico, dati del Senado.`;

export const KEYWORDS_ES = [
  "cuánto cobra un senador",
  "cuánto cobra un senador en España",
  "sueldo senador",
  "sueldo de un senador al mes",
  "cuánto gana un senador",
  "cuánto cobra un senador al año",
];
export const KEYWORDS_IT = ["quanto guadagna un senatore in Spagna", "stipendio senatore spagnolo", "senato spagnolo stipendi"];

// ── Risposta diretta (in alto: è quella che citano Google e le AI) ──
export const RISPOSTA_ES = `Un senador cobra ${eur(ASIG)} brutos al mes, igual para todos, en ${PAGAS} pagas: ${eur(ASIG_ANNO)} al año. Encima recibe ${eur(IND_FUERA)} al mes para gastos si es de fuera de Madrid, o ${eur(IND_MADRID)} si es de Madrid. Esa parte no paga IRPF.`;
export const RISPOSTA_IT = `Un senatore spagnolo prende ${eur(ASIG, true)} lordi al mese, uguali per tutti, per ${PAGAS} mensilità: ${eur(ASIG_ANNO, true)} l'anno. In più riceve ${eur(IND_FUERA, true)} al mese per le spese se è eletto fuori Madrid, o ${eur(IND_MADRID, true)} se è di Madrid. Su quella parte non paga tasse.`;

// ── FAQ (la prima è la ricerca esatta di Search Console) ────────────
export type Faq = { q: string; a: string };

export const FAQ_ES: Faq[] = [
  {
    q: "¿Cuánto cobra un senador en España?",
    a: `${eur(ASIG)} brutos al mes de base, en ${PAGAS} pagas. Encima, una indemnización para gastos: ${eur(IND_FUERA)} al mes si es de fuera de Madrid, ${eur(IND_MADRID)} si es de Madrid. Esa parte no paga IRPF. En total, hasta ${eur(MESE_FUERA)} al mes. Datos del Senado (15/09/2026).`,
  },
  {
    q: "¿Cuánto cobra un senador al año?",
    a: `${eur(ASIG_ANNO)} brutos de base. Con la indemnización para gastos, ${eur(ANNO_FUERA)} si es de fuera de Madrid y ${eur(ANNO_MADRID)} si es de Madrid. Cálculo nuestro con las ${PAGAS} pagas que indica el Senado.`,
  },
  {
    q: "¿Los senadores pagan IRPF?",
    a: "Por la asignación y por los complementos de cargo, sí: pagan IRPF como cualquier nómina. La indemnización para gastos, no: la ley del IRPF la deja fuera (artículo 17.2 b de la Ley 35/2006).",
  },
  {
    q: "¿Cuánto cobra el presidente del Senado?",
    a: `La asignación de ${eur(ASIG)} que tiene cualquier senador y, además, dos cantidades por el cargo: ${eur(PRES_SENADO[0])} y ${eur(PRES_SENADO[1])} al mes, también en ${PAGAS} pagas. Datos del Senado.`,
  },
  {
    q: "¿Quién cobra más, un senador o un diputado?",
    a: `De base, el senador: ${eur(ASIG)} al mes frente a ${eur(DIP_ASIG)} del diputado (Congreso, 1/12/2026). Son ${eur(DIFF_DIP)} más al mes, cálculo nuestro.`,
  },
  {
    q: "¿Cuánto cobrarán los senadores elegidos el 29 de noviembre?",
    a: `Lo mismo que hoy mientras la Mesa del Senado no cambie las cifras: ${eur(ASIG)} brutos al mes de base, más la indemnización para gastos. Las nuevas Cortes se reúnen el 23 de diciembre de 2026 (Real Decreto 806/2026, BOE).`,
  },
];

export const FAQ_IT: Faq[] = [
  {
    q: "Quanto guadagna un senatore in Spagna?",
    a: `${eur(ASIG, true)} lordi al mese di base, per ${PAGAS} mensilità. In più un rimborso spese: ${eur(IND_FUERA, true)} al mese se è eletto fuori Madrid, ${eur(IND_MADRID, true)} se è di Madrid. Su questa parte non paga tasse. In tutto, fino a ${eur(MESE_FUERA, true)} al mese. Dati del Senado (15/09/2026).`,
  },
  {
    q: "Quanto prende all'anno un senatore spagnolo?",
    a: `${eur(ASIG_ANNO, true)} lordi di base. Con il rimborso spese, ${eur(ANNO_FUERA, true)} se è eletto fuori Madrid e ${eur(ANNO_MADRID, true)} se è di Madrid. Calcolo nostro sulle ${PAGAS} mensilità indicate dal Senado.`,
  },
  {
    q: "I senatori spagnoli pagano le tasse sullo stipendio?",
    a: "Sì sulla parte base e sui compensi per gli incarichi: pagano l'IRPF spagnola come ogni busta paga. No sul rimborso spese: la legge sull'IRPF lo lascia fuori (articolo 17.2 b della Ley 35/2006).",
  },
  {
    q: "Chi prende di più in Spagna, un senatore o un deputato?",
    a: `Di base il senatore: ${eur(ASIG, true)} al mese contro ${eur(DIP_ASIG, true)} del deputato (Congreso, 1/12/2026). Sono ${eur(DIFF_DIP, true)} in più al mese, calcolo nostro.`,
  },
  {
    q: "Quanto prende il presidente del Senato spagnolo?",
    a: `La base di ${eur(ASIG, true)} che ha ogni senatore e, in più, due somme per l'incarico: ${eur(PRES_SENADO[0], true)} e ${eur(PRES_SENADO[1], true)} al mese, anche queste per ${PAGAS} mensilità. Dati del Senado.`,
  },
  {
    q: "E un deputato italiano quanto prende?",
    a: `${eur(DEP_IT, true)} lordi al mese di indennità, secondo la Camera. È circa il triplo della base di un senatore spagnolo, ma tasse, pensione e rimborsi sono diversi: il confronto va preso con le pinze.`,
  },
];

export const faqLd = (faq: Faq[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});
