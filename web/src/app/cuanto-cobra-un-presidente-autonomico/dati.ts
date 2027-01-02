// Quanto prendono i presidenti autonomici (ES) e i presidenti di regione (IT). Letto sui documenti il 2/01/2027.
// Regola: si parla della CARICA, mai della persona né del partito.
//
// 🇪🇸 Colonna 2024 = ISPA, unico confronto omogeneo (il País Vasco non ha mandato i dati). Colonna «última» =
//    legge di bilancio o portale di ogni comunità, con il suo ANNO: anni diversi, mai fare classifica su quella.
//    Galicia e C. Valenciana: la stampa dà oltre 10.000 € in più della legge (forse l'anzianità): si usa la legge.
//    Canarias e Navarra 2027: la legge dà la cifra di partenza e aggiunge da sola il +4,5% statale.
//    ⚠️ Da aggiornare gennaio-marzo 2027, quando escono le tabelle nuove.
// 🇮🇹 Tetto 13.800 € al mese (DL 174/2012), rimborsi compresi. Solo regioni con fonte ufficiale aperta.
//    🚫 Niente classifica delle 20 regioni: 10 non hanno una fonte ufficiale leggibile o recente.
//    🚫 Calabria 17.693 €: solo stampa. Non chiamare «stipendio» il totale: dentro c'è il rimborso spese.

import { eur, num, type Domanda } from "@/lib/domanda";

