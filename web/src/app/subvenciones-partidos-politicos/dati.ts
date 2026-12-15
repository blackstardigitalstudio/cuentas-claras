// Soldi pubblici ai partiti, Spagna e Italia — SOLO cifre ufficiali, con la fonte.
//
// ⚠️ PAGINA SENSIBILE (AGENTS.md §3-bis: il sito ha scelto di non entrare sul terreno
// politico). Regole di questa pagina: tabelle INTERE in ordine di euro, etichette come
// nella fonte, nessun commento, nessun aggettivo, nessun colore per partito.
// Approvata da Matteo il 15/12/2026 («pubblica tutto»): le regole qui sopra restano.
//
// 🇪🇸 Ministerio del Interior, Dirección General de Política Interior: una resolución
//    ogni trimestre sul BOE (LO 8/2007, art. 3.9). Programa 924M, concepto 485.01
//    «Financiación a Partidos Políticos». Si paga in 12 rate mensili. Va solo ai partiti
//    con seggi al Congreso: 1/3 secondo i seggi, 2/3 secondo i voti (LO 8/2007, art. 3.2).
//    Controllato a mano sui 4 PDF del 2025 e sul 3° trimestre 2026 (15/12/2026):
//    1°, 2° e 3° trimestre 2025 = 13.176.035,01 € ciascuno; 4° = 13.176.034,97 €.
//    Somma nostra dei 4 BOE = 52.704.140,00 €.
// 🇮🇹 MEF, Dipartimento delle Finanze, «Due per mille IRPEF ai partiti politici»,
//    dichiarazioni 2025 (redditi 2024): ultimo anno pubblicato al 15/12/2026.
//    TODO aggiornare a gennaio 2027 con le dichiarazioni 2026 (non ancora uscite).

import type { Fonte } from "@/lib/jsonld";

