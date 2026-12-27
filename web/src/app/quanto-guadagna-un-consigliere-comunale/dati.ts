// Gettone di presenza dei consiglieri comunali: cifre, fonti e FAQ in un posto solo.
//
// - GETTONE: tabella A del DM 119/2000, già ridotta del 10% (L. 266/2005). Gli importi in
//   euro sono quelli del dossier della Camera, tabella «4. Consiglieri comunali». Il taglio
//   vale ancora: Corte dei conti, Sezione delle autonomie, delibera 3/2025.
// - MASSIMO AL MESE: un quarto dell'indennità massima del sindaco (art. 82 c. 2 TUEL). È un
//   CALCOLO nostro, fatto sulle percentuali di fasce-sindaci.ts: niente numeri copiati a mano.
// - CITTÀ: solo cifre lette sul sito del Comune. I gettoni di Milano, Venezia e Palermo
//   circolano solo sulla stampa: qui non ci sono finché non si trova l'atto ufficiale.
// ⚠️ Mai scrivere nomi di consiglieri: a Torino il link porta alla pagina generale.
import { BASE_IT, RUOLI_IT, fasciaPerAbitanti } from "@/data/fasce-sindaci";
import { FONTI, type Fonte } from "@/lib/jsonld";

/** Data in cui le norme sono state rilette nel testo in vigore. */
export const DATA_CONTROLLO = "2026-12-27";

export const FONTI_C = {
  tuel82: { name: "Normattiva · D.Lgs. 267/2000, art. 82", url: "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2000-08-18;267~art82" },
  camera: { name: "Camera dei deputati · dossier con la tabella dei gettoni (2007)", url: "https://documenti.camera.it/leg15/dossier/testi/ac0247a.htm" },
  dm119: { name: "Gazzetta Ufficiale n. 110 del 13/05/2000 · DM 119/2000, tabella A", url: "https://www.gazzettaufficiale.it/eli/gu/2000/05/13/110/sg/pdf" },
  corteConti: { name: "Corte dei conti · Sezione delle autonomie, delibera 3/2025", url: "https://www.corteconti.it/Download?id=94f8f2a5-e1c7-4294-bb46-205cb3dacb94" },
  corteLazio: { name: "Corte dei conti · Sezione Lazio, delibera 127/2024", url: "https://cal.regione.lazio.it/app/uploads/faq/2025/Del-n-127-2024-QMIG-Comune-di-SantApollinare_signed_signed_signed_Marcato_Marcato-1.pdf" },
  indennita: { name: "Camera dei deputati · Enti locali, indennità dei sindaci", url: "https://temi.camera.it/leg19DIL/temi/19_enti-locali" },
  roma2025: { name: "Roma Capitale · importi lordi, luglio-settembre 2025", url: "https://www.comune.roma.it/web-resources/cms/documents/CONSIGLIERI_GETTONI_PRESENZA_3_Trimestre_2025_131025.pdf" },
  roma2024: { name: "Roma Capitale · importi lordi, ottobre-dicembre 2024", url: "https://www.comune.roma.it/web-resources/cms/documents/CONSIGLIERI_GETTONI_PRESENZA_4_Trimestre_2024_Gettoni_presenza_230125.pdf" },
  torino: { name: "Città di Torino · Gettoni di presenza, novembre 2026", url: "https://servizi.comune.torino.it/consiglio/prg/web/gettoni.php" },
  siracusa: { name: "Comune di Siracusa, 3/09/2025", url: "https://www.comune.siracusa.it/novita/trattenute-ai-consiglieri-comunali-da-subito-recupero-delle-somme-non-dovute" },
} satisfies Record<string, Fonte>;

export const FONTI_LD: Fonte[] = [
  FONTI_C.tuel82, FONTI_C.dm119, FONTI_C.camera, FONTI_C.corteConti, FONTI.dmInterno, FONTI_C.roma2025, FONTI_C.torino,
];

/** Euro con due decimali e il punto delle migliaia: 1000.5 → «1.000,50 €». */
export function eur2(n: number): string {
  const [intero, dec] = n.toFixed(2).split(".");
  return `${intero.replace(/\B(?=(\d{3})+(?!\d))/g, ".")},${dec} €`;
}

