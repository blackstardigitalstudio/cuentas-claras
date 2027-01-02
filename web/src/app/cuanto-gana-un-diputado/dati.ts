// Quanto guadagna un deputato in Spagna e in Italia — SOLO cifre ufficiali, con la fonte.
//
// 🇪🇸 Congreso de los Diputados, «Régimen económico y ayudas de los señores Diputados»,
//    pagina «actualizada el 1 de diciembre de 2026» (FUENTES.congreso).
//    ⚠️ NON scriviamo il numero di pagas né un totale annuo: non verificati (la pagina del
//    Congreso blocca la lettura automatica). Complementi di Mesa e portavoz: pagina del Congreso
//    (1/12/2026), vedi CARGOS_CONGRESO.
//    Niente netto: dipende dall'IRPF di ognuno e non abbiamo una cifra ufficiale.
//    Cese: Reglamento de pensiones parlamentarias y otras prestaciones económicas, art. 12
//    (FUENTES.congresoCese, PDF del Congreso).
//    Transizione dopo lo scioglimento: Congreso, Protección social (aggiornata il 3/12/2026),
//    pagamento unico approvato dalla Mesa de la Diputación Permanente il 13/10/2026.
//    NON usiamo i numeri della stampa (quanti l'hanno chiesto, importi medi).
//    Scioglimento: Real Decreto in BOE-A-2026-20742 (FUENTES.boeDisolucion).
// 🇪🇸 Senado, Régimen económico (15/09/2026): base del senatore, solo per confronto.
// 🇮🇹 Camera dei deputati, «Il trattamento economico dei deputati» (FUENTES.camera),
//    ultimo aggiornamento della pagina 15/04/2024; gli adeguamenti sono bloccati «fino a tutto
//    il 2026». Blocco prorogato al 31/12/2027: Ufficio di Presidenza della Camera, Bollettino
//    n. 20, letto il 2/01/2027 (FUENTES.cameraBoc). ⚠️ Ricontrollare a gennaio 2028.
//    Collaboratori: Tabella 4 al 31/10/2025 (FUENTES.cameraTabella4, PDF della Camera).

import type { Fonte } from "@/lib/jsonld";

export const FUENTES = {
  congreso: { name: "Congreso de los Diputados · Régimen económico y ayudas de los Diputados (1/12/2026)", url: "https://www.congreso.es/es/cem/regecodip" },
  congresoCese: { name: "Congreso de los Diputados · Reglamento de pensiones parlamentarias, art. 12 (indemnización por cese)", url: "https://www.congreso.es/docu/prot_social/6_4_IndemnizacionCese.pdf" },
  senado: { name: "Senado · Régimen económico de los senadores (15/09/2026)", url: "https://www.senado.es/web/composicionorganizacion/senadores/regimeneconomico/index.html" },
  boeDisolucion: { name: "BOE-A-2026-20742 · Real Decreto de disolución de las Cortes Generales (6/10/2026)", url: "https://www.boe.es/boe/dias/2026/10/06/pdfs/BOE-A-2026-20742.pdf" },
  camera: { name: "Camera dei deputati · Il trattamento economico dei deputati", url: "https://www.camera.it/deputati/trattamento-economico" },
  cameraBoc: { name: "Camera dei deputati · Bollettino degli Organi Collegiali n. 20 (novembre-dicembre 2024), proroga del blocco fino al 31/12/2027", url: "https://documenti.camera.it/leg19/boc/pdf/0020/leg.19.boc.0020.pdf" },
  cameraTabella4: { name: "Camera dei deputati · Collaboratori dei deputati, Tabella 4 (31/10/2025)", url: "https://www.camera.it/sites/deputati/files/deputati/trattamento_economico/Trattamento_ec_depp_31_10_2025.pdf" },
} satisfies Record<string, Fonte>;

