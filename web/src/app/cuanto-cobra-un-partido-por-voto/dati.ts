// I soldi pubblici intorno a un voto — SOLO cifre ufficiali, con la fonte.
//
// ⚠️ Il COSTO TOTALE di un'elezione NON ha una fonte ufficiale, né in Spagna né in
// Italia. La pagina non lo promette e lo dice chiaro. Qui ci sono solo pezzi veri:
//
// 🇪🇸 SPAGNA — quanto lo Stato paga ai partiti (subvenciones electorales, LOREG):
//    · Generali 29/11/2026: Orden HAC/1062/2026 (BOE-A-2026-20962, 8/10/2026).
//      Stesse cifre del 2023 (Orden HFP/546/2023, BOE-A-2023-13022) tranne l'invio postale,
//      0,23 → 0,26 €. Gli importi per seggio e per voto non si aggiornano (Ley 2/2015).
//    · Municipali 28/05/2023: Orden HFP/329/2023 (BOE-A-2023-8578). Sono le ultime
//      pubblicate: l'ordine del 2027 esce dopo la convocatoria (art. 193.4 LOREG).
//    · Europee 9/06/2024: Orden HAC/350/2024 (BOE-A-2024-7877).
//    · Regola nuova dal 10/10/2026: RD 809/2026 (BOE-A-2026-20977), art. 127.3-4 LOREG.
//    · Fondo de Contingencia (Hacienda): due prelievi, PARZIALI, mai il costo totale.
//    🚫 Non usare 220,8 / 203,6 / 198 / 243,4 M€: sono cifre di stampa, senza fonte ufficiale.
//    🚫 Nessun nome di partito in questa pagina (neutralità).
//
// 🇮🇹 ITALIA — Camera dei deputati, V Commissione, bollettino 7/05/2025, relazione
//    tecnica DL 27/2025 (pag. 157-160): stima dello Stato per il referendum dell'8-9/06/2025,
//    SOLO compensi dei seggi e cartoline all'estero. Restano fuori straordinari delle forze
//    di polizia, stampa delle schede, logistica, spese dei comuni → «almeno».
//    Quanto prende il singolo scrutatore: /quanto-prende-uno-scrutatore/ (verificato il 2/01/2027).

import type { Fonte } from "@/lib/jsonld";

