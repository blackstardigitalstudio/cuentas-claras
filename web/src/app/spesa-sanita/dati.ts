// La sanità pubblica, Spagna e Italia. Cifre rilette nei PDF ufficiali il 27/12/2026.
//
// REGOLE per non confondere i conti:
// · Spagna, EGSP 2024 = spesa pubblica (101.739 M€). È la serie giusta per le comunità.
// · Spagna, SCS 2024 = metodo internazionale, pubblico + privato (150.941 M€). Conta anche
//   le cure di lunga durata: il suo «pubblico» (109.476) NON si mescola con 101.739.
// · Italia, MEF = 141.539 milioni nel 2025 (speso) e 148.836 nel 2026 (previsto).
// · Italia, Istat = conti della sanità col metodo internazionale: 140,8 miliardi nel 2025.
//   È questo che si confronta con lo SCS spagnolo, non con l'EGSP.
// · Italia, tabella per regione (Ragioneria) = bilanci di Asl e ospedali: 143.449,5 milioni.
// · Il 6,4% non attribuito alle comunità e il 6,4% del PIL sono due cose diverse.
// NON usare: il dato 2025 spagnolo (non è uscito), il Fondo Sanitario 143,1 miliardi e il
// confronto 73% / 80% UE (non riletti sul documento ufficiale).

import type { Fonte } from "@/lib/jsonld";

export const FUENTES = {
  egsp: { name: "Ministerio de Sanidad · Estadística de Gasto Sanitario Público 2024", url: "https://www.sanidad.gob.es/estadEstudios/estadisticas/inforRecopilaciones/gastoSanitario2005/tablasEstEGSP/Principales_resultados.pdf" },
  scs: { name: "Ministerio de Sanidad · Sistema de Cuentas de Salud 2024", url: "https://www.sanidad.gob.es/estadEstudios/estadisticas/sisInfSanSNS/SistInfoSanitaria/SCS_Principales_resultados_2024.pdf" },
  dpfp: { name: "MEF · Documento programmatico di finanza pubblica 2026", url: "https://www.dt.mef.gov.it/export/sites/sitodt/modules/documenti_it/analisi_progammazione/documenti_programmatici/doc_prog_fp_2026/DPFP26.pdf" },
  rgs: { name: "Ragioneria Generale dello Stato · Monitoraggio della spesa sanitaria, rapporto n. 13", url: "https://www.rgs.mef.gov.it/_Documenti/VERSIONE-I/Attivit--i/Spesa-soci/Attivit-monitoraggio-RGS/2026/IMDSS-RS2026.pdf" },
  istat: { name: "Istat · Audizione alla Camera del 7 luglio 2026", url: "https://www.istat.it/wp-content/uploads/2026/07/Istat-Audizione-Commissione-Affari-Sociali_07-luglio-2026.pdf" },
} satisfies Record<string, Fonte>;

// Numeri scritti a mano (non Intl): server e browser danno la stessa stringa e
// anche i numeri di quattro cifre hanno il punto (2.084, non 2084).
export function num(n: number, dec = 0) {
  const [i, d] = n.toFixed(dec).split(".");
  return i.replace(/\B(?=(\d{3})+(?!\d))/g, ".") + (d ? `,${d}` : "");
}

