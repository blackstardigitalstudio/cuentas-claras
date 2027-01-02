// Quanti sono i dipendenti pubblici e quanto costano, Spagna e Italia. Letto sui documenti il 2/01/2027.
//
// 🇪🇸 DUE cifre ufficiali, MAI sottrarle: Hacienda, statistica nuova (settembre 2026, tutto il settore pubblico)
//    3.733.770; EPSAP (gennaio 2026, amministrazioni) 3.071.725, di cui funcionarios de carrera 1.686.767.
//    Per 1.000 abitanti: calcolo nostro con la popolazione INE al 1/10/2026.
// 🇮🇹 Conto annuale RGS 2024: 3.388.794. Stima RGS fine 2025: 3.423.570 (dire «stima»).
// Costo 2025: Eurostat D1/S13, contributi compresi. 🚫 Non dividerlo per il numero di persone: perimetri diversi.
// «Ogni 100 occupati»: istituti nazionali, anni e perimetri DIVERSI: scriverlo sempre. Serie OCSE non letta (sito bloccato).

import { num, type Domanda } from "@/lib/domanda";

const F = {
  hacienda: { name: "Ministerio de Hacienda · Estadística de empleo del sector público (30/12/2026)", url: "https://www.hacienda.gob.es/es-ES/Prensa/Noticias/paginas/2026/20261230-np-estadistica-empleo-2026.aspx" },
  epsap: { name: "Función Pública · EPSAP, enero de 2026", url: "https://digital.gob.es/content/dam/portal-mtdfp/funcion-publica/rcp/notaepsap/Noticia_EPSAP_Enero_26.pdf" },
  boletin: { name: "Función Pública · EPSAP, boletín de enero de 2026 (tabla 1.1)", url: "https://digital.gob.es/content/dam/portal-mtdfp/funcion-publica/rcp/boletin/2026_01/revision-agosto-2026/EPSAP_Enero_2026%20.pdf" },
  ine: { name: "INE · Población a 1/10/2026", url: "https://www.ine.es/dyngs/Prensa/ECP3T26.htm" },
  epa: { name: "INE · EPA, tercer trimestre de 2026", url: "https://www.ine.es/dyngs/Prensa/EPA3T26.htm" },
  eurostat: { name: "Eurostat · gov_10a_main (21/10/2026)", url: "https://ec.europa.eu/eurostat/databrowser/view/gov_10a_main/default/table" },
  rgs: { name: "Ragioneria generale dello Stato · Conto annuale 2015-2024", url: "https://contoannuale.rgs.mef.gov.it/ext/Documents/ANALISI%20E%20COMMENTI%202015-2024.pdf" },
  destatis: { name: "Destatis (2026)", url: "https://www.destatis.de/DE/Presse/Pressemitteilungen/2026/06/PD26_215_741.html" },
  dgafp: { name: "DGAFP · Chiffres clés 2026", url: "https://www.fonction-publique.gouv.fr/files/files/publications/publications-dgafp/cc-2026-web.pdf" },
};

const TOT = 3733770, CARRERA = 1686767, EPSAP = 3071725;
const CCAA: [string, number, number][] = [
  ["Extremadura", 114436, 108.3], ["Castilla y León", 226542, 93.1], ["Aragón", 126380, 90.7], ["Canarias", 182404, 80], ["Navarra", 55068, 79.4], ["Asturias", 81524, 79.2], ["Madrid", 572473, 79.2], ["País Vasco", 176646, 78.1], ["Cantabria", 46582, 77.6],
  ["Galicia", 204682, 74.7], ["Castilla-La Mancha", 161883, 74.4], ["La Rioja", 24630, 74.2], ["Andalucía", 644186, 73.3], ["Murcia", 114335, 70.6], ["Baleares", 89222, 70.3], ["Cataluña", 543304, 65.8], ["C. Valenciana", 343591, 61.3],
];
const COSTE: [string, string, number, number][] = [["España", "Spagna", 181.5, 10.7], ["Italia", "Italia", 203.3, 9], ["Alemania", "Germania", 383.8, 8.5], ["Francia", "Francia", 370, 12.4]];
const OCC: [string, string, number][] = [["Alemania (2025)", "Germania (2025)", 12], ["Italia (2024)", "Italia (2024)", 14.6], ["España (2026)", "Spagna (2026)", 16.4], ["Francia (2024)", "Francia (2024)", 19.8]];
const occ = (n: number) => num(n, Number.isInteger(n) ? 0 : 1);