const unQuarto = (pct: number) => (BASE_IT * pct) / 100 / 4;
const massimoPer = (abitanti: number) => unQuarto(fasciaPerAbitanti(abitanti).pct);

// Gettone lordo a seduta, per fascia di abitanti.
export const GETTONE = { finoA1000: 15.34, finoA10000: 16.27, finoA30000: 19.99, finoA250000: 32.54, finoA500000: 53.45, oltre500000: 92.96 };

// Capoluoghi e città metropolitane: conta il tipo di città, non solo gli abitanti.
const [capPiccolo, capGrande, metropoli] = RUOLI_IT.map((r) => unQuarto(r.pct));
export const MASSIMI_CITTA = { capPiccolo, capGrande, metropoli };

export type Riga = { ab: string; gettone: number; massimi: number[]; nota?: boolean };
export const RIGHE: Riga[] = [
  { ab: "fino a 1.000", gettone: GETTONE.finoA1000, massimi: [massimoPer(1000)] },
  { ab: "1.001-3.000", gettone: GETTONE.finoA10000, massimi: [massimoPer(3000)] },
  { ab: "3.001-5.000", gettone: GETTONE.finoA10000, massimi: [massimoPer(5000)] },
  { ab: "5.001-10.000", gettone: GETTONE.finoA10000, massimi: [massimoPer(10000)] },
  { ab: "10.001-30.000", gettone: GETTONE.finoA30000, massimi: [massimoPer(30000)] },
  { ab: "30.001-50.000", gettone: GETTONE.finoA250000, massimi: [massimoPer(50000)] },
  { ab: "50.001-250.000", gettone: GETTONE.finoA250000, massimi: [massimoPer(100000)], nota: true },
  { ab: "250.001-500.000", gettone: GETTONE.finoA500000, massimi: [capGrande, metropoli], nota: true },
  { ab: "oltre 500.000", gettone: GETTONE.oltre500000, massimi: [metropoli], nota: true },
];

// Esempi: il numero di sedute è un'ipotesi nostra, e in pagina lo diciamo.
export const ESEMPIO = {
  mille: { sedute: 3, totale: 3 * GETTONE.finoA1000 },
  diecimila: { sedute: 5, totale: 5 * GETTONE.finoA10000 },
  sopraDiecimila: { sedute: 5, totale: 5 * GETTONE.finoA30000 },
  sedutePerIlMassimo: Math.ceil(massimoPer(10000) / GETTONE.finoA10000),
  massimoDiecimila: massimoPer(10000),
};

export const ROMA = { pieno: 6210, meta: 3105 };
// Torino: 3.262,95 € per 27 sedute (giugno 2024). La pagina del Comune non scrive il gettone.
export const TORINO = { importo: 3262.95, sedute: 27, gettone: 3262.95 / 27 };

export type Citta = { nome: string; cifra: string; sotto: string; testo: string; fonte?: Fonte };
const nonTrovato = "Quanto paga davvero il Comune non l'abbiamo trovato in un documento ufficiale.";
export const CITTA: Citta[] = [
  { nome: "Roma", cifra: eur2(ROMA.pieno), sotto: "al mese, cifra piena", testo: `Niente gettone da giugno 2023: c'è un'indennità al mese. Qualche mese è più bassa, e alcuni consiglieri ne prendono la metà, ${eur2(ROMA.meta)}. Dati di luglio-settembre 2025.`, fonte: FONTI_C.roma2025 },
  { nome: "Torino", cifra: eur2(TORINO.gettone), sotto: "a seduta (conto nostro)", testo: `Il Comune pubblica quanto paga e per quante sedute: noi abbiamo diviso. A novembre 2026 un consigliere con 29 sedute pagate ha preso ${eur2(metropoli)}, cioè il massimo.`, fonte: FONTI_C.torino },
  { nome: "Milano", cifra: eur2(GETTONE.oltre500000), sotto: "a seduta, tabella nazionale", testo: `Massimo al mese: ${eur2(metropoli)}. ${nonTrovato}` },
  { nome: "Napoli", cifra: eur2(GETTONE.oltre500000), sotto: "a seduta, tabella nazionale", testo: `Massimo al mese: ${eur2(metropoli)}. ${nonTrovato}` },
  { nome: "Bologna", cifra: eur2(GETTONE.finoA500000), sotto: "a seduta, tabella nazionale", testo: `Massimo al mese: ${eur2(metropoli)}. ${nonTrovato}` },
  { nome: "Venezia", cifra: eur2(metropoli), sotto: "il massimo al mese", testo: `È una città metropolitana, quindi il massimo è quello più alto. ${nonTrovato}` },
  { nome: "Palermo", cifra: "Non c'è", sotto: "una cifra ufficiale trovata", testo: "La Sicilia è una regione a statuto speciale e può avere regole sue. Finché non troviamo il documento del Comune, non scriviamo numeri." },
];