// ── SPAGNA (Congreso, 1/12/2026) ─────────────────────────────────────────────
export const DIP_ASIG = 3366.99; // asignación constitucional, € lordi/mese, uguale per tutti, paga IRPF
export const DIP_IND_FUERA = 2162.85; // indemnización por gastos, eletti fuori Madrid, €/mese, esente IRPF
export const DIP_IND_MADRID = 1032.38; // indemnización por gastos, eletti a Madrid, €/mese, esente IRPF
export const DIP_TOT_FUERA = Math.round((DIP_ASIG + DIP_IND_FUERA) * 100) / 100; // 5.529,84 (calcolo)
export const DIP_TOT_MADRID = Math.round((DIP_ASIG + DIP_IND_MADRID) * 100) / 100; // 4.399,37 (calcolo)
// Complementos por cargo, € lordi al mese, si sommano alla base e pagano IRPF (stessa pagina del
// Congreso, 1/12/2026): miembro de Mesa + gastos de representación + gastos de libre disposición.
export const CARGOS_CONGRESO = [
  { es: "Presidente/a del Congreso", it: "Presidente del Congreso", partes: [3683.74, 4000.26, 3279.85] },
  { es: "Vicepresidente/a del Congreso", it: "Vicepresidente del Congreso", partes: [1449.9, 1211.65, 847.57] },
  { es: "Secretario/a de la Mesa", it: "Segretario della Mesa (ufficio di presidenza)", partes: [1132.08, 981.04, 811.91] },
  { es: "Portavoz de grupo", it: "Capogruppo", partes: [2087.08, 1110.33] },
  { es: "Portavoz adjunto", it: "Vice capogruppo", partes: [1704.48, 792.57] },
].map((c) => {
  const comp = Math.round(c.partes.reduce((a, b) => a + b, 0) * 100) / 100;
  return { es: c.es, it: c.it, comp, total: Math.round((comp + DIP_ASIG) * 100) / 100 };
}); // totali: calcolo nostro
export const COMISION_MIN = 834.71; // secretario y portavoz adjunto de comisión, al mes
export const COMISION_MAX = 1712.5; // presidente de comisión, al mes
// Cese: una mensualidad per anno di mandato (o frazione > 6 mesi), al massimo 24 (art. 12).
export const CESE_MAX_MESI = 24;
export const CESE_MAX = Math.round(DIP_ASIG * CESE_MAX_MESI * 100) / 100; // 80.807,76 (calcolo)
// Senado, 15/09/2026: base del senatore (solo confronto).
export const SEN_ASIG = 3417.54;
export const SEN_DIFF = Math.round((SEN_ASIG - DIP_ASIG) * 100) / 100; // 50,55 (calcolo)

// ── ITALIA (Camera, valido fino al 31/12/2027: ricontrollare a gennaio 2028) ──
export const IT_LORDO = 10435; // indennità lorda mensile, ferma dal 2012
export const IT_LORDO_ANNO = IT_LORDO * 12; // 125.220 (calcolo)
export const IT_SENZA_TAGLI = 16393.12; // quanto sarebbe senza riduzioni e sospensioni
// Netti scritti dalla Camera (pagina del 15/04/2024): tornano con le aliquote IRPEF 2024 (35% fino a
// 50.000 €). Con quelle 2027 il netto sale di circa 78 € al mese (calcolo nostro): la pagina lo dice.
export const IT_NETTO = 5290.71; // netto mensile × 12, prima delle addizionali regionali e comunali
export const IT_NETTO_ADD = 5000; // «circa 5.000 euro» con le addizionali medie (dicitura della Camera)
export const IT_RIT_FINE_MANDATO = 784.14; // ritenuta mensile per l'assegno di fine mandato
export const IT_RIT_SANITA = 526.66; // assistenza sanitaria integrativa, al mese
export const IT_PENSIONE_PCT = 8.8; // contributo pensione: 8,80% dell'indennità lorda
export const IT_RIT_PENSIONE = Math.round(IT_LORDO * IT_PENSIONE_PCT) / 100; // 918,28 (calcolo nostro)
export const IT_LORDO_ALTRO_LAVORO = 9975; // con un altro lavoro (reddito ≥ 15% dell'indennità)
export const IT_NETTO_ALTRO_LAVORO = 4750; // «circa 4.750 euro» netti
export const IT_DIARIA = 3503.11; // rimborso spese di soggiorno a Roma, al mese
export const IT_DIARIA_ANNO = Math.round(IT_DIARIA * 12 * 100) / 100; // 42.037,32 (calcolo)
export const IT_DIARIA_ASSENZA = 206.58; // trattenuta per ogni giorno di assenza in Aula (voto elettronico)
export const IT_DIARIA_COMMISSIONI = 500; // fino a −500 €/mese per assenze in commissione e giunta
export const IT_RIMBORSO = 3690; // rimborso spese di mandato, al mese
export const IT_RIMBORSO_ANNO = IT_RIMBORSO * 12; // 44.280 (calcolo)
export const IT_TRASPORTI = { fino100: 3323.7, oltre100: 3995.1 }; // € a trimestre, casa ↔ aeroporto per Roma
export const IT_TELEFONO = 1200; // €/anno dal 1/4/2014 (prima 3.098,74)
export const IT_TELEFONO_PRIMA = 3098.74;
export const IT_FINE_MANDATO_ANNO = Math.round(IT_LORDO * 0.8); // 8.348 per anno di mandato (calcolo)
export const IT_FINE_MANDATO_5 = IT_FINE_MANDATO_ANNO * 5; // 41.740 dopo 5 anni (esempio, calcolo)
// Collaboratori, Tabella 4 al 31/10/2025.
export const IT_COLLAB = { contratti: 217, deputati: 181, min: 16430, max: 72288, fascia: 29025, pctFascia: "92,16%" };