const IT_TOT = 3388794, IT_STIMA = 3423570;
const COMP: [string, number][] = [["Scuola, università e ricerca", 1341493], ["Sanità", 713976], ["Polizia, militari, magistrati", 579086], ["Comuni, province, Regioni", 499429], ["Ministeri e agenzie", 211236], ["Altri", 43574]];
const REG: [string, number, number][] = [
  ["Valle d'Aosta", 11445, 9340], ["Trento (provincia)", 43324, 7926], ["Bolzano (provincia)", 42628, 7899], ["Lazio", 420860, 7372], ["Friuli-Venezia Giulia", 86950, 7287], ["Sardegna", 113122, 7240], ["Liguria", 99708, 6603], ["Molise", 18756, 6517], ["Calabria", 117880, 6425], ["Basilicata", 33154, 6255], ["Abruzzo", 77884, 6137],
  ["Umbria", 52082, 6117], ["Toscana", 220699, 6034], ["Sicilia", 287275, 6001], ["Marche", 88309, 5965], ["Emilia-Romagna", 251488, 5636], ["Puglia", 213585, 5508], ["Piemonte", 231556, 5446], ["Campania", 297841, 5335], ["Veneto", 235022, 4842], ["Lombardia", 421666, 4202],
];

export const ES: Domanda = {
  lang: "es",
  path: "/cuantos-funcionarios-hay-en-espana/",
  gemella: "/quanti-dipendenti-pubblici-in-italia/",
  title: "¿Cuántos funcionarios hay en España? ¿Y en tu comunidad?",
  description: "No todos los que trabajan para lo público son funcionarios. Cuántos lo son, cuántos empleados públicos hay en tu comunidad y cuánto cuestan.",
  keywords: ["cuántos funcionarios hay en españa", "cuántos funcionarios hay en españa por comunidades", "funcionarios por habitante", "empleados públicos españa 2026", "funcionarios españa vs alemania", "cuánto cuestan los funcionarios"],
  tema: "Cuántos funcionarios y empleados públicos hay en España",
  hub: { nome: "En qué se gasta el dinero público", path: "/en-que-se-gasta-el-dinero-publico/" },
  hero: { foto: "/photos/justice.jpg", alt: "Edificio institucional", kicker: "🏛️ Empleo público · 2026", title: "¿CUÁNTOS", highlight: "FUNCIONARIOS HAY?", stat: `${num(TOT / 1e6, 1)} millones`, statLabel: "de personas trabajan para lo público, funcionarios o no" },
  dato: { data: "2026-12-30", fonte: F.hacienda },
  pubblicata: "2027-01-02",
  risposta: `Para lo público trabajan ${num(TOT)} personas en España, dato de septiembre de 2026. Pero funcionarios de carrera, los que tienen plaza fija por oposición, son menos: ${num(CARRERA)} en enero de 2026. Los demás son laborales, interinos u otro personal, también de empresas públicas.`,
  spiega: [
    "La gente dice «funcionario» para hablar de cualquiera que cobra de una administración. No es lo mismo.",
    "Una enfermera con plaza, un profesor interino, un conductor de autobús municipal: los tres cobran dinero público, y cada uno tiene un contrato distinto.",
    "Por eso verás dos cifras oficiales. Una cuenta todo el sector público. Otra, solo las administraciones, y sale más baja. Las dos son correctas: cuentan cosas distintas.",
  ],
  blocchi: [
    { titolo: "📊 Comunidad por comunidad", sotto: "Personas que trabajan para cualquier administración, septiembre de 2026. Ordenadas por cuántas hay por cada 1.000 habitantes (cálculo nuestro).", tabella: { testa: ["Comunidad", "Personas", "Por 1.000 hab."], righe: CCAA.map(([c, n, x]) => [c, num(n), num(x, 1)]) }, testi: ["La media de España es de 74,8. Madrid sube porque allí están los ministerios. Ceuta y Melilla pasan de 140, pero son ciudades muy pequeñas con mucha presencia del Estado."], fonti: [F.hacienda, F.ine] },
    { titolo: "🏫 ¿Para quién trabajan?", sotto: "Septiembre de 2026.", tabella: { testa: ["Administración", "Personas"], righe: [["Comunidades autónomas", num(2202110)], ["Estado y Seguridad Social", num(772428)], ["Ayuntamientos y otros entes locales", num(759232)]] }, testi: ["Seis de cada diez dependen de una comunidad: es normal, porque allí están los colegios y los hospitales. En total, unas 870.900 personas trabajan en educación y 866.400 en sanidad.", "Tres de cada diez tienen un puesto temporal, contando a los interinos.", `¿Y los funcionarios de carrera? ${num(CARRERA)} en enero de 2026, según el registro de Función Pública.`], fonti: [F.hacienda, F.boletin] },
    { titolo: "💶 Cuánto cuestan", sotto: "Lo que pagan las administraciones por su personal en 2025, cotizaciones incluidas. Miles de millones de euros y peso en la economía (PIB).", tabella: { testa: ["País", "Miles de M€", "% del PIB"], righe: COSTE.map(([e, , v, p]) => [e, num(v, 1), `${num(p, 1)}%`]) }, fonti: [F.eurostat] },
    { titolo: "🇩🇪 ¿Más o menos que en Alemania?", sotto: "Empleados públicos por cada 100 personas que trabajan.", tabella: { testa: ["País", "De cada 100"], righe: OCC.map(([e, , v]) => [e, occ(v)]) }, testi: ["Es una comparación aproximada. Cada país cuenta a su manera y los años son distintos. La cifra de España incluye las empresas públicas."], fonti: [F.destatis, F.rgs, F.epa, F.dgafp] },
    { titolo: "🇮🇹 ¿Y en Italia?", tono: "violet", testi: [`Allí son ${num(IT_TOT)} a finales de 2024, con más población que España. El grupo más grande, con diferencia, es el de la escuela.`], fonti: [F.rgs], link: { href: "/quanti-dipendenti-pubblici-in-italia/", t: "Italia, región por región" } },
  ],
  condividi: `🏛️ En España trabajan para lo público ${num(TOT)} personas. Funcionarios de carrera son ${num(CARRERA)}. ¿Y en tu comunidad? 👀`,
  faq: [
    { q: "¿Cuántos funcionarios hay en España?", a: `Funcionarios de carrera, ${num(CARRERA)} en enero de 2026. Si cuentas a todos los que trabajan para lo público, son ${num(TOT)} en septiembre de 2026.` },
    { q: "¿Por qué hay dos cifras oficiales distintas?", a: `Porque cuentan cosas distintas. La de Hacienda, ${num(TOT)}, incluye todo el sector público. La de Función Pública, ${num(EPSAP)} en enero de 2026, cuenta a quien trabaja para las administraciones y usa otro registro.` },
    { q: "¿Qué comunidad tiene más empleados públicos por habitante?", a: "Extremadura, con 108 por cada 1.000 habitantes. La que menos, la Comunitat Valenciana, con 61. Ceuta y Melilla van aparte: son ciudades pequeñas y pasan de 140." },
    { q: "¿Cuánto cuestan los empleados públicos en España?", a: "181.502 millones de euros en 2025, cotizaciones incluidas. Es el 10,7% del PIB. Dato de Eurostat." },
    { q: "¿España tiene más funcionarios que Alemania?", a: "En proporción, sí: unos 16 empleados públicos por cada 100 trabajadores, frente a unos 12 en Alemania. En Francia son casi 20. Cada país cuenta a su manera, así que es una comparación aproximada." },
    { q: "¿Cuántos empleados públicos son temporales?", a: "Tres de cada diez: 1.135.205 personas en septiembre de 2026, interinos incluidos." },
  ],
  altre: [
    { href: "/sueldo-profesor/", t: "¿Cuánto cobra un profesor?" },
    { href: "/sueldo-policia-guardia-civil/", t: "¿Cuánto cobra un guardia civil?" },
    { href: "/en-que-se-gasta-el-dinero-publico/", t: "¿En qué se gasta el dinero público?" },
  ],
};