// ── Fonti (locali: FONTI in lib/jsonld.ts non le ha ancora) ────────────────────────
export const FUENTES = {
  boeQ1_2025: { name: "BOE-A-2025-7942 · Subvenciones de funcionamiento a partidos, 1er trimestre 2025", url: "https://www.boe.es/boe/dias/2025/04/18/pdfs/BOE-A-2025-7942.pdf" },
  boeQ2_2025: { name: "BOE-A-2025-13293 · Subvenciones de funcionamiento a partidos, 2º trimestre 2025", url: "https://www.boe.es/boe/dias/2025/06/30/pdfs/BOE-A-2025-13293.pdf" },
  boeQ3_2025: { name: "BOE-A-2025-20240 · Subvenciones de funcionamiento a partidos, 3er trimestre 2025", url: "https://www.boe.es/boe/dias/2025/10/10/pdfs/BOE-A-2025-20240.pdf" },
  boeQ4_2025: { name: "BOE-A-2026-1645 · Subvenciones de funcionamiento a partidos, 4º trimestre 2025 (Resolución de 9/01/2026)", url: "https://www.boe.es/boe/dias/2026/01/23/pdfs/BOE-A-2026-1645.pdf" },
  boeQ3_2026: { name: "BOE-A-2026-21209 · Subvenciones de funcionamiento a partidos, 3er trimestre 2026", url: "https://www.boe.es/boe/dias/2026/10/12/pdfs/BOE-A-2026-21209.pdf" },
  boeSeg_Q3_2026: { name: "BOE-A-2026-21210 · Subvenciones para gastos de seguridad, 3er trimestre 2026", url: "https://www.boe.es/boe/dias/2026/10/12/pdfs/BOE-A-2026-21210.pdf" },
  lo8_2007: { name: "Ley Orgánica 8/2007, sobre financiación de los partidos políticos (art. 3)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2007-13022" },
  rd809_2026: { name: "Real Decreto 809/2026 (BOE-A-2026-20977)", url: "https://www.boe.es/boe/dias/2026/10/09/pdfs/BOE-A-2026-20977.pdf" },
  rd852_2026: { name: "Real Decreto 852/2026 (BOE-A-2026-22082)", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-22082" },
  mef2xmille: { name: "MEF · Dipartimento delle Finanze · Due per mille IRPEF ai partiti, dichiarazioni 2025 (redditi 2024)", url: "https://www1.finanze.gov.it/finanze/2xmille/public/index.php?tree=2025AADUEXM0101" },
  dl149_2013: { name: "D.L. 28/12/2013 n. 149, convertito dalla legge 21/02/2014 n. 13", url: "https://www.normattiva.it/eli/id/2013/12/28/13G00194/ORIGINAL" },
} satisfies Record<string, Fonte>;

// ── Spagna ─────────────────────────────────────────────────────────────────────────
// Importi in CENTESIMI (interi): così le somme sono esatte, senza errori di virgola.
const Q1_Q3_2025_CENT = 1317603501; // 13.176.035,01 € (BOE-A-2025-7942, -13293, -20240)
const Q4_2025_CENT = 1317603497; // 13.176.034,97 € (BOE-A-2026-1645)
export const SUB_FUNC_2025 = (Q1_Q3_2025_CENT * 3 + Q4_2025_CENT) / 100; // 52.704.140,00 €
export const SUB_TRIM_2026 = Q1_Q3_2025_CENT / 100; // 1°-3° trimestre 2026, stessa cifra (BOE-A-2026-8397, -15282, -21209)

// Sicurezza: voce diversa (concepto 484). 676.550,04 € a trimestre: 3° trim. 2025
// (BOE-A-2025-20241) e 1°-3° trim. 2026 (BOE-A-2026-8348, -15283, -21210, quest'ultimo
// sommato a mano: torna). L'annuo ×4 è un calcolo NOSTRO, e lo diciamo.
export const SEGURIDAD_TRIM = 676550.04;
export const SEGURIDAD_ANNO_STIMA = Math.round(SEGURIDAD_TRIM * 4 * 100) / 100; // 2.706.200,16 €

// 4° trimestre 2025, Resolución de 9/01/2026 (BOE-A-2026-1645): la tabella INTERA.
// Etichette come nel BOE (in minuscolo leggibile); `coal` = riga dentro «COALICIÓN SUMAR».
// `sigla` solo dove è d'uso comune: aiuta chi cerca «PP» o «PSOE».
export type FilaEs = { nombre: string; sigla?: string; coal?: true; cent: number };
const TRIM_Q4_2025_RAW: FilaEs[] = [
  { nombre: "Partido Popular", sigla: "PP", cent: 472092134 },
  { nombre: "Partido Socialista Obrero Español", sigla: "PSOE", cent: 370774566 },
  { nombre: "VOX", cent: 153854596 },
  { nombre: "Movimiento Sumar", coal: true, cent: 36144671 },
  { nombre: "Podemos", coal: true, cent: 34707768 },
  { nombre: "Izquierda Unida", sigla: "IU", coal: true, cent: 28671639 },
  { nombre: "Catalunya en Comú", coal: true, cent: 27132421 },
  { nombre: "Más Madrid", coal: true, cent: 10892802 },
  { nombre: "Compromís", coal: true, cent: 7545164 },
  { nombre: "Verdes Equo", coal: true, cent: 2259020 },
  { nombre: "Drago Canarias", coal: true, cent: 1249933 },
  { nombre: "Alianza Verde", coal: true, cent: 1249933 },
  { nombre: "Més per Mallorca", coal: true, cent: 1049988 },
  { nombre: "Partit dels Socialistes de Catalunya", sigla: "PSC", cent: 68766141 },
  { nombre: "Esquerra Republicana de Catalunya", sigla: "ERC", cent: 25925422 },
  { nombre: "Junts", cent: 23328904 },
  { nombre: "Euskal Herria Bildu", sigla: "EH Bildu", cent: 19856059 },
  { nombre: "Partido Nacionalista Vasco", sigla: "PNV", cent: 16473698 },
  { nombre: "Bloque Nacionalista Galego", sigla: "BNG", cent: 6919182 },
  { nombre: "Coalición Canaria", cent: 5534990 },
  { nombre: "Unión del Pueblo Navarro", sigla: "UPN", cent: 3174466 },
];

// Controllo: la tabella deve tornare al centesimo col totale del trimestre.
// Se non torna, il build si ferma: meglio niente pagina che una pagina sbagliata.
const sommaEs = TRIM_Q4_2025_RAW.reduce((s, r) => s + r.cent, 0);
if (sommaEs !== Q4_2025_CENT) {
  throw new Error(`[subvenciones-partidos] La tabla del 4º trimestre 2025 suma ${sommaEs} céntimos y no ${Q4_2025_CENT}: revisar con el BOE.`);
}
// In ordine di euro (sort stabile: a parità resta l'ordine del BOE).
export const TRIM_Q4_2025 = [...TRIM_Q4_2025_RAW].sort((a, b) => b.cent - a.cent).map((r) => ({ ...r, euros: r.cent / 100 }));
export const TRIM_Q4_2025_TOT = Q4_2025_CENT / 100;
export const N_FORMACIONES_ES = TRIM_Q4_2025.length;

// ── Italia ─────────────────────────────────────────────────────────────────────────
// MEF, dichiarazioni 2025 (redditi 2024). Etichette come nella tabella MEF.
// Le due Leghe sono due soggetti diversi: non si sommano.
export const DUEXMILLE_TOT = 32584199; // € (totale MEF)
export const DUEXMILLE_SCELTE = 2216663; // scelte valide
export const DUEXMILLE_PCT = "5,21%"; // delle persone che pagano l'IRPEF
export const CONTRIBUENTI = 42570078; // dato provvisorio MEF, anno d'imposta 2023
export const UNO_SU = Math.round(CONTRIBUENTI / DUEXMILLE_SCELTE); // 19

export type FilaIt = { nome: string; scelte: number; euro: number };
const DUEXMILLE_RAW: FilaIt[] = [
  { nome: "Partito Democratico", scelte: 632803, euro: 10570887 },
  { nome: "Fratelli d'Italia - Alleanza Nazionale", scelte: 435855, euro: 6617862 },
  { nome: "Movimento Cinque Stelle", scelte: 272880, euro: 3171153 },
  { nome: "Sinistra Italiana", scelte: 132020, euro: 1687770 },
  { nome: "Europa Verde-Verdi", scelte: 139503, euro: 1548109 },
  { nome: "Azione", scelte: 66275, euro: 1515658 },
  { nome: "Lega per Salvini Premier", scelte: 87027, euro: 1142468 },
  { nome: "Italia Viva", scelte: 55313, euro: 1135652 },
  { nome: "Più Europa", scelte: 71559, euro: 1028437 },
  { nome: "Movimento politico Forza Italia", scelte: 44617, euro: 788656 },
  { nome: "Radicali Italiani", scelte: 31458, euro: 490126 },
  { nome: "Lega Nord per l'Indipendenza della Padania", scelte: 39887, euro: 486655 },
  { nome: "Sudtiroler Volkspartei", scelte: 24112, euro: 455240 },
  { nome: "Possibile", scelte: 27141, euro: 305967 },
  { nome: "Sud chiama Nord", scelte: 40208, euro: 244410 },
  { nome: "Centro Democratico", scelte: 18098, euro: 234884 },
  { nome: "Partito Socialista Italiano", scelte: 19449, euro: 222850 },
  { nome: "Noi Moderati", scelte: 13741, euro: 195990 },
  { nome: "Unione Sudamericana Emigrati Italiani", scelte: 14280, euro: 138376 },
  { nome: "Movimento Associativo Italiani all'Estero - MAIE", scelte: 7793, euro: 86609 },
  { nome: "Union Valdotaine", scelte: 6062, euro: 79274 },
  { nome: "Stella Alpina", scelte: 7236, euro: 73975 },
  { nome: "Volt Italia", scelte: 6157, euro: 71746 },
  { nome: "Italia dei Valori", scelte: 5176, euro: 71327 },
  { nome: "Partito Autonomista Trentino Tirolese", scelte: 4769, euro: 56774 },
  { nome: "Democrazia Solidale - DemoS", scelte: 3446, euro: 53927 },
  { nome: "Democrazia Cristiana con Rotondi", scelte: 2956, euro: 36022 },
  { nome: "Campobase", scelte: 2551, euro: 30842 },
  { nome: "Coraggio Italia", scelte: 2966, euro: 30067 },
  { nome: "L'Italia c'è!", scelte: 1325, euro: 12487 },
];

// Controlli. Le scelte tornano esatte. Gli euro possono scostarsi di qualche euro:
// lo dice il MEF stesso («il totale può non corrispondere … a causa di arrotondamenti»).
// Oggi la somma fa 32.584.200 contro 32.584.199.
const sommaScelte = DUEXMILLE_RAW.reduce((s, r) => s + r.scelte, 0);
const sommaEuro = DUEXMILLE_RAW.reduce((s, r) => s + r.euro, 0);
if (sommaScelte !== DUEXMILLE_SCELTE || Math.abs(sommaEuro - DUEXMILLE_TOT) > DUEXMILLE_RAW.length) {
  throw new Error(`[due-per-mille] Tabella MEF non torna: scelte ${sommaScelte}/${DUEXMILLE_SCELTE}, euro ${sommaEuro}/${DUEXMILLE_TOT}.`);
}
export const DUEXMILLE = [...DUEXMILLE_RAW].sort((a, b) => b.euro - a.euro);
export const N_PARTITI_IT = DUEXMILLE.length; // 30

// ── Formati ────────────────────────────────────────────────────────────────────────
// "de-DE" per lo spagnolo: punto delle migliaia anche a 4 cifre (1.529), come in Spagna.
export const numEs = (n: number, dec = 0) => n.toLocaleString("de-DE", { minimumFractionDigits: dec, maximumFractionDigits: dec });
export const numIt = (n: number, dec = 0) => n.toLocaleString("it-IT", { minimumFractionDigits: dec, maximumFractionDigits: dec });

export const ES_MLN = numEs(SUB_FUNC_2025 / 1e6, 1); // "52,7"
export const ES_TRIM_MLN = numEs(TRIM_Q4_2025_TOT / 1e6, 1); // "13,2"
export const IT_MLN = numIt(DUEXMILLE_TOT / 1e6, 1); // "32,6"

// ── Title e description ───────────────────────────────────────────────────────────
// Formula: numero + domanda aperta (AGENTS.md §2-ter). Il layout aggiunge " · Cuentas Claras".
export const TITLE_ES = `Subvenciones a partidos: ${ES_MLN} M€, ¿a quién?`;
export const DESC_ES = `El Estado dio ${ES_MLN} millones a los partidos con escaño en 2025, en cuotas cada trimestre. La tabla completa del BOE, partido a partido, sin comentarios.`;
export const TITLE_IT = "2 per mille ai partiti: chi prende di più?";
export const DESC_IT = `${IT_MLN} milioni dal 2 per mille nel 2025, scelti da circa 1 contribuente su ${UNO_SU}. La tabella completa del MEF, partito per partito. E in Spagna?`;

// ── Risposta in alto (quella che Google e i motori con l'AI citano) ─────────────────
export const RISPOSTA_ES = `En 2025 el Estado pagó ${numEs(SUB_FUNC_2025, 2)} € a los partidos con escaño en el Congreso para sus gastos de funcionamiento: unos ${ES_MLN} millones. Se reparte según escaños y votos, y se cobra cada mes. Abajo tienes la tabla completa de un trimestre, tal como sale en el BOE.`;
export const RISPOSTA_IT = `Nel 2025 il 2 per mille ha portato ai partiti ${numIt(DUEXMILLE_TOT)} €: circa ${IT_MLN} milioni. L'hanno scelto ${numIt(DUEXMILLE_SCELTE)} persone, circa 1 contribuente su ${UNO_SU}. Sotto trovi la tabella completa del MEF, partito per partito.`;

// ── FAQ: la pagina le mostra e il JSON-LD le ripete parola per parola ──────────────
export type Faq = { q: string; a: string };

export const FAQ_ES: Faq[] = [
  {
    q: "¿Cuánto dinero reciben los partidos políticos en España?",
    a: `En 2025, ${numEs(SUB_FUNC_2025, 2)} € para sus gastos de funcionamiento: unos ${ES_MLN} millones de euros. Lo paga el Ministerio del Interior a los partidos con escaño en el Congreso, en ${ES_TRIM_MLN} millones cada trimestre. Es la suma de las cuatro resoluciones publicadas en el BOE.`,
  },
  {
    q: "¿Cómo se reparte el dinero entre los partidos?",
    a: "Según los escaños y los votos de las últimas elecciones al Congreso. La ley parte el dinero en tres trozos iguales: uno va por escaños y los otros dos por votos. Cada partido cobra una cuota al mes.",
  },
  {
    q: "¿Cuánto recibió cada partido en el último trimestre de 2025?",
    a: `Está en la tabla de esta página, completa y ordenada por euros: ${N_FORMACIONES_ES} formaciones y ${numEs(TRIM_Q4_2025_TOT, 2)} € en total. Es la Resolución de 9 de enero de 2026 (BOE-A-2026-1645). El año entero son cuatro trimestres parecidos.`,
  },
  {
    q: "¿Hay más dinero aparte?",
    a: `Sí. Hay otra partida para gastos de seguridad: ${numEs(SEGURIDAD_TRIM, 2)} € cada trimestre en 2026, unos ${numEs(Math.round(SEGURIDAD_ANNO_STIMA / 1e5) / 10, 1)} millones al año si sigue igual (cálculo nuestro). Y cuando hay elecciones, los partidos cobran además subvenciones por los gastos electorales, según votos y escaños.`,
  },
  {
    q: "¿Cambiará después de las elecciones del 29 de noviembre?",
    a: "Sí. El reparto se hace con los escaños y los votos de las últimas elecciones al Congreso. Con las del 29 de noviembre de 2026 cambiarán las cuotas de cada partido. Lo veremos en las próximas resoluciones del BOE.",
  },
  {
    q: "¿Y en Italia?",
    a: `En Italia un decreto-ley de finales de 2013 quitó los reembolsos electorales y el dinero público directo a los partidos. Ahora existe el 2 por mil: una casilla de la declaración de la renta. En las declaraciones de 2025 sumó ${IT_MLN} millones de euros, elegidos por más o menos 1 de cada ${UNO_SU} contribuyentes.`,
  },
];

export const FAQ_IT: Faq[] = [
  {
    q: "Cos'è il 2 per mille ai partiti e quanto vale?",
    a: `È una casella della dichiarazione dei redditi. Se firmi, il 2 per mille della tua IRPEF va al partito che scegli. Nelle dichiarazioni del 2025 (redditi 2024) ha portato ai partiti ${numIt(DUEXMILLE_TOT)} €, circa ${IT_MLN} milioni.`,
  },
  {
    q: "Quante persone danno il 2 per mille ai partiti?",
    a: `${numIt(DUEXMILLE_SCELTE)} scelte valide su ${numIt(CONTRIBUENTI)} contribuenti: il ${DUEXMILLE_PCT}, circa 1 su ${UNO_SU}. Il numero dei contribuenti è un dato provvisorio del MEF.`,
  },
  {
    q: "Quale partito prende più soldi dal 2 per mille?",
    a: `Lo trovi nella tabella di questa pagina: tutti i ${N_PARTITI_IT} partiti ammessi, in ordine di euro, con il numero di scelte. Euro e scelte non vanno di pari passo: ogni firma vale il 2 per mille dell'IRPEF di chi la mette.`,
  },
  {
    q: "Esiste ancora il finanziamento pubblico ai partiti?",
    a: "Non come prima. Il decreto-legge 149 del 28 dicembre 2013, diventato legge 13 del 2014, ha abolito i rimborsi elettorali e i contributi pubblici diretti. Al loro posto ci sono il 2 per mille, che scegli tu, e uno sconto sulle tasse per chi dona a un partito.",
  },
  {
    q: "Quando escono i dati del 2026?",
    a: "Le cifre delle dichiarazioni presentate nel 2026 il MEF non le ha ancora pubblicate (al 15 dicembre 2026). Quando escono, aggiorniamo la tabella.",
  },
  {
    q: "E in Spagna quanto ricevono i partiti?",
    a: `Nel 2025 lo Stato spagnolo ha dato ${numIt(SUB_FUNC_2025, 2)} € ai partiti con seggi al Congreso, per le spese di tutti i giorni: circa ${numIt(SUB_FUNC_2025 / 1e6, 1)} milioni. Non lo sceglie chi paga le tasse: si divide per legge secondo seggi e voti.`,
  },
];

export const faqLd = (faq: Faq[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});