// 🇪🇸 EGSP 2024
export const ES = { total: 101739, pc: 2084, pib: 6.4 };
export type Comunidad = { n: string; pc: number; tot: number; pib: number };
export const COMUNIDADES: Comunidad[] = [
  { n: "País Vasco", pc: 2332, tot: 5212, pib: 5.7 },
  { n: "Asturias", pc: 2322, tot: 2347, pib: 7.8 },
  { n: "Extremadura", pc: 2246, tot: 2365, pib: 8.9 },
  { n: "Cantabria", pc: 2242, tot: 1326, pib: 7.5 },
  { n: "Castilla y León", pc: 2218, tot: 5306, pib: 7.2 },
  { n: "Aragón", pc: 2190, tot: 2971, pib: 6.0 },
  { n: "Navarra", pc: 2156, tot: 1467, pib: 5.5 },
  { n: "Murcia", pc: 2155, tot: 3398, pib: 8.0 },
  { n: "Galicia", pc: 2071, tot: 5603, pib: 6.8 },
  { n: "Cataluña", pc: 2061, tot: 16611, pib: 5.5 },
  { n: "Canarias", pc: 2036, tot: 4574, pib: 7.9 },
  { n: "Castilla-La Mancha", pc: 1957, tot: 4136, pib: 7.4 },
  { n: "Illes Balears", pc: 1956, tot: 2428, pib: 5.4 },
  { n: "La Rioja", pc: 1878, tot: 611, pib: 5.5 },
  { n: "Comunitat Valenciana", pc: 1867, tot: 10017, pib: 6.8 },
  { n: "Madrid", pc: 1779, tot: 12535, pib: 4.0 },
  { n: "Andalucía", pc: 1658, tot: 14337, pib: 6.8 },
];
export const COMUNIDADES_TOTAL = { pc: 1958, tot: 95243, pib: 6.0 };

export const ES_FUNCIONES = [
  { n: "Hospitales y especialistas", v: 63136 },
  { n: "Farmacia", v: 14684 },
  { n: "Centros de salud y médico de cabecera", v: 14627 },
  { n: "Inversiones", v: 3198 },
  { n: "Servicios colectivos de salud", v: 2895 },
  { n: "Traslados, prótesis y aparatos", v: 1841 },
  { n: "Salud pública", v: 1357 },
];
export const ES_SUELDOS = { v: 45564, pct: 44.8 };

export const ES_SERIE = [
  { y: 2020, tot: 83634, pc: 1766, pib: 7.4 },
  { y: 2021, tot: 87936, pc: 1857, pib: 7.1 },
  { y: 2022, tot: 91958, pc: 1925, pib: 6.7 },
  { y: 2023, tot: 97632, pc: 2020, pib: 6.5 },
  { y: 2024, tot: 101739, pc: 2084, pib: 6.4 },
];

// 🇪🇸 SCS 2024, metodo internazionale (pubblico + privato)
export const ES_SCS = { privado: 41465, pctPrivado: 27.5, pctPublico: 72.5, pcTotal: 3092, sube: 10.2 };

// 🇮🇹 MEF, milioni di euro. Il 2025 è speso, gli altri anni sono previsioni.
export const IT_SERIE = [
  { y: 2025, tot: 141539, pil: 6.2 },
  { y: 2026, tot: 148836, pil: 6.4 },
  { y: 2027, tot: 151668, pil: 6.3 },
  { y: 2028, tot: 155647, pil: 6.3 },
  { y: 2029, tot: 160035, pil: 6.3 },
];
// 🇮🇹 Istat 2025, euro a testa e quote
export const IT_PC = { totale: 3225, pubblico: 2388, famiglie: 719, assicurazioni: 118, pctPubblico: 74.1 };

// 🇮🇹 Ragioneria, Tab. 1.3: spesa corrente 2025 di Asl e ospedali, milioni di euro
export const REGIONI = [
  { n: "Lombardia", v: 24247.2 },
  { n: "Lazio", v: 13180.4 },
  { n: "Campania", v: 12650.7 },
  { n: "Veneto", v: 11731.5 },
  { n: "Emilia-Romagna", v: 11641.9 },
  { n: "Sicilia", v: 11212.7 },
  { n: "Piemonte", v: 10305.5 },
  { n: "Puglia", v: 9221.5 },
  { n: "Toscana", v: 9121.8 },
  { n: "Sardegna", v: 4282.6 },
  { n: "Calabria", v: 4230.7 },
  { n: "Liguria", v: 3929.0 },
  { n: "Marche", v: 3459.2 },
  { n: "Friuli Venezia Giulia", v: 3331.5 },
  { n: "Abruzzo", v: 2995.8 },
  { n: "Umbria", v: 2031.3 },
  { n: "Bolzano (provincia)", v: 1789.5 },
  { n: "Trento (provincia)", v: 1670.1 },
  { n: "Basilicata", v: 1264.2 },
  { n: "Molise", v: 795.8 },
  { n: "Valle d'Aosta", v: 356.5 },
];
export const REGIONI_TOTALE = 143449.5;