export const TITOLO = "Quanto guadagna un consigliere comunale al mese: tabella";
export const DESCRIZIONE =
  "Piccolo comune o grande città? Cerca il tuo nella tabella: quanto vale il gettone di presenza, il massimo al mese per legge e i casi di Roma e Torino.";

// Un solo array: lo usano le FAQ visibili e il JSON-LD.
export const FAQ: { q: string; a: string }[] = [
  {
    q: "Quanto guadagna un consigliere comunale al mese?",
    a: `Dipende da quante volte va in consiglio o in commissione. Quasi ovunque non ha uno stipendio: prende un gettone per ogni seduta, da ${eur2(GETTONE.finoA1000)} lordi nei paesi fino a 1.000 abitanti a ${eur2(GETTONE.oltre500000)} nelle città sopra i 500.000. C'è anche un massimo al mese: da ${eur2(massimoPer(1000))} nei comuni più piccoli a ${eur2(metropoli)} nelle città metropolitane. Roma è un caso a parte: lì la cifra piena è di ${eur2(ROMA.pieno)} al mese.`,
  },
  {
    q: "Quanto guadagna un consigliere comunale in un piccolo comune?",
    a: `Poco. Fino a 1.000 abitanti il gettone è di ${eur2(GETTONE.finoA1000)} lordi. Con ${ESEMPIO.mille.sedute} sedute in un mese fanno ${eur2(ESEMPIO.mille.totale)}. Da 1.001 a 10.000 abitanti il gettone è di ${eur2(GETTONE.finoA10000)}. Se in un mese non ci sono sedute, non prende niente.`,
  },
  {
    q: "Qual è lo stipendio di un consigliere comunale con 10.000 abitanti?",
    a: `Fino a 10.000 abitanti il gettone è di ${eur2(GETTONE.finoA10000)} lordi: con ${ESEMPIO.diecimila.sedute} sedute sono ${eur2(ESEMPIO.diecimila.totale)} al mese. Da 10.001 abitanti sale a ${eur2(GETTONE.finoA30000)}: con ${ESEMPIO.sopraDiecimila.sedute} sedute sono ${eur2(ESEMPIO.sopraDiecimila.totale)}.`,
  },
  {
    q: "Quanto vale il gettone di presenza di un consigliere comunale nel 2026?",
    a: `Da ${eur2(GETTONE.finoA1000)} a ${eur2(GETTONE.oltre500000)} lordi a seduta, secondo gli abitanti. La tabella è del 2000 e gli importi sono già tagliati del 10%. A gennaio 2025 la Corte dei conti ha confermato che quel taglio vale ancora. Qualche comune paga un importo diverso, se era già così nel giugno 2008.`,
  },
  {
    q: "Quanto guadagna un consigliere comunale a Roma?",
    a: `${eur2(ROMA.pieno)} lordi al mese, la cifra piena. Roma è un caso a parte: da giugno 2023 non paga più a gettone. Alcuni consiglieri risultano a ${eur2(ROMA.meta)}, la metà, e in qualche mese l'importo è più basso. Sono i pagamenti pubblicati da Roma Capitale per luglio, agosto e settembre 2025.`,
  },
  {
    q: "Chi decide quanto vale il gettone?",
    a: "L'importo di base lo decide lo Stato, secondo gli abitanti. Alcuni comuni, per esempio quelli turistici, potevano aggiungere qualche punto in percentuale. Dal 2008 gli aumenti sono bloccati. Nelle regioni a statuto speciale le regole possono essere diverse.",
  },
  {
    q: "E il sindaco e gli assessori?",
    a: "Loro prendono una cifra fissa ogni mese, decisa per legge in base agli abitanti. Il massimo del consigliere parte proprio da lì: è un quarto di quello che può prendere il sindaco.",
  },
];