// Formati numerici: "de-DE" per lo spagnolo (punto delle migliaia anche a 4 cifre).
export const numEs = (n: number, dec = 0) => n.toLocaleString("de-DE", { minimumFractionDigits: dec, maximumFractionDigits: dec });
export const numIt = (n: number, dec = 0) => n.toLocaleString("it-IT", { minimumFractionDigits: dec, maximumFractionDigits: dec });
// Con i centesimi solo se ci sono (3.366,99 sì, 10.435 no).
const cent = (n: number) => (Number.isInteger(n) ? 0 : 2);
export const eurEs = (n: number) => `${numEs(n, cent(n))} €`;
export const eurIt = eurEs; // stesso formato: "it-IT" non mette il punto sui numeri a 4 cifre (5000)

// ── TITLE / DESCRIPTION (senza suffisso: lo aggiunge il template del layout) ──
// «cuanto gana un diputado en españa»: 276 impr in 10 giorni, ZERO clic col titolo che dava già la
// cifra e non diceva «en España» (dic 2026).
export const TITLE_ES = "¿Cuánto gana un diputado en España? Sueldo base y extras";
export const DESC_ES = `Un diputado cobra ${eurEs(DIP_ASIG)} brutos al mes de base. Encima, ${eurEs(DIP_IND_FUERA)} sin IRPF si viene de fuera de Madrid. ¿Y al dejar el escaño? Cifras del Congreso.`;
export const TITLE_IT = "Quanto guadagna un deputato? Il netto vero";
export const DESC_IT = `Un deputato prende ${eurIt(IT_LORDO)} lordi al mese, circa ${eurIt(IT_NETTO_ADD)} netti. Poi ${eurIt(Math.floor(IT_DIARIA))} di diaria e ${eurIt(IT_RIMBORSO)} per i collaboratori. Voce per voce, dati della Camera.`;

// ── Risposta diretta (subito sotto l'hero) ──
export const RISPOSTA_ES = `Un diputado cobra ${eurEs(DIP_ASIG)} brutos al mes de base, igual para todos. Encima recibe una indemnización para gastos que no paga IRPF: ${eurEs(DIP_IND_FUERA)} si viene de fuera de Madrid, ${eurEs(DIP_IND_MADRID)} si es diputado por Madrid.`;
export const RISPOSTA_IT = `Un deputato prende ${eurIt(IT_LORDO)} lordi al mese. In tasca gli arrivano ${eurIt(IT_NETTO)} prima delle addizionali, circa ${eurIt(IT_NETTO_ADD)} dopo. A parte ci sono la diaria (${eurIt(IT_DIARIA)}) e il rimborso per le spese di mandato (${eurIt(IT_RIMBORSO)}): non sono stipendio. I netti sono quelli scritti dalla Camera, con le tasse del 2024.`;

// ── FAQ: identiche nella pagina e nel JSON-LD (le legge da qui sia il client sia page.tsx) ──
export const FAQ_ES = [
  {
    q: "¿Cuánto gana un diputado en España?",
    a: `De base, ${eurEs(DIP_ASIG)} brutos al mes. Es la asignación, igual para todos, y paga IRPF como cualquier nómina. Encima cobra una indemnización para gastos que no paga IRPF: ${eurEs(DIP_IND_FUERA)} al mes si viene de fuera de Madrid y ${eurEs(DIP_IND_MADRID)} si es diputado por Madrid. Cifras del Congreso, actualizadas el 1 de diciembre de 2026.`,
  },
  {
    q: "¿Cuánto cobra un diputado de fuera de Madrid?",
    a: `Sumando la base y la indemnización, ${eurEs(DIP_TOT_FUERA)} al mes. Solo los ${eurEs(DIP_ASIG)} de base pagan IRPF; los ${eurEs(DIP_IND_FUERA)} para gastos, no. Un diputado por Madrid suma ${eurEs(DIP_TOT_MADRID)}. Es una suma nuestra con las cifras del Congreso.`,
  },
  {
    q: "¿Los diputados pagan IRPF?",
    a: `Sí, por la base y, si tiene un cargo en la Cámara, también por los complementos. Los ${eurEs(DIP_ASIG)} de asignación tributan como un sueldo normal. La indemnización para gastos (${eurEs(DIP_IND_FUERA)} o ${eurEs(DIP_IND_MADRID)} al mes) está exenta de IRPF.`,
  },
  {
    q: "¿Qué cobra un diputado al dejar el escaño?",
    a: `Una mensualidad de la base (${eurEs(DIP_ASIG)}) por cada año de mandato, o fracción de más de seis meses. Como mucho ${CESE_MAX_MESI} mensualidades: ${eurEs(CESE_MAX)} (cálculo nuestro). Y solo si no tiene ningún otro ingreso, público o privado: un sueldo, una pensión o una dieta lo hacen incompatible. Lo dice el reglamento de pensiones parlamentarias del Congreso (art. 12).`,
  },
  {
    q: "¿Qué cobraron los diputados al disolverse las Cortes?",
    a: "Las Cortes se disolvieron el 6 de octubre de 2026 y las elecciones fueron el 29 de noviembre. Para ese hueco, la Mesa de la Diputación Permanente aprobó el 13 de octubre un pago único: todo lo que habrían cobrado desde el día después del decreto de disolución hasta la víspera de las elecciones. Paga IRPF entero y no se puede cobrar si tienes otro ingreso, público o privado, ni con una pensión.",
  },
  {
    q: "¿Cobra más un diputado o un senador?",
    a: `El senador, por poco: ${eurEs(SEN_ASIG)} brutos al mes de base, ${eurEs(SEN_DIFF)} más que el diputado (${eurEs(DIP_ASIG)}). Cifras del Senado (15/09/2026) y del Congreso (1/12/2026).`,
  },
];