// Un solo elenco per le FAQ in pagina e per il JSON-LD.
export type Faq = { q: string; a: string };
export const FAQ_ES: Faq[] = [
  { q: "¿Cuánto gasta España en sanidad al año?", a: "101.739 millones de euros de dinero público en 2024. Son 2.084 € por habitante y el 6,4% del PIB. Lo publica el Ministerio de Sanidad." },
  { q: "¿Cuánto gasta España en sanidad en 2025 y 2026?", a: "Todavía no se sabe. El último dato oficial es el de 2024, publicado en la primavera de 2026. Cuando salga el de 2025, lo pondremos aquí." },
  { q: "¿Cuánto cuesta la sanidad pública por persona?", a: "2.084 € al año por habitante en 2024: unos 174 € al mes. Es la media. No te llega ninguna factura: se paga con los impuestos de todos." },
  { q: "¿Qué comunidad autónoma invierte más en sanidad?", a: "Depende de cómo lo mires. En total, Cataluña: 16.611 millones en 2024. Por habitante, País Vasco: 2.332 €. Y respecto a su economía, Extremadura: el 8,9% de su PIB." },
  { q: "¿Qué comunidad gasta menos en sanidad por habitante?", a: "Andalucía, con 1.658 € por habitante en 2024. Después van Madrid (1.779 €) y la Comunitat Valenciana (1.867 €). La media de las comunidades es de 1.958 €." },
  { q: "¿Qué parte del PIB va a la sanidad pública?", a: "El 6,4% en 2024. En 2020 era el 7,4%. El gasto ha subido, pero la economía ha crecido más deprisa." },
  { q: "¿La sanidad es gratis?", a: "No: ya está pagada, con tus impuestos. Y hay otra parte que se paga aparte, como el dentista, las gafas o un seguro. La parte privada fue el 27,5% de todo el gasto en sanidad en 2024." },
];
export const FAQ_IT: Faq[] = [
  { q: "Quanto spende l'Italia per la sanità ogni anno?", a: "Nel 2025 lo Stato e le Regioni hanno speso 141,5 miliardi di euro, il 6,2% del PIL. Per il 2026 il governo ne prevede 148,8, il 6,4% del PIL. Sono cifre del Ministero dell'Economia." },
  { q: "Quanto costa la sanità pubblica a ogni cittadino?", a: "2.388 € a testa nel 2025, secondo l'Istat: circa 199 € al mese. È la media. Non ti arriva nessun conto a casa: si paga con le tasse di tutti." },
  { q: "Quanto si paga di tasca propria per la sanità?", a: "719 € a testa nel 2025, secondo l'Istat. In tutto le famiglie hanno speso 42,4 miliardi: il 22,3% di tutta la spesa sanitaria." },
  { q: "Quale regione spende di più per la sanità?", a: "La Lombardia, con 24,2 miliardi nel 2025. Poi Lazio (13,2) e Campania (12,7). Attento però: sono anche le tre regioni con più abitanti. Il totale non dice chi spende di più a testa." },
  { q: "Quanto spenderà l'Italia per la sanità nei prossimi anni?", a: "Il governo prevede 151,7 miliardi nel 2027, 155,6 nel 2028 e 160 nel 2029. Rispetto al PIL si passa dal 6,4% del 2026 al 6,3%, e lì si resta fino al 2029. Sono previsioni fatte prima della Manovra 2027: possono cambiare." },
];
