// I soldi pubblici dei carnevali, Spagna e Italia. Cifre controllate il 2/01/2027.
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
//   · Venezia 2 M€: edizione 2020, senza fonte chiara. I 3,3 M€ del Comune a Vela (2025) sono TUTTI gli eventi.
//   · 12,1 M€ di Santa Cruz 2027: è tutta l'area Feste. Il programma solo Carnevale 2027 non è uscito.
//   · Fano 2027 e contributo della Puglia a Putignano: le fonti si contraddicono.
// DA APRIRE A MANO (i siti bloccano i programmi): allegato del Comune di Venezia con i costi di Vela
// evento per evento; bilancio e bando dei carri della Fondazione di Viareggio.

import type { Fonte } from "@/lib/jsonld";
import { CARNEVALI_IT } from "./stato-it";

export const FUENTES = {
  santaCruz: { name: "Ayuntamiento de Santa Cruz de Tenerife · Fiestas, programa de actuación 2026 (pág. 17-18)", url: "https://www.santacruzdetenerife.es/web/fileadmin/user_upload/web/Ayuntamiento/Presupuestos_Generales/Presupuesto_2026/FIESTAS/12.1_PAIF_FIESTAS_2026.pdf" },
  coac: { name: "Ayuntamiento de Cádiz · Bases del COAC 2027 (adultos)", url: "https://institucional.cadiz.es/sites/default/files/areamunicipal/documentos/BASES%20COAC%20PERSONAS%20ADULTAS%202027.pdf" },
  badajoz: { name: "Ayuntamiento de Badajoz · Bases de los concursos del Carnaval 2027", url: "https://carnavaldebadajoz.org/2026/11/16/convocatoria-y-bases-de-los-concursos-del-carnaval-de-badajoz-2027/" },
  sc2027: { name: "Ayuntamiento de Santa Cruz de Tenerife · Presupuesto de 2027", url: "https://www.santacruzdetenerife.es/web/noticias-y-agenda/noticias/noticia/santa-cruz-refuerza-los-servicios-publicos-y-la-atencion-social-en-el-presupuesto-de-2027" },
  lpPleno: { name: "Ayuntamiento de Las Palmas de Gran Canaria · Pleno, modificación P2025/16 (28/11/2025)", url: "https://www.laspalmasgc.es/es/ayuntamiento/prensa-y-comunicacion/notas-de-prensa/nota-de-prensa/El-Pleno-autoriza-dos-modificaciones-de-credito-por-valor-de-15-millones-de-euros" },
  lpFechas: { name: "Carnaval de Las Palmas de Gran Canaria · Programa 2027", url: "https://lpacarnaval.com/" },
  aguilas: { name: "Ayuntamiento de Águilas · Convenio con la Federación de Peñas de Carnaval", url: "https://transparencia.ayuntamientodeaguilas.org/wp-content/uploads/2026/06/29.-ADENDA-CONVENIO-FEDERACION-PENAS-DE-CARNAVAL-FIRMADA.pdf" },
  vilanova: { name: "BOP de Barcelona · Subvención de Vilanova i la Geltrú (11/03/2026)", url: "https://bop.diba.cat/anuncio/descargar-pdf/3909387" },
  micDecreto: { name: "Ministero della Cultura · Decreto 2461 del 26/11/2026, contributi carnevali storici 2026", url: "https://spettacolo.cultura.gov.it/wp-content/uploads/2026/11/Delibera-assegnazione-carnevali-storici-2026_signed.pdf" },
  micDecreto2025: { name: "Ministero della Cultura · Decreto contributi carnevali storici 2025", url: "https://spettacolo.cultura.gov.it/wp-content/uploads/2025/11/Decreto-assegnazione-contributi-carnevali-storici-2025-signed.pdf" },
  micPagamenti: { name: "Ministero della Cultura · Contributi ai carnevali storici pagati nel 2025", url: "https://spettacolo.cultura.gov.it/wp-content/uploads/2026/04/Carnevali-Storici-Elenco-liquidazioni-2025_signed-1.pdf" },
  micAvviso2026: { name: "Ministero della Cultura · Avviso carnevali storici 2026", url: "https://spettacolo.cultura.gov.it/wp-content/uploads/2026/02/Avviso-DG-contribuzione-Carnevali-storici-2026_signed.pdf" },
  acireale: { name: "Fondazione Carnevale Acireale · Bilancio 2025", url: "https://trasparenza.fondazionecarnevaleacireale.it/trasparenza/details.aspx?contentID=907" },
  putignano: { name: "Fondazione Carnevale di Putignano · Bilancio di previsione 2026", url: "https://www.carnevalediputignano.it/uploads/legacy/2026/10/bilancio_previsione_2026.pdf" },
  putignano2025: { name: "Fondazione Carnevale di Putignano · Bilancio 2025", url: "https://www.carnevalediputignano.it/uploads/legacy/2026/10/bilancio_consuntivo_2025.pdf" },
  putignanoDate: { name: "Carnevale di Putignano · Edizione 2027", url: "https://www.carnevalediputignano.it/" },
  ivreaDate: { name: "Storico Carnevale di Ivrea · Edizione 2027", url: "https://www.storicocarnevaleivrea.it/" },
  centoDate: { name: "Cento Carnevale d'Europa · Edizione 2027", url: "https://www.carnevalecento.com/" },
  fanoDate: { name: "Carnevale di Fano · Edizione 2027", url: "https://www.carnevaledifano.com/" },
  toscana: { name: "Regione Toscana · Legge regionale 32/2026, art. 27", url: "https://raccoltanormativa.consiglio.regione.toscana.it/articolo?urndoc=urn:nir:regione.toscana:legge:2026-11-25;32" },
  toscana2025: { name: "Legge regionale 45/2025, art. 59", url: "https://raccoltanormativa.consiglio.regione.toscana.it/class/download_doc.php?id=5a3d416f-ec0f-11f0-b084-005056959b60&ext=pdf" },
  cadizFechas: { name: "Ayuntamiento de Cádiz · Carnaval 2027", url: "https://institucional.cadiz.es/evento/carnaval-de-c%C3%A1diz-2027" },
  vela: { name: "Vela S.p.A. (Comune di Venezia) · Bilancio 2025", url: "https://vela.avmspa.it/sites/default/files/bilancio%20vela%20-%20no%20signed_low.pdf" },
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
  sc2027: { name: "Diario de Avisos (5/10/2026)", url: "https://diariodeavisos.elespanol.com/2026/10/javier-caraballero-carnaval-santa-cruz-2027/" },
  scFechas: { name: "RTVC (27/03/2026)", url: "https://rtvc.es/santa-cruz-fija-los-festivos-de-2027-y-ajusta-el-calendario-del-carnaval-27-marzo-2026/" },
  marc: { name: "Diario de Avisos (12/02/2026)", url: "https://diariodeavisos.elespanol.com/2026/02/marc-anthony-concierto-caro-historia-carnaval-las-palmas-millonario/" },
  viareggio2027: { name: "Versilia Today (22/10/2026)", url: "https://www.versiliatoday.it/2026/10/22/carnevale-di-viareggio-la-fondazione-lancia-la-sfida-dei-6-milioni-di-euro/" },
  sciacca2027: { name: "Corriere di Sciacca (8/10/2026)", url: "https://www.corrieredisciacca.it/carnevale-di-sciacca-2027-8-carri-in-concorso-e-300-mila-euro-di-premi-stanziati-dallimposta-di-soggiorno/" },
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

export const SC_2027 = { fiestas: 12.1, prensa: 8.5 }; // milioni: tutta l'area Feste (ufficiale) · solo Carnevale (stampa)

// Cadice: premi massimi COAC adulti 2027. Badajoz 2027: somma nostra di sei basi (30.900 murgas, 56.050
// comparsas adulti, 23.500 bambini, 24.000 artefactos, 6.000 gruppi, 2.000 sardina).
export const COAC_2026 = 614800;
export const ES_PARTES = { coac: 651000, badajoz: 30900 + 56050 + 23500 + 24000 + 6000 + 2000, aguilas: 296000, vilanova: 100000 };

// Las Palmas: SOLO stampa che cita carte del comune.
export const LP = { previsto: 6.5, gastado: 9.4, extra: 2509608, previsto2027: 9, pleno2025: 1100000, marc: 1395860, artistas2026: 1.55, artistas2027: 3.5 };

// ── 🇮🇹 Fondo statale (legge 207/2024, art. 1 comma 604) ──
export const STATO = {
  anno: 2026, totale: 1425000, domande: 105, ammessi: 85, // assegnati per il carnevale 2026; i pagamenti non sono ancora usciti
 
  massimo: 24806.11, viareggio: 24294.64, minimo: 52.7, soglia: 61, quotaMax: 75,
};
export const STATO_MEDIA = Math.round(STATO.totale / STATO.ammessi); // conto nostro
export const STATO_2025 = { totale: 1407148.49, ammessi: 63, viareggio: 32330.49 };
export const SANTHIA = { a2024: 191739.82, a2025: 27615.63, a2026: 20202.91 };
export const CARRO = { putignano: 46000, sciacca: 31000 }; // contributo per un carro: 2025 (bilancio) · 2027 (stampa)
export const VELA_2025 = 3344743.44; // Comune di Venezia a Vela, TUTTI gli eventi della città
export const VIAREGGIO_2027 = 6175000; // stampa: bilancio previsto (costi e ricavi)
export const VIAREGGIO_REGIONE = { a2025: 1000000, a2026: 700000 }; // fino a; legge regionale toscana 32/2026, art. 27

// Chi paga, dai bilanci. Importi in euro; null = non c'è nel documento.
export const BILANCI_IT = [
  { c: "Acireale", anno: "2025", f: FUENTES.acireale, comune: 590000, regione: 72908, stato: 23923, biglietti: 614182, notaIt: "Solo i contributi per il Carnevale. Lo Stato è al netto delle trattenute.", notaEs: "Solo las ayudas para el Carnaval. Lo del Estado, ya con la retención descontada." },
  { c: "Putignano", anno: "2026, previsione", f: FUENTES.putignano, comune: 250000, regione: 305000, stato: 32000, biglietti: 690000, notaIt: "Sono i soldi che la Fondazione contava di avere in tutto l'anno. Lo Stato ne ha assegnati meno: 24.806 €.", notaEs: "Es el dinero que la Fundación esperaba para todo el año. Del Estado le tocó menos: 24.806 €." },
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

// Date 2027: solo dal programma ufficiale, salvo dove la fonte è un giornale.
export const DATE_ES = [
  { c: "Las Palmas de Gran Canaria", d: "22 de enero al 28 de febrero", di: "22 gennaio - 28 febbraio", f: FUENTES.lpFechas },
  { c: "Cádiz", d: "En la calle, del 4 al 14 de febrero. La final del COAC, el viernes 5", di: "In strada dal 4 al 14 febbraio. La finale del COAC venerdì 5", f: FUENTES.cadizFechas },
  { c: "Santa Cruz de Tenerife", d: "En la calle, del 19 al 28 de febrero. El martes festivo es el 23", di: "In strada dal 19 al 28 febbraio. Il martedì di festa è il 23", f: PRENSA.scFechas },
];
export const DATE_IT = [
  { c: "Viareggio", d: "30 gennaio, 4, 7, 9, 14 e 20 febbraio", f: { name: "Visit Tuscany", url: "https://www.visittuscany.com/it/top-event/carnevale-di-viareggio/" } },
  { c: "Cento", d: "31 gennaio, 7, 14, 21 e 28 febbraio", f: FUENTES.centoDate },
  { c: "Fano", d: "31 gennaio, 7 e 14 febbraio", f: FUENTES.fanoDate },
  { c: "Putignano", d: "31 gennaio, 7, 9 e 13 febbraio", f: FUENTES.putignanoDate },
  { c: "Ivrea", d: "Battaglia delle arance il 7, 8 e 9 febbraio", f: FUENTES.ivreaDate },
];

export const FAQ_ES = [
  { q: "¿Cuánto cuesta el Carnaval de Santa Cruz de Tenerife?", a: `El presupuesto de 2026 de Fiestas, la entidad del ayuntamiento, reservaba ${eurEs(SC.total)} solo para el Carnaval. Terminada la fiesta, el alcalde habló de ${fEs(SC.gastado, 1)} millones gastados, según Diario de Avisos. Para 2027, el concejal de Fiestas habla de unos ${fEs(SC_2027.prensa, 1)} millones en el mismo periódico.` },
  { q: "¿Cuánto cuesta el Carnaval de Las Palmas de Gran Canaria?", a: `No hemos encontrado un documento del ayuntamiento con el total. Canarias en Pleno, que cita papeles municipales, habla de unos ${fEs(LP.gastado, 1)} millones gastados en 2026, sin ser todavía la cifra definitiva. Para 2027, Canarias7 habla de ${LP.previsto2027} millones previstos.` },
  { q: "¿Cuánto cobró Marc Anthony en el Carnaval de Las Palmas?", a: `El contrato de 2026 fue de ${eurEs(LP.marc)}, impuestos incluidos, según Diario de Avisos. El dinero se adjudicó a la productora que lleva al artista: no sabemos cuánto se queda él.` },
  { q: "¿Cuánto reparte el COAC de Cádiz en premios en 2027?", a: `Como máximo ${eurEs(ES_PARTES.coac)} en el concurso de adultos, según las bases del ayuntamiento. En 2026 eran ${eurEs(COAC_2026)}. Es solo una parte del gasto: el total del Carnaval de Cádiz no lo hemos encontrado.` },
  { q: "¿En qué se gasta el dinero del Carnaval?", a: `En Santa Cruz de Tenerife, lo que más pesaba en 2026 eran los artistas: ${eurEs(SC_VOCI[0].eur)}. Después iban el montaje con las luces (${eurEs(SC_VOCI[1].eur)}) y los grupos (${eurEs(SC_VOCI[2].eur)}, con el primer pago de 2027 incluido).` },
  { q: "¿Cuándo es el Carnaval 2027?", a: "El Martes de Carnaval cae el 9 de febrero de 2027. Santa Cruz de Tenerife va por libre: celebra el Carnaval en la calle del 19 al 28 de febrero, con el martes festivo el día 23." },
  { q: "¿Paga el Estado el Carnaval en Italia?", a: `Una parte pequeña. Para 2026 el Ministerio de Cultura italiano asignó ${eurEs(STATO.totale)} a ${STATO.ammessi} carnavales históricos. El que más recibió, Putignano, se llevó ${eurEs(STATO.massimo, 2)}.` },
];

export const FAQ_IT = [
  { q: "Quanti soldi dà lo Stato ai carnevali?", a: `Per il 2026 il Ministero della Cultura ha assegnato ${eurIt(STATO.totale)} a ${STATO.ammessi} carnevali storici. In media fanno circa ${eurIt(STATO_MEDIA)} a carnevale (conto nostro). L'anno prima i carnevali erano ${STATO_2025.ammessi}: la torta è quasi uguale, le fette sono di più.` },
  { q: "Quanto costa il Carnevale di Viareggio?", a: `Per il 2027 la Fondazione prevede un bilancio da ${eurIt(VIAREGGIO_2027)}, scrive Versilia Today. La Regione Toscana ha messo fino a ${eurIt(VIAREGGIO_REGIONE.a2026)} per il 2026: per il 2025 era fino a un milione. Lo Stato ha assegnato ${eurIt(STATO.viareggio, 2)} per il 2026: per il 2025 erano ${eurIt(STATO_2025.viareggio, 2)}.` },
  { q: "Quanto costa il Carnevale di Venezia?", a: `Una cifra solo per il Carnevale non l'abbiamo ancora trovata. Sappiamo quanto vale tutto il pacchetto: nel 2025 il Comune ha riconosciuto ${eurIt(VELA_2025)} alla sua società Vela per tutti gli eventi della città, Redentore e Regata Storica compresi.` },
  { q: "Quanto costa un carro di Carnevale?", a: `Dipende dal paese. A Putignano nel 2025 ogni carro ha avuto ${eurIt(CARRO.putignano)} di contributo, dice il bilancio della Fondazione. A Sciacca per il 2027 sono ${eurIt(CARRO.sciacca)} a carro, scrive il Corriere di Sciacca. È quello che riceve chi lo costruisce: il costo vero può essere diverso.` },
  { q: "Quanto costa il Carnevale di Acireale al Comune?", a: `${eurIt(BILANCI_IT[0].comune)} per il 2025, secondo il bilancio della Fondazione. Dalla Regione sono arrivati ${eurIt(BILANCI_IT[0].regione)} e dai biglietti ${eurIt(BILANCI_IT[0].biglietti)}.` },
  { q: "Come si decide quanto prende ogni carnevale storico?", a: `Con un voto. Una commissione dà un punteggio fino a 100: sotto ${STATO.soglia} non si prende niente. Più punti, più soldi. Lo Stato copre al massimo il ${STATO.quotaMax}% delle spese ammesse, e mai più di quanto il carnevale ha chiesto.` },
  { q: "Quando è il Carnevale 2027?", a: "Il martedì grasso è il 9 febbraio 2027. Molte sfilate partono prima: Viareggio comincia il 30 gennaio, Cento, Fano e Putignano il 31." },
  { q: "Sono già usciti i contributi per il 2027?", a: "No, al 2 gennaio 2027 non li abbiamo trovati, ed è normale: l'elenco del 2026 è uscito il 26 novembre 2026 e quello del 2025 il 24 novembre 2025." },
];
