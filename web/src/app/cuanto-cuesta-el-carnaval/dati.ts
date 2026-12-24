// I soldi pubblici dei carnevali, Spagna e Italia. Cifre controllate il 24/12/2026.
//
// REGOLA: nei blocchi principali solo documenti ufficiali (bilanci, decreti, BOP).
// Le cifre che arrivano dalla stampa (Las Palmas, consuntivo di Santa Cruz, Viareggio)
// stanno a parte e la pagina dice sempre chi le scrive.
//
// NON fare classifiche tra città: anni diversi, preventivi e consuntivi, fondazioni che
// organizzano anche altro. NON usare:
//   · 5,4 M€ di Las Palmas 2027: è l'aumento di «Higiene Urbana y Carnaval» insieme.
//   · 8,8 M€ di Santa Cruz 2024: è tutto l'ente feste, non il carnevale.
//   · 6,5 + 2,5 M€ di Las Palmas 2026: la stampa si contraddice, non si sommano.
//   · «indotto» e «impatto economico»: sono stime, non spesa pubblica.
//   · Venezia 2 M€: edizione 2020, senza fonte chiara.

import type { Fonte } from "@/lib/jsonld";
import { CARNEVALI_IT } from "./stato-it";

export const FUENTES = {
  santaCruz: { name: "Ayuntamiento de Santa Cruz de Tenerife · Fiestas, programa de actuación 2026 (pág. 17-18)", url: "https://www.santacruzdetenerife.es/web/fileadmin/user_upload/web/Ayuntamiento/Presupuestos_Generales/Presupuesto_2026/FIESTAS/12.1_PAIF_FIESTAS_2026.pdf" },
  coac: { name: "Ayuntamiento de Cádiz · Bases del COAC 2026 (adultos)", url: "https://www.carnavaldecadiz.com/wp-content/uploads/2025/09/2.-BASES-COAC-ADULTOS-2026.pdf" },
  aguilas: { name: "Ayuntamiento de Águilas · Convenio con la Federación de Peñas de Carnaval", url: "https://transparencia.ayuntamientodeaguilas.org/wp-content/uploads/2026/06/29.-ADENDA-CONVENIO-FEDERACION-PENAS-DE-CARNAVAL-FIRMADA.pdf" },
  vilanova: { name: "BOP de Barcelona · Subvención de Vilanova i la Geltrú (11/03/2026)", url: "https://bop.diba.cat/anuncio/descargar-pdf/3909387" },
  micDecreto: { name: "Ministero della Cultura · Decreto contributi carnevali storici 2025", url: "https://spettacolo.cultura.gov.it/wp-content/uploads/2025/11/Decreto-assegnazione-contributi-carnevali-storici-2025-signed.pdf" },
  micPagamenti: { name: "Ministero della Cultura · Contributi ai carnevali storici pagati nel 2025", url: "https://spettacolo.cultura.gov.it/wp-content/uploads/2026/04/Carnevali-Storici-Elenco-liquidazioni-2025_signed-1.pdf" },
  micAvviso2026: { name: "Ministero della Cultura · Avviso carnevali storici 2026", url: "https://spettacolo.cultura.gov.it/wp-content/uploads/2026/02/Avviso-DG-contribuzione-Carnevali-storici-2026_signed.pdf" },
  acireale: { name: "Fondazione Carnevale Acireale · Bilancio 2025", url: "https://trasparenza.fondazionecarnevaleacireale.it/trasparenza/details.aspx?contentID=907" },
  putignano: { name: "Fondazione Carnevale di Putignano · Bilancio 2024", url: "https://www.carnevalediputignano.it/uploads/legacy/2025/07/BILANCIO-CONSUNTIVO-01.01.2024-31.12.2024.pdf" },
  ivrea: { name: "Fondazione dello Storico Carnevale di Ivrea · Relazione al bilancio 2025-2026", url: "https://www.storicocarnevaleivrea.it/media/fm/source/Bilanci/2025-2026/Relazione%20di%20Missione%20al%20Bilancio%20Consuntivo%20dell%E2%80%99esercizio%202025-2026.pdf" },
  cento: { name: "Regione Emilia-Romagna · Carnevali storici 2026, graduatoria", url: "https://bur.regione.emilia-romagna.it/area-bollettini/febbraio-periodico-parte-seconda-2a-quindicina-3/l-r-14-2022-approvazione-graduatoria-dei-beneficiari-di-contributo-a-sostegno-dei-carnevali-storici-regionali-anno-2026/allegato-a-graduatoria" },
  sciacca: { name: "Regione Siciliana · Decreto 3774/S6 del 21/10/2026", url: "https://www.regione.sicilia.it/index%2Ephp/system/files/2026-10/DDS%203774-S6%20del%2021.10.2026.pdf" },
} satisfies Record<string, Fonte>;

