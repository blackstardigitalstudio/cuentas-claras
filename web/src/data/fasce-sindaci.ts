// Fasce demografiche degli stipendi dei sindaci — la domanda vera che fa la gente.
//
// PERCHÉ ESISTE QUESTO FILE: su Google quasi nessuno cerca "quanto guadagna un
// sindaco". Cercano "stipendio sindaco 10.000 abitanti", "5000 abitanti",
// "quanto cobra un alcalde de un pueblo de 500 habitantes". La domanda è sempre
// agganciata alla DIMENSIONE del proprio comune. Qui c'è la tabella di legge per
// rispondere a quella domanda esatta, in tutte e due i paesi.
//
// ⚠️ Tutte le cifre qui dentro vengono dalla legge, non da stime.

// ---------------------------------------------------------------- ITALIA

// L'indennità del sindaco è una percentuale del trattamento dei Presidenti di
// Regione (13.800 € lordi al mese), fissata dalla L. 234/2021 e dal DM Interno
// 30/05/2022, a regime dal 2024.
export const BASE_IT = 13800; // € lordi al mese

export type FasciaIT = {
  pct: number;
  min: number;
  max: number | null;
  label: string;
  nota?: string;
};

export const FASCE_IT: FasciaIT[] = [
  { pct: 16, min: 0, max: 3000, label: "fino a 3.000 abitanti" },
  { pct: 22, min: 3001, max: 5000, label: "da 3.001 a 5.000 abitanti" },
  { pct: 29, min: 5001, max: 10000, label: "da 5.001 a 10.000 abitanti" },
  { pct: 30, min: 10001, max: 30000, label: "da 10.001 a 30.000 abitanti" },
  { pct: 35, min: 30001, max: 50000, label: "da 30.001 a 50.000 abitanti" },
  { pct: 45, min: 50001, max: null, label: "oltre 50.000 abitanti", nota: "Se il comune è capoluogo la percentuale sale: vedi sotto." },
];

export function fasciaPerAbitanti(ab: number): FasciaIT {
  return FASCE_IT.find((f) => ab >= f.min && (f.max === null || ab <= f.max)) || FASCE_IT[FASCE_IT.length - 1];
}

export const lordoMensileIT = (f: FasciaIT) => Math.round((BASE_IT * f.pct) / 100);
export const lordoAnnuoIT = (f: FasciaIT) => lordoMensileIT(f) * 12;

// Sopra i 50.000 abitanti la fascia demografica NON basta: se il comune è
// capoluogo la percentuale sale parecchio (70% provincia, 80% regione, 100%
// città metropolitana). Un comune da 100.000 abitanti è quasi sempre
// capoluogo: dire solo "45%" sarebbe sbagliato. Qui sotto i casi da mostrare
// accanto alla cifra base.
export const RUOLI_IT = [
  { pct: 70, label: "capoluogo di provincia fino a 100.000 abitanti" },
  { pct: 80, label: "capoluogo di provincia oltre 100.000 abitanti, o capoluogo di regione" },
  { pct: 100, label: "sindaco di città metropolitana" },
];

export const serveRuoloIT = (ab: number) => ab >= 50001;

// toLocaleString("it") non mette il punto ai numeri di 4 cifre (è corretto per
// la lingua, ma "2208 €" si legge peggio di "2.208 €" e le fonti ufficiali
// scrivono col punto). Qui lo forziamo sempre.
export function nEu(n: number): string {
  return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}
export const euro = (n: number) => `${nEu(n)} €`;

// IRPEF 2027: tre scaglioni — 23% fino a 28.000 €, 33% da 28.001 a 55.000 €,
// 43% oltre (L. 242/2026, art. 1 c. 29). ⚠️ Vale SOLO per il 2027: ricontrollare a gennaio 2028.
// ⚠️ È un CALCOLO, non un dato ufficiale sul singolo sindaco: non tiene conto
// delle detrazioni (che alzano il netto) né delle addizionali regionali e
// comunali (che lo abbassano, e cambiano da comune a comune). Va sempre
// presentato come stima, con il metodo in chiaro.
export const SCAGLIONI_IRPEF = [
  { fino: 28000, aliquota: 0.23 },
  { fino: 55000, aliquota: 0.33 },
  { fino: Infinity, aliquota: 0.43 },
];