const F = {
  ispa: { name: "Ministerio de Función Pública · ISPA, presidentes y consejeros autonómicos (datos de 2024)", url: "https://digital.gob.es/content/dam/portal-mtdfp/funcion-publica/dgfp/ispa/ispa2025/retrib_2024/presidentes_consejeros_ccaa.pdf" },
  cat: { name: "BOE · Ley 10/2026 de Cataluña", url: "https://www.boe.es/ccaa/dogc/2026/9706/f00001-00102.pdf" },
  pv: { name: "BOPV 2/03/2026", url: "https://www.euskadi.eus/bopv2/datos/2026/03/2600930a.pdf" },
  mad: { name: "Comunidad de Madrid, transparencia", url: "https://www.comunidad.madrid/transparencia/retribuciones-altos-cargos" },
  ext: { name: "Junta de Extremadura", url: "https://www.juntaex.es/transparencia/buen-gobierno/codigo-etico-y-retribuciones" },
  and: { name: "BOJA 22/01/2026", url: "https://www.juntadeandalucia.es/eboja/2026/14/BOJA26-014-00008-618-01_00331844.pdf" },
  nav: { name: "BON 31/12/2026", url: "https://bon.navarra.es/es/anuncio/-/texto/2026/263/0" },
  gal: { name: "BOE · Ley 4/2025 de Galicia", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-3384" },
  val: { name: "BOE · Ley 4/2026 de la Comunitat Valenciana", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-19330" },
  bal: { name: "Govern de les Illes Balears", url: "https://www.caib.es/sites/transparencia/f/551843" },
  can: { name: "BOC 30/12/2026", url: "https://www.gobiernodecanarias.org/boc/archivo/2026/262/" },
  cant: { name: "BOE · Ley 4/2026 de Cantabria", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-9962" },
  hacienda: { name: "Ministerio de Hacienda · Cuantías retributivas 2027", url: "https://www.sepg.pap.hacienda.gob.es/sitios/sepg/es-ES/CostesPersonal/EstadisticasInformes/Documents/A%c3%91O%202027/Cuant%c3%adas%20retributivas%202027.pdf" },
  tetto: { name: "Gazzetta Ufficiale · legge regionale del Molise che riporta il tetto nazionale (21/09/2013)", url: "https://www.gazzettaufficiale.it/atto/regioni/caricaArticolo?art.versione=1&art.idGruppo=1&art.codiceRedazionale=13R00450&art.idArticolo=2&art.idSottoArticolo=1&art.dataPubblicazioneGazzetta=2013-09-21&art.progressivo=0" },
  lazio: { name: "Regione Lazio (14/12/2026)", url: "https://www.regione.lazio.it/sites/default/files/2026-12/tabelle-dati-patr-presidente-assessori-2026-Giunta-XII-14122026-REV.pdf" },
  campania: { name: "Regione Campania (3/11/2025)", url: "https://www.regione.campania.it/sites/default/assets/asset/documents/emolumenti-lordi-2025.pdf" },
  puglia: { name: "Puglia, legge regionale 34/2012", url: "https://portale2015.consiglio.puglia.it/documentazione/leges/modulo.aspx?id=12430" },
  calabria: { name: "Consiglio regionale della Calabria (pagina del 2013)", url: "https://www.consiglioregionale.calabria.it/amministrazione_trasparente/at_emolumentiArt.asp" },
  fvg: { name: "Friuli-Venezia Giulia (tabella del 2018)", url: "https://www.regione.fvg.it/rafvg/export/sites/default/RAFVG/GEN/amministrazione-trasparente/FOGLIA2/FOGLIA1/allegati/INDENNITA/Trattamento_indennitario_lordo_dei_componenti_x00000003x.pdf" },
  piemonte: { name: "Piemonte, legge regionale 10/1972 (testo del 2021)", url: "http://arianna.cr.piemonte.it/iterlegcoordweb/dettaglioLegge.do?urnLegge=urn:nir:regione.piemonte:legge:1972%3B10@2021-06-08" },
  er: { name: "Emilia-Romagna, legge regionale 11/2013", url: "https://demetra.regione.emilia-romagna.it/al/articolo?urn=er%3Aassemblealegislativa%3Alegge%3A2013%3B11" },
};

const PRES_GOB = 101283.36; // Hacienda 2027
// [comunidad, 2024 ISPA, última cifra, año]. Orden: euros de 2024; el País Vasco, sin dato, al final.
const CCAA: [string, number | null, number | null, string][] = [
  ["Cataluña", 140257, 146635.82, "2026"], ["Madrid", 103090, 103090.32, "2026"], ["Aragón", 96013, null, ""], ["Castilla-La Mancha", 91270, null, ""],
  ["Extremadura", 89622, 92312.5, "2025"], ["Andalucía", 89275, 92208.84, "2026"], ["Galicia", 85325, 85743, "2026"], ["La Rioja", 85235, null, ""],
  ["Navarra", 82975, 86748.34, "2027"], ["C. Valenciana", 80174, 83819.88, "2026"], ["Murcia", 79499, null, ""], ["Castilla y León", 79028, null, ""],
  ["Baleares", 78803, 82367.88, "2026"], ["Canarias", 76824, 79925.59, "2027"], ["Asturias", 72979, null, ""], ["Cantabria", 71485, 74735.46, "2026"], ["País Vasco", null, 121976.96, "2026"],
];
const cat = CCAA[0], mad = CCAA[1], and = CCAA[5], cant = CCAA[15], pv = CCAA[16];

// Canarias y Navarra 2027: la ley fija la cifra y añade la subida estatal (4,5%, RDL 37/2026). Cálculo nuestro.
const con45 = (n: number) => Math.round(n * 104.5) / 100;
const CAN = CCAA[13][2] as number, NAV = CCAA[8][2] as number;

const TETTO = 13800;
// [regione, carica + funzione, rimborso spese, totale al mese]
const REG: [string, number, number, number][] = [
  ["Lazio", 10341.2, 3514, 13855.2], ["Campania", 9360, 4440, 13800], ["Puglia", 9700, 4100, 13800], ["Calabria", 7800, 6000, 13800],
  ["Friuli-Venezia Giulia", 10080, 2450, 12530], ["Piemonte", 6700, 3500, 10200], ["Emilia-Romagna", 7500, 2258.65, 9758.65],
];

export const ES: Domanda = {
  lang: "es",
  path: "/cuanto-cobra-un-presidente-autonomico/",
  gemella: "/quanto-guadagna-un-presidente-di-regione/",
  title: "¿Cuánto cobra tu presidente autonómico? Los 17 sueldos",
  description: "De Cataluña a Cantabria hay casi el doble. El sueldo de los 17 presidentes autonómicos con datos oficiales. ¿Alguno cobra más que el del Gobierno?",
  keywords: ["cuánto cobra un presidente autonómico", "sueldo presidentes autonómicos", "sueldo presidente comunidad de madrid", "sueldo presidente junta de andalucía", "sueldo presidente generalitat", "sueldo lehendakari", "cuánto cobra el presidente de canarias"],
  tema: "Sueldo de los presidentes autonómicos",
  hub: { nome: "Sueldos de políticos", path: "/sueldos-politicos/" },
  hero: { foto: "/photos/spain.jpg", alt: "España", kicker: "🏛️ Sueldos públicos · Autonomías", title: "¿CUÁNTO COBRA", highlight: "TU PRESIDENTE?", stat: eur(cat[2] as number), statLabel: "al año en Cataluña, el sueldo más alto (2026)" },
  dato: { data: "2026-12-31", fonte: { name: "informe ISPA (2024) y boletines de cada comunidad", url: F.ispa.url } },
  pubblicata: "2027-01-02",
  risposta: `Depende mucho de dónde vivas. El presidente de la Generalitat de Cataluña cobra ${eur(cat[2] as number)} brutos al año (2026). El de Cantabria, ${eur(cant[2] as number)} (2026): casi la mitad. En Madrid son ${eur(mad[2] as number)} y en Andalucía ${eur(and[2] as number)}, los dos de 2026.`,
  spiega: [
    "No hay una ley que diga cuánto cobra un presidente autonómico. Cada comunidad pone su cifra, casi siempre en sus presupuestos.",
    "Por eso dos presidentes con el mismo trabajo pueden cobrar cantidades muy distintas.",
    "Ojo: la cifra de la ley suele ir sin la antigüedad. Por eso a veces un periódico da un número más alto.",
  ],
  blocchi: [
    { titolo: "📊 Los 17, comunidad por comunidad", sotto: "Euros brutos al año, sin céntimos. La columna de 2024 sirve para comparar: sale del mismo informe del ministerio. La última cifra lleva su año.", tabella: { testa: ["Comunidad", "En 2024", "Última cifra oficial"], righe: CCAA.map(([c, a, b, y]) => [c, a ? `${num(a)}\u00a0€` : "sin dato", b ? `${num(b)}\u00a0€ (${y})` : "no encontrada"]) }, testi: ["«No encontrada»: no hemos visto una cifra oficial posterior a 2024. El País Vasco no mandó sus datos al informe.", `En Canarias y Navarra, la cifra de 2027 es la de antes de la subida. Sus leyes le suman el aumento de los funcionarios. Con el 4,5% serían unos ${eur(con45(CAN))} y ${eur(con45(NAV))} (cálculo nuestro).`], fonti: [F.ispa, F.cat, F.pv, F.mad, F.ext, F.and, F.nav, F.gal, F.val, F.bal, F.can, F.cant] },
    { titolo: "🤔 ¿Alguno cobra más que el presidente del Gobierno?", tono: "amber", testi: [`Sí. El presidente del Gobierno cobra ${eur(PRES_GOB)} en 2027. Por encima están Cataluña (${eur(cat[2] as number)}), el País Vasco (${eur(pv[2] as number)}) y, por poco, Madrid (${eur(mad[2] as number)}), las tres con la cifra de 2026. De Aragón, que tenía ${num(CCAA[2][1] as number)} € en 2024, no hemos encontrado una cifra más nueva.`], fonti: [F.hacienda], link: { href: "/sueldos-politicos/", t: "¿Cuánto cobra un político?" } },
    { titolo: "🗳️ Por qué ahora", tono: "cyan", testi: ["El 23 de mayo de 2027 hay elecciones municipales, y muchas comunidades votan el mismo día. El sueldo no cambia solo porque cambie el presidente: está escrito en los presupuestos de cada comunidad."], link: { href: "/cuanto-cobra-una-mesa-electoral/", t: "¿Y si te toca mesa electoral?" } },
    { titolo: "🇮🇹 ¿Y en Italia?", tono: "violet", testi: [`Allí hay un techo para todos: ${eur(TETTO)} brutos al mes, con los gastos incluidos. Cada región decide cuánto pone por debajo.`], fonti: [F.tetto], link: { href: "/quanto-guadagna-un-presidente-di-regione/", t: "Las regiones italianas" } },
  ],
  condividi: `🏛️ El presidente de Cataluña cobra ${eur(cat[2] as number)} al año. El de Cantabria, casi la mitad. ¿Y el tuyo? 👀 Datos oficiales`,
  faq: [
    { q: "¿Qué presidente autonómico cobra más?", a: `El de Cataluña: ${eur(cat[2] as number)} brutos al año en 2026. También era el más alto en 2024, el último año en que se pueden comparar casi todos.` },
    { q: "¿Cuánto cobra el presidente de la Comunidad de Madrid?", a: `${eur(mad[2] as number)} brutos en 2026. Según el portal de transparencia, la cifra está congelada.` },
    { q: "¿Cuánto cobra el presidente de la Junta de Andalucía?", a: `${eur(and[2] as number)} brutos en 2026, en 12 meses. Está en el BOJA del 22 de enero de 2026.` },
    { q: "¿Cuánto cobra el lehendakari?", a: `${eur(pv[2] as number)} brutos en 2026, en 14 pagas. Está en el boletín oficial del País Vasco.` },
    { q: "¿Cuánto cobra el presidente de Canarias?", a: `La ley de presupuestos de 2027 pone ${eur(CCAA[13][2] as number)} brutos al año, y le suma la subida de los funcionarios. Con el 4,5% serían unos ${eur(con45(CAN))} (cálculo nuestro).` },
    { q: "¿Quién decide el sueldo de un presidente autonómico?", a: "Su propia comunidad. Casi siempre va en la ley de presupuestos que vota el parlamento autonómico." },
  ],
  altre: [
    { href: "/sueldos-politicos/", t: "¿Cuánto cobra un político?" },
    { href: "/sueldos-alcaldes/", t: "¿Cuánto cobra tu alcalde?" },
    { href: "/cuanto-cobra-un-expresidente/", t: "¿Cuánto cobra un expresidente?" },
  ],
};

export const IT: Domanda = {
  lang: "it",
  path: "/quanto-guadagna-un-presidente-di-regione/",
  gemella: "/cuanto-cobra-un-presidente-autonomico/",
  title: "Quanto guadagna un presidente di Regione? Voce per voce",
  description: "C'è un tetto uguale per tutti, ma non tutti ci arrivano. Quanto prende il presidente di Lazio, Campania, Puglia, Piemonte? E quanto è rimborso?",
  keywords: ["quanto guadagna un presidente di regione", "stipendio presidente di regione", "quanto guadagna il presidente della regione lazio", "quanto guadagna il presidente della regione campania", "quanto guadagna il presidente della regione puglia", "stipendio governatore regione"],
  tema: "Quanto guadagna un presidente di Regione",
  hub: { nome: "Stipendi dei politici", path: "/stipendi-politici/" },
  hero: { foto: "/photos/italy.jpg", alt: "Italia", kicker: "🏛️ Stipendi pubblici · Regioni", title: "QUANTO GUADAGNA", highlight: "UN PRESIDENTE DI REGIONE?", stat: eur(TETTO), statLabel: "lordi al mese: il tetto, rimborsi compresi" },
  dato: { data: "2026-12-14", fonte: F.lazio },
  pubblicata: "2027-01-02",
  risposta: `Un presidente di Regione può prendere fino a ${eur(TETTO)} lordi al mese, rimborsi spese compresi. È il tetto fissato nel 2012. Campania, Puglia e Calabria ci arrivano. L'Emilia-Romagna si ferma a ${eur(REG[6][3])}. Il Lazio lo supera di poco, con ${eur(REG[0][3])}. Sotto trovi le sette Regioni di cui abbiamo letto i documenti.`,
  spiega: [
    "Ogni Regione decide da sola quanto dare al suo presidente, ma dentro un tetto uguale per tutti.",
    "La cifra ha due parti. Una è lo stipendio per la carica. L'altra è un rimborso fisso per le spese, che arriva ogni mese.",
    "Il trucco: quando leggi un totale, dentro c'è anche il rimborso. Non è tutto stipendio.",
  ],
  blocchi: [
    { titolo: "📊 Regione per Regione, voce per voce", sotto: "Euro lordi al mese, arrotondati. Lo stipendio è la somma di carica e funzione. Solo le Regioni di cui abbiamo letto un documento ufficiale.", tabella: { testa: ["Regione", "Stipendio", "Rimborso", "Totale"], righe: REG.map(([r, c, s, t]) => [r, num(c), num(s), num(t)]) }, testi: ["Alcune pagine ufficiali sono vecchie: quella della Calabria è del 2013, quella del Friuli-Venezia Giulia del 2018, il testo del Piemonte del 2021. Lo scriviamo nelle fonti. Le somme, dove la Regione non le dà, sono nostre.", "In Emilia-Romagna può aggiungersi un extra fisso per le trasferte."], fonti: [F.lazio, F.campania, F.puglia, F.calabria, F.fvg, F.piemonte, F.er] },
    { titolo: "📏 Da dove viene il tetto", tono: "cyan", testi: [`Nel 2012 lo Stato ha messo un limite: ${eur(TETTO)} lordi al mese tra carica, funzione e rimborso. Alcune Regioni lo aggiornano con l'inflazione. Per questo il Lazio è un po' sopra.`, "Quel numero conta anche per il tuo sindaco: il suo stipendio è una percentuale di quei 13.800 €."], fonti: [F.tetto], link: { href: "/stipendi-sindaci/", t: "Quanto prende il tuo sindaco" } },
    { titolo: "❓ E le altre Regioni?", tono: "amber", testi: ["Una tabella ufficiale con tutte e venti non esiste. Di Veneto e Lombardia abbiamo trovato solo documenti del 2013. Delle altre, niente di ufficiale che si possa leggere o che sia recente. Le classifiche che trovi in giro non coincidono tra loro, quindi non ne facciamo una."] },
    { titolo: "🇪🇸 E in Spagna?", tono: "violet", testi: [`Lì un tetto comune non c'è. In Catalogna il presidente ha ${eur(cat[2] as number)} lordi l'anno, in Cantabria ${eur(cant[2] as number)} (2026).`], fonti: [F.cat, F.cant], link: { href: "/cuanto-cobra-un-presidente-autonomico/", t: "Le 17 comunità spagnole" } },
  ],
  condividi: `🏛️ Un presidente di Regione può prendere fino a ${eur(TETTO)} al mese, ma una parte è rimborso spese. Guarda le voci 👀`,
  faq: [
    { q: "Quanto guadagna un presidente di Regione?", a: `Fino a ${eur(TETTO)} lordi al mese, compreso il rimborso fisso per le spese. È il tetto nazionale. Ogni Regione può stare sotto: l'Emilia-Romagna, per esempio, arriva a ${eur(REG[6][3])}.` },
    { q: "Quanto guadagna il presidente della Regione Lazio?", a: `${eur(REG[0][1])} lordi al mese tra carica e funzione, più ${eur(REG[0][2])} di rimborso spese. Dato della Regione del 14 dicembre 2026.` },
    { q: "Quanto guadagna il presidente della Regione Campania?", a: `${eur(REG[1][3])} lordi al mese: ${eur(REG[1][1])} per carica e funzione e ${eur(REG[1][2])} di rimborso. Dato della Regione di novembre 2025.` },
    { q: "Quanto guadagna il presidente della Regione Puglia?", a: `${eur(REG[2][3])} lordi al mese: ${eur(REG[2][1])} per carica e funzione e ${eur(REG[2][2])} di rimborso. Lo dice la legge regionale 34/2012.` },
    { q: "Guadagna di più un presidente di Regione o un sindaco?", a: `Il massimo è lo stesso: il sindaco di una città metropolitana arriva a ${eur(TETTO)} lordi al mese. Ma il sindaco di un paese piccolo prende una frazione di quella cifra.` },
  ],
  altre: [
    { href: "/stipendi-politici/", t: "Quanto guadagna un politico" },
    { href: "/stipendi-sindaci/", t: "Quanto guadagna un sindaco" },
    { href: "/pensione-parlamentari-vitalizi/", t: "Quanto ci costano i vitalizi" },
  ],
};