export const IT: Domanda = {
  lang: "it",
  path: "/quanti-dipendenti-pubblici-in-italia/",
  gemella: "/cuantos-funcionarios-hay-en-espana/",
  title: "Quanti dipendenti pubblici ci sono in Italia? Per regione",
  description: "Sono tanti o pochi? Quanti lavorano nella scuola, nella sanità e nei comuni, regione per regione. E quanto costano rispetto a Spagna e Germania.",
  keywords: ["quanti dipendenti pubblici ci sono in italia", "numero dipendenti pubblici italia", "dipendenti pubblici per regione", "quanti statali ci sono in italia", "quanto costano i dipendenti pubblici", "dipendenti pubblici italia germania"],
  tema: "Quanti dipendenti pubblici ci sono in Italia",
  hub: { nome: "Dove vanno i soldi pubblici", path: "/dove-vanno-i-soldi-pubblici/" },
  hero: { foto: "/photos/justice.jpg", alt: "Edificio istituzionale", kicker: "🏛️ Lavoro pubblico", title: "QUANTI SONO", highlight: "GLI STATALI?", stat: `${num(IT_TOT / 1e6, 1)} milioni`, statLabel: "di dipendenti pubblici a fine 2024" },
  dato: { data: "2025-12-18", fonte: F.rgs },
  pubblicata: "2027-01-02",
  risposta: `In Italia i dipendenti pubblici sono ${num(IT_TOT)}, dato della Ragioneria dello Stato a fine 2024. Per la fine del 2025 la stima ufficiale è di ${num(IT_STIMA)}. Quattro su dieci lavorano nella scuola, nell'università e nella ricerca. Nel 2025 sono costati 203 miliardi di euro, contributi compresi.`,
  spiega: [
    "Quando si dice «statale» si pensa all'impiegato del ministero. In realtà i ministeri e le agenzie sono una fetta piccola: sei persone su cento.",
    "La fetta grande sono maestri e professori, poi infermieri e medici, poi polizia e militari.",
    "Il numero cambia molto da una regione all'altra. In Valle d'Aosta ce ne sono più del doppio che in Lombardia, in rapporto agli abitanti.",
  ],
  blocchi: [
    { titolo: "🏫 Dove lavorano", sotto: "A fine 2024.", tabella: { testa: ["Settore", "Persone"], righe: COMP.map(([c, n]) => [c, num(n)]) }, testi: ["Nel gruppo di polizia e militari ci sono anche vigili del fuoco, prefetti, diplomatici e professori universitari. Rispetto al 2015 la scuola è cresciuta del 15%; i ministeri e le agenzie sono scesi del 15%."], fonti: [F.rgs] },
    { titolo: "📊 Regione per regione", sotto: "A fine 2024. Ordinate per quanti ce ne sono ogni 100.000 abitanti.", tabella: { testa: ["Regione", "Persone", "Ogni 100.000 ab."], righe: REG.map(([r, n, x]) => [r, num(n), num(x)]) }, testi: ["Il Lazio sta in alto perché a Roma ci sono i ministeri. Valle d'Aosta, Trento e Bolzano gestiscono da sole servizi che altrove fa lo Stato."], fonti: [F.rgs] },
    { titolo: "💶 Quanto costano", sotto: "Quello che le amministrazioni pagano per il personale nel 2025, contributi compresi. Miliardi di euro e peso sull'economia (PIL).", tabella: { testa: ["Paese", "Miliardi", "% del PIL"], righe: [COSTE[1], COSTE[0], COSTE[2], COSTE[3]].map(([, i, v, p]) => [i, num(v, 1), `${num(p, 1)}%`]) }, fonti: [F.eurostat] },
    { titolo: "🇩🇪 Più o meno che in Germania?", sotto: "Dipendenti pubblici ogni 100 persone che lavorano.", tabella: { testa: ["Paese", "Ogni 100"], righe: OCC.map(([, i, v]) => [i, occ(v)]) }, testi: ["È un confronto indicativo: ogni Paese conta a modo suo e gli anni sono diversi. La cifra della Spagna comprende le aziende pubbliche."], fonti: [F.destatis, F.rgs, F.epa, F.dgafp] },
    { titolo: "🇪🇸 E in Spagna?", tono: "violet", testi: [`Lì sono ${num(TOT)}, contando anche le aziende pubbliche, con meno abitanti dell'Italia. Quelli con il posto fisso vinto per concorso, però, sono ${num(CARRERA)}.`], fonti: [F.hacienda, F.boletin], link: { href: "/cuantos-funcionarios-hay-en-espana/", t: "La Spagna, comunità per comunità" } },
  ],
  condividi: `🏛️ In Italia i dipendenti pubblici sono ${num(IT_TOT)}. Quanti nella tua regione? 👀 Dati della Ragioneria dello Stato`,
  faq: [
    { q: "Quanti dipendenti pubblici ci sono in Italia?", a: `${num(IT_TOT)} a fine 2024. Per la fine del 2025 la Ragioneria dello Stato stima ${num(IT_STIMA)}.` },
    { q: "Quanto costano i dipendenti pubblici in Italia?", a: "203.265 milioni di euro nel 2025, contributi compresi: il 9% del PIL. In Spagna è il 10,7%, in Francia il 12,4%, in Germania l'8,5%. Dati Eurostat." },
    { q: "Quale regione ha più dipendenti pubblici?", a: "In assoluto la Lombardia, con 421.666, appena sopra il Lazio. In rapporto agli abitanti è il contrario: la Lombardia è ultima e la Valle d'Aosta prima." },
    { q: "Quanti insegnanti e personale della scuola ci sono?", a: "Nella scuola lavorano 1.254.459 persone a fine 2024, tra insegnanti e altro personale. Con università e ricerca si arriva a 1.341.493." },
    { q: "L'Italia ha più dipendenti pubblici della Germania?", a: "In rapporto a chi lavora, un po' di più: 14,6 ogni 100 contro circa 12. Francia e Spagna ne hanno di più. È un confronto indicativo, perché ogni Paese conta a modo suo." },
  ],
  altre: [
    { href: "/stipendio-insegnante/", t: "Quanto guadagna un insegnante" },
    { href: "/stipendio-infermiere/", t: "Quanto guadagna un infermiere" },
    { href: "/dove-vanno-i-soldi-pubblici/", t: "Dove vanno i soldi pubblici" },
  ],
};