export const FAQ_IT = [
  {
    q: "Quanto guadagna un deputato al mese netto?",
    a: `${eurIt(IT_NETTO)} al mese, per 12 mesi, prima delle addizionali regionali e comunali. Con quelle, circa ${eurIt(IT_NETTO_ADD)}: lo dice la Camera. Il lordo è ${eurIt(IT_LORDO)}. Chi ha anche un altro lavoro prende meno: ${eurIt(IT_LORDO_ALTRO_LAVORO)} lordi, circa ${eurIt(IT_NETTO_ALTRO_LAVORO)} netti. La Camera li ha calcolati con le aliquote del 2024: con l'IRPEF 2027 il netto è un po' più alto.`,
  },
  {
    q: "Quanto prende un parlamentare in Italia tra stipendio, diaria e rimborsi?",
    a: `Lo stipendio (l'indennità) è ${eurIt(IT_LORDO)} lordi al mese. Poi c'è la diaria, ${eurIt(IT_DIARIA)} al mese per le spese di soggiorno a Roma. E il rimborso delle spese di mandato, ${eurIt(IT_RIMBORSO)} al mese, che serve anche a pagare i collaboratori. Diaria e rimborso non sono stipendio: non vanno sommati al netto, e la diaria cala se il deputato manca. Questi sono i numeri della Camera.`,
  },
  {
    q: "Cos'è la diaria e quanto vale?",
    a: `È un rimborso per stare a Roma: ${eurIt(IT_DIARIA)} al mese. Cala con le assenze. Ogni giorno di assenza in Aula, nei giorni con voto elettronico, costa ${eurIt(IT_DIARIA_ASSENZA)}. Conti come presente se voti almeno il 30% delle votazioni del giorno. Per le assenze in commissione e giunta si perdono fino a ${eurIt(IT_DIARIA_COMMISSIONI)} al mese.`,
  },
  {
    q: "Cos'è l'assegno di fine mandato?",
    a: `È una specie di liquidazione. Vale l'80% del lordo mensile per ogni anno di mandato (o frazione di almeno sei mesi): ${eurIt(IT_FINE_MANDATO_ANNO)} per anno. Dopo 5 anni fa ${eurIt(IT_FINE_MANDATO_5)} (calcolo nostro). Lo paga il deputato stesso: ogni mese gli trattengono ${eurIt(IT_RIT_FINE_MANDATO)} dallo stipendio.`,
  },
  {
    q: "I parlamentari hanno ancora il vitalizio?",
    a: "No: dal 1° gennaio 2012 il vitalizio non c'è più. C'è una pensione calcolata sui contributi versati, come per tutti. Arriva a 65 anni, con almeno 5 anni effettivi di mandato. Ogni anno di mandato in più abbassa l'età di un anno, fino a 60. Lo scrive la Camera.",
  },
  {
    q: "Quanto guadagna un deputato in Spagna?",
    a: `${eurIt(DIP_ASIG)} lordi al mese di base, uguali per tutti e tassati. In più un rimborso spese esentasse: ${eurIt(DIP_IND_FUERA)} al mese per chi viene da fuori Madrid, ${eurIt(DIP_IND_MADRID)} per chi è eletto a Madrid. Il netto dipende dalle tasse di ognuno, quindi non lo diamo. Fonte: Congreso de los Diputados, 1 dicembre 2026.`,
  },
];