// Stampa: sempre con il nome del giornale in pagina.
export const PRENSA = {
  santaCruz: { name: "Diario de Avisos (3/03/2026)", url: "https://diariodeavisos.elespanol.com/2026/03/carnaval-de-santa-cruz-cifras-2/" },
  lpGasto: { name: "Canarias en Pleno (1/10/2026)", url: "https://www.canariasenpleno.com/gasto-carnaval-las-palmas-2026/" },
  lpExtra: { name: "Atlántico Hoy (2/10/2026)", url: "https://www.atlanticohoy.com/palmas/palmas-aprueba-otros-25-millones-pagar-desfase-carnaval-50-aniversario_1567888_102.html" },
  lp2027: { name: "Canarias7 (24/09/2026)", url: "https://www.canarias7.es/canarias/gran-canaria/las-palmas-de-gran-canaria/presupuesto-carnaval-2027-palmas-gran-canaria-dispara-20260924184949-nt.html" },
  viareggio: { name: "Versilia Today (11/11/2026)", url: "https://www.versiliatoday.it/2026/11/11/fondi-regionali-non-si-placa-la-polemica-mei-attacca-grilli-al-pucciniano-688mila-euro-alla-fondazione-420mila/" },
} satisfies Record<string, Fonte>;

// ── 🇪🇸 Santa Cruz de Tenerife, preventivo 2026, programma 33840 «Carnaval» ──
// Le 66 righe del documento sommano esattamente 6.967.000 €. Qui le più grandi e tre curiosità.
// ⚠️ Estraendo il testo dal PDF le righe si sfalsano: abbinare voce e importo guardando la pagina.
export const SC = { total: 6967000, habitantes: 211957, gastado: 7.5, fuera: 1.5 };
export const SC_VECINO = Math.round(SC.total / SC.habitantes); // conto nostro
export const SC_VOCI = [
  { es: "Artistas contratados", it: "Artisti ingaggiati", eur: 1405865 },
  { es: "Montaje, luces y pantallas", it: "Montaggio, luci e schermi", eur: 834000 },
  { es: "Grupos (segundo pago de 2026 y primero de 2027)", it: "Gruppi (seconda rata 2026 e prima del 2027)", eur: 720000 },
  { es: "Alquiler del Recinto Ferial", it: "Affitto della fiera", eur: 528000 },
  { es: "Dirección artística y producción", it: "Direzione artistica e produzione", eur: 481500 },
  { es: "Decorado del escenario", it: "Scenografia del palco", eur: 430000 },
  { es: "Transporte de personas", it: "Trasporto di persone", eur: 400000 },
];
export const SC_CURIOSI = { premios: 47927, fuegos: 32500, sardina: 10700 };

export const ES_PARTES = { coac: 614800, aguilas: 296000, vilanova: 100000 };

// Las Palmas: SOLO stampa che cita carte del comune.
export const LP = { previsto: 6.5, gastado: 9.4, extra: 2509608, previsto2027: 9 };

// ── 🇮🇹 Fondo statale (legge 207/2024, art. 1 comma 604) ──
export const STATO = {
  totale: 1407148.49, fondo: 1500000, domande: 89, ammessi: 63, // assegnati; nel 2025 ne risultano pagati 62 (manca Chiaramonte Gulfi)
 
  massimo: 32330.49, minimo: 5072.69, soglia: 61, quotaMax: 75,
};
export const STATO_MEDIA = Math.round(STATO.totale / STATO.ammessi); // conto nostro
export const SANTHIA = { a2024: 191739.82, a2025: 27615.63 };

// Chi paga, dai bilanci. Importi in euro; null = non c'è nel documento.
export const BILANCI_IT = [
  { c: "Acireale", anno: "2025", f: FUENTES.acireale, comune: 590000, regione: 72908, stato: 23923, biglietti: 614182, notaIt: "Solo i contributi per il Carnevale. Lo Stato è al netto delle trattenute.", notaEs: "Solo las ayudas para el Carnaval. Lo del Estado, ya con la retención descontada." },
  { c: "Putignano", anno: "2024", f: FUENTES.putignano, comune: 300000, regione: 520000, stato: 64000, biglietti: 559499, notaIt: "I contributi sono di tutto l'anno, evento estivo compreso. Altri 5.000 € dalla Camera di commercio.", notaEs: "Las ayudas son de todo el año, con un evento de verano incluido. Otros 5.000 € de la Cámara de Comercio." },
  { c: "Ivrea", anno: "2026", f: FUENTES.ivrea, comune: 48000, regione: 75000, stato: 25000, biglietti: 270362, notaIt: "Sono solo i soldi dati alla Fondazione, arrotondati. Altri 15.000 € dalla Camera di commercio. Il documento dice che Fondazione e Comune insieme mettono circa 1,9 milioni.", notaEs: "Es solo el dinero dado a la Fundación, redondeado. Otros 15.000 € de la Cámara de Comercio. El documento dice que Fundación y ayuntamiento ponen juntos unos 1,9 millones." },
];
export const CENTO = { regione: 100000, progetto: 950500 };
export const SCIACCA = { regione: 64205.62, spesa: 344346.57 };
export const VIAREGGIO_COMUNE = 420000; // stampa, che cita la delibera di Giunta 464 del 6/11/2026