export function irpefLorda(redditoAnnuo: number): number {
  let imposta = 0;
  let precedente = 0;
  for (const s of SCAGLIONI_IRPEF) {
    if (redditoAnnuo <= precedente) break;
    const quota = Math.min(redditoAnnuo, s.fino) - precedente;
    imposta += quota * s.aliquota;
    precedente = s.fino;
  }
  return Math.round(imposta);
}

// ---------------------------------------------------------------- SPAGNA

// Tope massimo annuo che la legge consente a un alcalde, per abitanti.
// Tabella ufficiale 2027 del Ministerio de Hacienda, letta il 26/12/2026: limiti della Ley 31/2022
// (disp. adic. 27ª) aggiornati dai RDL 4/2024, 14/2025 e 37/2026 (+4,5% dal 1/1/2027).
// Prima qui c'erano i valori del 2023, superati del 7,7% già nel 2026.
// ⚠️ A inizio 2027 il governo può aggiungere uno 0,5% (RDL 14/2025, art. 2.2): ricontrollare.
// In TOPE_ANNO sta l'anno da scrivere accanto a ogni cifra.
export const TOPE_ANNO = 2027;
export type TramoES = {
  min: number;
  max: number | null;
  tope: number | null;
  label: string;
  nota?: string;
};

export const TRAMOS_ES: TramoES[] = [
  {
    min: 0,
    max: 999,
    tope: null,
    label: "menos de 1.000 habitantes",
    nota: "En estos municipios el alcalde NO puede tener dedicación exclusiva: como mucho parcial, o solo asistencias por sesión.",
  },
  { min: 1000, max: 5000, tope: 52283.35, label: "de 1.000 a 5.000 habitantes" },
  { min: 5001, max: 10000, tope: 58819.41, label: "de 5.001 a 10.000 habitantes" },
  { min: 10001, max: 20000, tope: 65354.21, label: "de 10.001 a 20.000 habitantes" },
  { min: 20001, max: 50000, tope: 71890.25, label: "de 20.001 a 50.000 habitantes" },
  { min: 50001, max: 75000, tope: 84961.08, label: "de 50.001 a 75.000 habitantes" },
  { min: 75001, max: 150000, tope: 98031.89, label: "de 75.001 a 150.000 habitantes" },
  { min: 150001, max: 300000, tope: 104566.67, label: "de 150.001 a 300.000 habitantes" },
  { min: 300001, max: 500000, tope: 117637.51, label: "de 300.001 a 500.000 habitantes" },
  { min: 500001, max: null, tope: 130708.35, label: "más de 500.000 habitantes" },
];

export function tramoPorHabitantes(hab: number): TramoES {
  return TRAMOS_ES.find((t) => hab >= t.min && (t.max === null || hab <= t.max)) || TRAMOS_ES[TRAMOS_ES.length - 1];
}

// ------------------------------------------------- taglie da generare

// Le dimensioni che la gente digita davvero, lette dai suggerimenti di Google
// ("Ricerche correlate" e "Le persone hanno chiesto anche"), agosto 2026.
export const TAGLIE_IT = [1000, 1500, 2000, 3000, 5000, 7000, 10000, 15000, 20000, 30000, 50000, 100000];
export const TAGLIE_ES = [100, 200, 300, 500, 1000, 1500, 2000, 3000, 5000, 10000, 20000, 50000, 100000];

export const FONTE_IT = {
  name: "Ministero dell'Interno · DM 30/05/2022 (indennità amministratori locali)",
  url: "https://dait.interno.gov.it/documenti/decreto-fl-30-05-2022-all-a.pdf",
};
export const FONTE_IRPEF = {
  name: "Legge 30/12/2026 n. 242 (Bilancio 2027), art. 1 comma 29 · Gazzetta Ufficiale n. 302",
  url: "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:legge:2026-12-30;242",
};
// Nel País Vasco i tetti li fissano gli órganos forales, non lo Stato (Ley 2/2016, art. 31.5).
export const FUENTE_EUSKADI = { name: "BOE · Ley 2/2016 de Instituciones Locales de Euskadi, art. 31.5", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2016-4171" };
export const FUENTE_ES = {
  name: "Ministerio de Hacienda · Cuantías retributivas 2027 (Real Decreto-ley 37/2026)",
  url: "https://www.sepg.pap.hacienda.gob.es/sitios/sepg/es-ES/CostesPersonal/EstadisticasInformes/Documents/A%c3%91O%202027/Cuant%c3%adas%20retributivas%202027.pdf",
};