export const FUENTES = {
  ordenGenerales2026: { name: "BOE · Orden HAC/1062/2026, subvenciones electorales de las generales del 29/11/2026", url: "https://www.boe.es/boe/dias/2026/10/08/pdfs/BOE-A-2026-20962.pdf" },
  ordenGenerales2023: { name: "BOE · Orden HFP/546/2023, subvenciones electorales de las generales del 23/07/2023", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2023-13022" },
  ordenMunicipales2023: { name: "BOE · Orden HFP/329/2023, subvenciones electorales de las locales del 28/05/2023", url: "https://www.boe.es/boe/dias/2023/04/05/pdfs/BOE-A-2023-8578.pdf" },
  ordenEuropeas2024: { name: "BOE · Orden HAC/350/2024, subvenciones electorales de las europeas del 9/06/2024", url: "https://www.boe.es/boe/dias/2024/04/19/pdfs/BOE-A-2024-7877.pdf" },
  rd809: { name: "BOE · Real Decreto 809/2026 (declaración para cobrar las subvenciones)", url: "https://www.boe.es/boe/dias/2026/10/09/pdfs/BOE-A-2026-20977.pdf" },
  moncloa29n: { name: "La Moncloa · Guía de las elecciones generales del 29N", url: "https://www.lamoncloa.gob.es/serviciosdeprensa/notasprensa/interior/Paginas/guia-dudas-elecciones-generales-29n.aspx" },
  ineMunicipales2027: { name: "INE · Elecciones municipales del 23 de mayo de 2027", url: "https://ine.es/dyngs/Prensa/EM2027CEREARV.htm" },
  hacienda2023: { name: "Ministerio de Hacienda · Fondo de Contingencia para las generales de 2023 (6/06/2023)", url: "https://www.hacienda.gob.es/Documentacion/Publico/GabineteMinistro/Notas%20Prensa/2023/CONSEJO-DE-MINISTROS/06-06-23-NP-CM-Fondo-de-Contingencia-Elecciones-generales.pdf" },
  hacienda2024: { name: "Ministerio de Hacienda · Fondo de Contingencia para las subvenciones electorales (30/07/2024)", url: "https://www.hacienda.gob.es/GabineteMinistro/Notas%20Prensa/2024/CONSEJO-MINISTROS/30-07-24-NP-CM-Fondo-Contingencia-Defensa-e-interior.pdf" },
  cameraRef2025: { name: "Camera dei deputati · V Commissione, bollettino 7/05/2025 (relazione tecnica DL 27/2025)", url: "https://documenti.camera.it/leg19/resoconti/commissioni/bollettini/pdf/2025/05/07/leg.19.bol0491.data20250507.com05.pdf" },
  cameraEuropee2024: { name: "Camera dei deputati · V Commissione, bollettino 20/03/2024 (europee 2024)", url: "https://documenti.camera.it/leg19/resoconti/commissioni/bollettini/pdf/2024/03/20/leg.19.bol0273.data20240320.com05.pdf" },
  cameraRef2026: { name: "Camera dei deputati · Dossier DL 196/2025 (referendum 2026)", url: "https://documenti.camera.it/leg19/dossier/testi/D25196b.htm" },
  cameraSeduta1: { name: "Camera dei deputati · XIX legislatura, prima seduta (13/10/2022)", url: "https://documenti.camera.it/leg19/resoconti/assemblea/html/sed0001/stenografico.pdf" },
  senatoArt61: { name: "Senato · Costituzione, articolo 61", url: "https://www.senato.it/istituzione/la-costituzione/parte-ii/titolo-i/sezione-i/articolo-61" },
  dl149: { name: "Normattiva · DL 149/2013 (abolizione dei rimborsi elettorali ai partiti)", url: "https://www.normattiva.it/eli/id/2013/12/28/13G00194/ORIGINAL" },
} satisfies Record<string, Fonte>;

// ── 🇪🇸 SPAGNA ────────────────────────────────────────────────────────────────

// Generali del 29/11/2026 (Orden HAC/1062/2026).
export const GENERALES = {
  fecha: "29/11/2026",
  escano: 21167.64, // € per ogni seggio al Congreso o al Senado (art. 1.a)
  votoCongreso: 0.81, // € per voto al Congreso, solo liste con almeno 1 deputato (art. 1.b)
  votoSenado: 0.32, // € per voto di ogni candidato eletto senatore (art. 1.c)
  envio: 0.26, // € per elettore, invio postale (art. 3, fuori dal tetto): solo liste che ottengono
  // eletti o voti sufficienti per un gruppo parlamentare proprio in una delle due Camere
  envio2023: 0.23, // stesso importo nel 2023 (Orden HFP/546/2023)
  tope: 0.37, // € × abitanti delle circoscrizioni dove si presenta (art. 2)
  electores: 38728356, // La Moncloa, guida 29N
  diputados: 350,
};

// Municipali del 28/05/2023 (Orden HFP/329/2023): le ultime con cifre pubblicate.
export const MUNICIPALES_2023 = {
  fecha: "28/05/2023",
  concejal: 270.9, // € per concejal eletto (art. 1.a)
  voto: 0.54, // € per voto, liste con almeno 1 concejal (art. 1.b)
  topeHab: 0.11, // € × abitanti (art. 2)
  topeProvincia: 150301.11, // € in più per provincia, se la lista è in almeno il 50% dei comuni
  envio: 0.23, // € per elettore (art. 3, con condizioni)
};

// Municipali 2027: domenica 23 maggio 2027 (INE). Cifre 2027: ancora nessun ordine.
export const MUNICIPALES_2027 = "23/05/2027";

// Europee del 9/06/2024 (Orden HAC/350/2024).
export const EUROPEAS_2024 = { fecha: "09/06/2024", escano: 32508.74, voto: 1.08 };

// Fondo de Contingencia: prelievi PARZIALI (Hacienda). Mai presentarli come costo totale.
export const FONDO_2023 = 77541269.42; // 6/06/2023, per pagare le generali del 23/07/2023
export const FONDO_2024 = 92015751.92; // 30/07/2024, sovvenzioni ai partiti: anticipi locali+generali 2023 ed europee 2024

// ── 🇮🇹 ITALIA ────────────────────────────────────────────────────────────────

// Referendum dell'8-9/06/2025 (relazione tecnica DL 27/2025, pag. 157-160).
export const REF_2025 = {
  totale: 88336733, // € stimati: SOLO compensi dei seggi e cartoline all'estero
  totaleDateDiverse: 90194814.5, // se non si fosse votato insieme alle comunali
  risparmio: 1858081.5,
  elettori: 51600000, // "più di 51.600.000"
  sezioni: 61557,
  seggiSpeciali: 1492,
  estero: 5321914, // elettori all'estero (rilevazione al 30/06/2024)
  cartolina: 4.5, // € in media per elettore all'estero
};

// Le voci della stima, una per una (la somma fa esattamente REF_2025.totale).
export const VOCI_REF_2025 = [
  { it: "Sezioni con solo il referendum", es: "Mesas solo con el referéndum", n: 59136, cad: 1030, tot: 60910080 },
  { it: "Sezioni con referendum e comunali", es: "Mesas con referéndum y municipales", n: 2421, cad: 1322, tot: 3200562 },
  { it: "Seggi speciali (ospedali, carceri), solo referendum", es: "Mesas especiales (hospitales, cárceles), solo referéndum", n: 1438, cad: 185, tot: 266030 },
  { it: "Seggi speciali con le comunali", es: "Mesas especiales con municipales", n: 54, cad: 212, tot: 11448 },
  { it: "Cartoline agli italiani all'estero", es: "Avisos por correo a los italianos en el extranjero", n: 5321914, cad: 4.5, tot: 23948613 },
];

// Costo di una sezione (pag. 157-158).
export const SEZIONE = { referendum: 1030, comunali: 750, insieme: 1322, specialeRef: 185, specialeCom: 212 };

// Fondo per le elezioni (cap. 3020 MEF): stanziamento iniziale, NON il costo di un voto.
export const FONDO_IT = 300000000; // l'anno, 2024-2027
export const EUROPEE_2024_AUMENTO = 7573858.5; // solo l'aumento del 15% dei compensi ai seggi
export const REF_2026_EXTRA = 6117690; // solo i costi in più del DL 196/2025 (referendum 22-23/03/2026)

// Legislatura: prima seduta 13/10/2022, durata 5 anni (Cost. art. 60), voto entro 70 giorni (art. 61).
export const LEGISLATURA_INIZIO = "13/10/2022";

// ── Formati ──────────────────────────────────────────────────────────────────
// "de-DE" per lo spagnolo: mette il punto anche sui numeri a 4 cifre (1.030), come in Spagna.
export const fEs = (n: number, dec = 0) => n.toLocaleString("de-DE", { minimumFractionDigits: dec, maximumFractionDigits: dec });
export const fIt = (n: number, dec = 0) => n.toLocaleString("it-IT", { minimumFractionDigits: dec, maximumFractionDigits: dec });
export const eurEs = (n: number, dec = 2) => `${fEs(n, dec)} €`;
export const eurIt = (n: number, dec = 2) => `${fIt(n, dec)} €`;
export const mlnIt = (n: number) => Math.floor(n / 1e6);

// Referendum 2025: 88.336.733 € / oltre 51,6 mln di elettori = meno di 1,75 € a testa (calcolo nostro).
// Esempio: quanto incassa una lista per un milione di voti al Congreso (calcolo nostro).
export const MILLON_VOTOS = 1000000 * GENERALES.votoCongreso;

// ── FAQ (le stesse vanno nel JSON-LD: identiche a quelle visibili) ───────────

export const FAQ_ES = [
  {
    q: "¿Cuánto cobra un partido por cada voto en España?",
    a: `En las generales de 2026, ${eurEs(GENERALES.votoCongreso)} por cada voto al Congreso, pero solo si la lista saca al menos un diputado. En el Senado, ${eurEs(GENERALES.votoSenado)} por cada voto de cada candidato que sale senador. En las municipales de 2023 fueron ${eurEs(MUNICIPALES_2023.voto)} por voto, y en las europeas de 2024, ${eurEs(EUROPEAS_2024.voto)}. Lo fija el BOE en cada elección.`,
  },
  {
    q: "¿Cuánto recibe un partido por cada escaño?",
    a: `${eurEs(GENERALES.escano)} por cada escaño en el Congreso o en el Senado en las generales del 29 de noviembre de 2026. Es la misma cifra que en 2023. En las europeas de 2024, ${eurEs(EUROPEAS_2024.escano)} por cada eurodiputado. Se suma a lo que cobra por los votos.`,
  },
  {
    q: "¿Cuánto recibe un partido por cada concejal?",
    a: `En las municipales de 2023, ${eurEs(MUNICIPALES_2023.concejal)} por cada concejal elegido, más ${eurEs(MUNICIPALES_2023.voto)} por voto si la lista saca al menos un concejal. Para 2027 todavía no hay cifra oficial: Hacienda publica la orden después de convocar las elecciones.`,
  },
  {
    q: "¿Cuándo son las elecciones municipales de 2027?",
    a: "El domingo 23 de mayo de 2027, según el INE. Las cantidades que pagará el Estado a los partidos se conocerán cuando se publique la orden en el BOE, después de la convocatoria.",
  },
  {
    q: "¿Cuánto cuestan unas elecciones generales?",
    a: `No hay una cifra oficial publicada del coste total. Lo que sí es oficial: en junio de 2023 el Gobierno sacó ${eurEs(FONDO_2023)} del Fondo de Contingencia para pagar las generales del 23 de julio. Fue solo una parte del gasto, no el total.`,
  },
  {
    q: "¿Cuánto pueden gastar los partidos en campaña?",
    a: `En las generales, como mucho ${eurEs(GENERALES.tope)} por cada habitante de las provincias donde se presentan. En las municipales de 2023 el tope era de ${eurEs(MUNICIPALES_2023.topeHab)} por habitante, más ${eurEs(MUNICIPALES_2023.topeProvincia)} por provincia si la lista va en al menos la mitad de sus municipios.`,
  },
];

export const FAQ_IT = [
  {
    q: "Quanto costano le elezioni in Italia?",
    a: `Un totale ufficiale non esiste. Per il referendum del 2025 lo Stato ha stimato almeno ${fIt(REF_2025.totale)} €, ma solo per i seggi e le cartoline agli italiani all'estero. Restano fuori gli straordinari della polizia, la stampa delle schede, la logistica e le spese dei comuni. Ogni anno lo Stato tiene da parte ${mlnIt(FONDO_IT)} milioni per le elezioni: è un fondo, non il costo di un voto.`,
  },
  {
    q: "Quanto è costato il referendum dell'8 e 9 giugno 2025?",
    a: `Almeno ${fIt(REF_2025.totale)} €, solo per i seggi e le cartoline all'estero: è la stima della relazione tecnica alla Camera. Votare insieme alle comunali ha fatto risparmiare ${eurIt(REF_2025.risparmio)}: in date diverse sarebbero stati ${eurIt(REF_2025.totaleDateDiverse)}.`,
  },
  {
    q: "Quanto costa una sezione elettorale?",
    a: `${fIt(SEZIONE.referendum)} € per una sezione con il referendum del 2025 (cinque quesiti), ${fIt(SEZIONE.comunali)} € con le sole comunali (sempre 2025), ${fIt(SEZIONE.insieme)} € con tutte e due. Sono i soldi per chi fa funzionare il seggio. Un seggio speciale, come quello in ospedale, costa ${SEZIONE.specialeRef} € (${SEZIONE.specialeCom} € con le comunali).`,
  },
  {
    q: "Perché si mandano le cartoline agli italiani all'estero e quanto costano?",
    a: `Perché votano anche loro, e vanno avvisati per posta uno per uno. Sono ${fIt(REF_2025.estero)}. Per il referendum del 2025 lo Stato ha messo in conto ${fIt(23948613)} €: in media ${eurIt(REF_2025.cartolina)} a persona.`,
  },
  {
    q: "Quando ci sono le prossime elezioni politiche?",
    a: `Al più tardi entro la fine del 2027. Le Camere attuali si sono riunite la prima volta il ${LEGISLATURA_INIZIO} e durano cinque anni; poi si vota entro 70 giorni (Costituzione, articoli 60 e 61). Oggi non c'è nessuna data ufficiale.`,
  },
  {
    q: "I partiti ricevono ancora rimborsi elettorali?",
    a: "No. I rimborsi elettorali ai partiti sono stati aboliti dal decreto legge 149 del 2013. Oggi i partiti ricevono il 2 per mille che i contribuenti scelgono di dare nella dichiarazione dei redditi. In Spagna invece lo Stato paga ancora i partiti per ogni voto e per ogni seggio.",
  },
];