export { CARNEVALI_IT };

// "de-DE" per lo spagnolo: mette il punto anche sui numeri a 4 cifre, come in Spagna.
export const fEs = (n: number, dec = 0) => n.toLocaleString("de-DE", { minimumFractionDigits: dec, maximumFractionDigits: dec });
export const fIt = (n: number, dec = 0) => n.toLocaleString("it-IT", { minimumFractionDigits: dec, maximumFractionDigits: dec });
export const eurEs = (n: number, dec = 0) => `${fEs(n, dec)} €`;
export const eurIt = (n: number, dec = 0) => `${fIt(n, dec)} €`;

export const FAQ_ES = [
  { q: "¿Cuánto cuesta el Carnaval de Santa Cruz de Tenerife?", a: `El presupuesto de 2026 de Fiestas, la entidad del ayuntamiento, reserva ${eurEs(SC.total)} solo para el Carnaval. Terminada la fiesta, el alcalde habló de ${fEs(SC.gastado, 1)} millones gastados, según Diario de Avisos. De ellos, ${fEs(SC.fuera, 1)} millones llegaron de patrocinios, ayudas y puestos de venta.` },
  { q: "¿Cuánto cuesta el Carnaval de Las Palmas de Gran Canaria?", a: `No hemos encontrado un documento del ayuntamiento con el total. Canarias en Pleno, que cita papeles municipales, habla de unos ${fEs(LP.gastado, 1)} millones gastados en 2026, sin ser todavía la cifra definitiva. Para 2027, Canarias7 habla de ${LP.previsto2027} millones previstos.` },
  { q: "¿Cuánto cuesta el Carnaval de Cádiz?", a: `No hemos encontrado un total oficial. Lo que sí es oficial: los premios del COAC 2026 de adultos suman como máximo ${eurEs(ES_PARTES.coac)}. Es solo una parte del gasto.` },
  { q: "¿En qué se gasta el dinero del Carnaval?", a: `En Santa Cruz de Tenerife, lo que más pesa en 2026 son los artistas: ${eurEs(SC_VOCI[0].eur)}. Después van el montaje con las luces (${eurEs(SC_VOCI[1].eur)}) y los grupos (${eurEs(SC_VOCI[2].eur)}, que incluyen el primer pago de 2027).` },
  { q: "¿Paga el Estado el Carnaval en Italia?", a: `Una parte pequeña. En 2025 el Ministerio de Cultura italiano asignó ${eurEs(STATO.totale, 2)} a ${STATO.ammessi} carnavales históricos. El que más recibió se llevó ${eurEs(STATO.massimo, 2)}.` },
];

export const FAQ_IT = [
  { q: "Quanti soldi dà lo Stato ai carnevali?", a: `Per il 2025 il Ministero della Cultura ha assegnato ${eurIt(STATO.totale, 2)} a ${STATO.ammessi} carnevali storici. Il fondo vale 1,5 milioni l'anno. In media fanno circa ${eurIt(STATO_MEDIA)} a carnevale (conto nostro).` },
  { q: "Quanto prende il Carnevale di Viareggio dallo Stato?", a: `${eurIt(STATO.massimo, 2)} per il 2025. È la cifra più alta di tutte, a pari merito con Putignano. A parte ci sono i soldi del Comune e della Regione e i biglietti.` },
  { q: "Quanto costa il Carnevale di Venezia?", a: "Non lo sappiamo: non abbiamo trovato nessuna cifra ufficiale pubblicata. Lo organizza Vela, una società del Comune. Venezia non è nell'elenco dei carnevali storici pagati dallo Stato per il 2025." },
  { q: "Quanto costa il Carnevale di Acireale al Comune?", a: `${eurIt(BILANCI_IT[0].comune)} per il 2025, secondo il bilancio della Fondazione. Dalla Regione sono arrivati ${eurIt(BILANCI_IT[0].regione)} e dai biglietti ${eurIt(BILANCI_IT[0].biglietti)}.` },
  { q: "Come si decide quanto prende ogni carnevale storico?", a: `Con un voto. Una commissione dà un punteggio fino a 100: sotto ${STATO.soglia} non si prende niente. Più punti, più soldi. Lo Stato copre al massimo il ${STATO.quotaMax}% delle spese ammesse, e mai più di quanto il carnevale ha chiesto.` },
  { q: "Sono già usciti i contributi per il 2026?", a: "Al 24 dicembre 2026 non abbiamo trovato l'elenco. Le domande si sono chiuse il 15 ottobre 2026. L'anno prima il decreto è uscito a fine novembre." },
];
