// Quanto costa un detenuto, Spagna e Italia. Letto sui documenti il 2/01/2027. Neutralità totale: nessun confronto
// con pensioni o salari, nessun giudizio. «Costo medio» = tutta la macchina, non soldi dati al detenuto.
//
// Fonte comune: Consiglio d'Europa, SPACE I 2025 (26/06/2026), tab. 33 e note: costi 2024 dichiarati dai governi.
//    🚫 128,48 € «Spain total» è la media semplice di tre amministrazioni: NON usarla. Si mostrano le tre separate.
//    🚫 28.535 € e 24.600 € della stampa: credito iniziale del bilancio 2023, non spesa vera.
// 🇮🇹 157 € al giorno (Garante su dati DAP, maggio 2025): anno non indicato, solo citata. Scomposizione: DAP 2013.
// 🇮🇹 Detenuti 30/11/2026, Ministero della Giustizia. 🇪🇸 Detenuti 25/12/2026, Instituciones Penitenciarias.

import { eur, num, type Domanda } from "@/lib/domanda";

const F = {
  space: { name: "Consejo de Europa · SPACE I 2025 (datos de 2024)", url: "https://wp.unil.ch/space/files/2026/06/260626_rapport-space-i-2025.pdf" },
  spaceIt: { name: "Consiglio d'Europa · SPACE I 2025 (dati 2024)", url: "https://wp.unil.ch/space/files/2026/06/260626_rapport-space-i-2025.pdf" },
  iipp: { name: "Instituciones Penitenciarias · Recuento del 25/12/2026", url: "https://www.institucionpenitenciaria.es/documents/20126/1400165/Semana+25.12.2026.pdf/dcc34b2d-214f-b209-369b-7c6160fc43fa?version=1.0" },
  igae: { name: "IGAE · Ejecución del presupuesto, diciembre de 2025", url: "https://www.igae.pap.hacienda.gob.es/sitios/igae/es-ES/Contabilidad/ContabilidadPublica/CPE/EjecucionPresupuestaria/Documents/MENSUAL%2012-25.pdf" },
  giustizia: { name: "Ministero della Giustizia · Detenuti al 30/11/2026", url: "https://www.giustizia.it/giustizia/it/mg_1_14_1.page?contentId=SST1532430" },
  dap: { name: "Ministero della Giustizia · Costo medio per detenuto 2001-2013", url: "https://www.giustizia.it/giustizia/it/mg_1_14_1.page?contentId=SST957890" },
  garante: { name: "Garante nazionale su dati DAP (30/05/2025), copia di Sistema Penale", url: "https://sistemapenale.it/pdf_contenuti/1751906645_20250530-analisi-dati-adulti.pdf" },
};

const IT_G = 149.15, ES_G = 82.93, CAT = 152.5, PV = 150;
const alAnno = (g: number) => Math.round(g * 365);
const PAESI: [string, string, number][] = [["Noruega", "Norvegia", 504], ["Países Bajos", "Paesi Bassi", 401], ["Austria", "Austria", 182], ["Italia", "Italia", IT_G], ["Francia", "Francia", 129.33], ["España (cárceles del Estado)", "Spagna (carceri dello Stato)", ES_G], ["Portugal", "Portogallo", 61.23], ["Rumanía", "Romania", 55.91], ["Bulgaria", "Bulgaria", 16.4]];
const IT_DET = 66063, IT_POSTI = 51289;
const ES_DET = { tot: 64007, estado: 52476, cat: 9535, pv: 1996 };

export const ES: Domanda = {
  lang: "es",
  path: "/cuanto-cuesta-un-preso/",
  gemella: "/quanto-costa-un-detenuto/",
  title: "¿Cuánto cuesta un preso al día? Depende de la cárcel",
  description: "En una cárcel del Estado cuesta poco más de la mitad que en una catalana. La cifra por día y por año, qué incluye y cómo estamos en Europa.",
  keywords: ["cuánto cuesta un preso al año", "cuánto cuesta un preso al día en españa", "cuánto cuesta un preso al estado español", "cuántos presos hay en españa", "coste por preso europa"],
  tema: "Cuánto cuesta un preso en España",
  hub: { nome: "En qué se gasta el dinero público", path: "/en-que-se-gasta-el-dinero-publico/" },
  hero: { foto: "/photos/justice.jpg", alt: "Edificio institucional", kicker: "⚖️ Cárceles · Dinero público", title: "¿CUÁNTO CUESTA", highlight: "UN PRESO?", stat: eur(ES_G), statLabel: "al día en una cárcel del Estado (2024)" },
  dato: { data: "2026-06-26", fonte: F.space },
  pubblicata: "2027-01-02",
  risposta: `En las cárceles que lleva el Estado, un preso costó ${eur(ES_G)} al día en 2024: unos ${num(alAnno(ES_G))} € al año. En Cataluña y en el País Vasco, que tienen sus propias cárceles, unos ${num(PV)} € al día. Son datos que los gobiernos dan al Consejo de Europa.`,
  spiega: [
    "Ese dinero no lo recibe el preso. Es lo que cuesta tener abierta la cárcel, dividido entre los que están dentro.",
    "Ahí entran los sueldos de los funcionarios, los edificios, los médicos, la luz y la comida.",
    "Por eso hay un efecto raro: si la cárcel está llena, cada preso «cuesta» menos. Los gastos son casi los mismos y se reparten entre más gente.",
  ],
  blocchi: [
    { titolo: "📊 Tres administraciones, tres cifras", sotto: "Euros de 2024. El total del año es cálculo nuestro, por 365 días.", tabella: { testa: ["Cárceles", "Al día", "Al año"], righe: [["Del Estado", eur(ES_G), `${num(alAnno(ES_G))} €`], ["De Cataluña", eur(CAT), `${num(alAnno(CAT))} €`], ["Del País Vasco", eur(PV), `${num(alAnno(PV))} €`]] }, fonti: [F.space] },
    { titolo: "🇪🇺 ¿Y en el resto de Europa?", sotto: "Coste por preso al día en 2024.", tabella: { testa: ["País", "Al día"], righe: PAESI.map(([e, , v]) => [e, eur(v)]) }, testi: ["Entre las administraciones que dan el dato, la mitad está por encima de 119 € y la otra mitad por debajo. No todas cuentan los mismos gastos."], fonti: [F.space] },
    { titolo: "👥 Cuántos presos hay", sotto: "25 de diciembre de 2026.", tabella: { testa: ["Dónde", "Personas"], righe: [["Cárceles del Estado", num(ES_DET.estado)], ["Cataluña", num(ES_DET.cat)], ["País Vasco", num(ES_DET.pv)], ["Total", num(ES_DET.tot)]] }, fonti: [F.iipp] },
    { titolo: "🔎 Por qué verás otras cifras", tono: "amber", testi: ["También circula la cifra de 28.535 € al año. Sale del dinero previsto en un presupuesto de 2023, no de lo que se gastó.", "En 2025 las cárceles del Estado gastaron 1.431 millones de euros, dato provisional."], fonti: [F.igae] },
    { titolo: "🇮🇹 ¿Y en Italia?", tono: "violet", testi: [`Allí un preso costó ${eur(IT_G)} al día en 2024. Y las cárceles están muy llenas: ${num(IT_DET)} personas para ${num(IT_POSTI)} plazas.`], fonti: [F.space, F.giustizia], link: { href: "/quanto-costa-un-detenuto/", t: "Las cuentas italianas" } },
  ],
  condividi: `⚖️ Un preso cuesta ${eur(ES_G)} al día en una cárcel del Estado. ¿Qué incluye esa cifra? 👀 Datos del Consejo de Europa`,
  faq: [
    { q: "¿Cuánto cuesta un preso al año en España?", a: `Unos ${num(alAnno(ES_G))} € en las cárceles del Estado, con el dato de 2024 (${eur(ES_G)} al día). En Cataluña, unos ${num(alAnno(CAT))} €, y en el País Vasco, ${num(alAnno(PV))} €.` },
    { q: "¿Qué incluye el coste de un preso?", a: "Toda la cárcel: vigilancia, médicos, edificios, limpieza, comida y talleres, dividido entre los presos. No es dinero que reciba él." },
    { q: "¿Cuántos presos hay en España?", a: `${num(ES_DET.tot)} el 25 de diciembre de 2026, contando Cataluña y el País Vasco.` },
    { q: "¿Por qué en Cataluña un preso cuesta más?", a: "El informe europeo da la cifra, pero no explica la diferencia. Cataluña gestiona sus cárceles por su cuenta, con su presupuesto y su personal." },
    { q: "¿Si hay menos presos se ahorra esa cantidad por cada uno?", a: "No. Casi todo son gastos fijos: sueldos y edificios. Con menos presos, el coste medio sube." },
  ],
  altre: [
    { href: "/en-que-se-gasta-el-dinero-publico/", t: "¿En qué se gasta el dinero público?" },
    { href: "/cuantos-funcionarios-hay-en-espana/", t: "¿Cuántos funcionarios hay?" },
    { href: "/sueldo-policia-guardia-civil/", t: "¿Cuánto cobra un policía?" },
  ],
};

export const IT: Domanda = {
  lang: "it",
  path: "/quanto-costa-un-detenuto/",
  gemella: "/cuanto-cuesta-un-preso/",
  title: "Quanto costa un detenuto al giorno allo Stato? E perché",
  description: "La cifra al giorno e all'anno, e dove finiscono davvero quei soldi: al cibo ne va una parte piccola. Con il confronto tra i Paesi europei.",
  keywords: ["quanto costa un detenuto al giorno allo stato", "quanto costa un detenuto al giorno", "quanto costa un detenuto all'anno", "quanto costa un detenuto allo stato italiano", "quanti detenuti ci sono in italia", "costo detenuto europa"],
  tema: "Quanto costa un detenuto in Italia",
  hub: { nome: "Dove vanno i soldi pubblici", path: "/dove-vanno-i-soldi-pubblici/" },
  hero: { foto: "/photos/justice.jpg", alt: "Edificio istituzionale", kicker: "⚖️ Carceri · Soldi pubblici", title: "QUANTO COSTA", highlight: "UN DETENUTO?", stat: eur(IT_G), statLabel: "al giorno nel 2024" },
  dato: { data: "2026-06-26", fonte: F.spaceIt },
  pubblicata: "2027-01-02",
  risposta: `Un detenuto è costato in media ${eur(IT_G)} al giorno nel 2024, cioè circa ${num(alAnno(IT_G))} € in un anno. È il dato che l'Italia ha dato al Consiglio d'Europa. Non sono soldi per il detenuto: è il costo di tutta la macchina del carcere, diviso per chi ci sta dentro.`,
  spiega: [
    "Pensa a una scuola. Se dividi gli stipendi, il riscaldamento e la manutenzione per il numero di alunni, ottieni il costo di un alunno. Qui si fa lo stesso conto.",
    "La parte grossa sono gli stipendi di chi ci lavora. Il cibo e le cose di ogni giorno sono una parte piccola.",
    "C'è un effetto strano: più il carcere è pieno, meno «costa» ogni detenuto. Le spese sono quasi le stesse, e si dividono tra più persone.",
  ],
  blocchi: [
    { titolo: "🧾 Dove finiscono quei soldi", sotto: "L'ultima divisione ufficiale che abbiamo trovato è del 2013. Euro al giorno per detenuto.", tabella: { testa: ["Voce", "Al giorno"], righe: [["Personale", eur(101.69)], ["Cibo, assistenza, attività, trasporti", eur(9.26)], ["Edifici, mezzi e attrezzature", eur(6.9)], ["Funzionamento degli uffici", eur(5.93)]] }, testi: ["Quell'anno il totale era 123,78 € al giorno: più di 80 euro su 100 andavano al personale. Le cifre sono vecchie, ma servono a capire le proporzioni. Le cure mediche, dal 2008, in gran parte d'Italia le paga il Servizio sanitario."], fonti: [F.dap] },
    { titolo: "🇪🇺 E negli altri Paesi?", sotto: "Costo di un detenuto al giorno nel 2024.", tabella: { testa: ["Paese", "Al giorno"], righe: PAESI.map(([, i, v]) => [i, eur(v)]) }, testi: ["Tra le amministrazioni che danno il dato, metà sta sopra i 119 € e metà sotto. Non tutte contano le stesse spese."], fonti: [F.spaceIt] },
    { titolo: "👥 Quanti detenuti ci sono", tono: "amber", testi: [`Al 30 novembre 2026 erano ${num(IT_DET)}, in carceri fatte per ${num(IT_POSTI)} persone. Vuol dire ${Math.round((IT_DET / IT_POSTI) * 100)} detenuti ogni 100 posti (conto nostro).`], fonti: [F.giustizia] },
    { titolo: "🔎 Perché trovi anche 157 euro", tono: "cyan", testi: ["È una cifra del Garante dei detenuti, su dati dell'amministrazione penitenziaria, di maggio 2025. Il documento non dice a quale anno si riferisce. Per questo in alto usiamo quella del 2024, che ha l'anno scritto."], fonti: [F.garante] },
    { titolo: "🇪🇸 E in Spagna?", tono: "violet", testi: [`Nelle carceri dello Stato ${eur(ES_G)} al giorno, poco più della metà. In Catalogna e nei Paesi Baschi, che gestiscono le carceri da soli, circa 150 €: come in Italia.`], fonti: [F.spaceIt], link: { href: "/cuanto-cuesta-un-preso/", t: "Il caso spagnolo" } },
  ],
  condividi: `⚖️ Un detenuto costa ${eur(IT_G)} al giorno. Quanto va al cibo e quanto al personale? 👀 Dati ufficiali`,
  faq: [
    { q: "Quanto costa un detenuto al giorno allo Stato italiano?", a: `${eur(IT_G)} nel 2024, in media. È il dato che l'Italia ha comunicato al Consiglio d'Europa. L'anno prima erano 158,35 €.` },
    { q: "Quanto costa un detenuto all'anno?", a: `Circa ${num(alAnno(IT_G))} €, moltiplicando per 365 il costo al giorno del 2024 (conto nostro).` },
    { q: "Quanto si spende per il cibo di un detenuto?", a: "Una cifra ufficiale recente solo per il cibo non l'abbiamo trovata. Nel 2013 cibo, assistenza, attività e trasporti insieme facevano 9,26 € al giorno, su 123,78 € in tutto." },
    { q: "Quanti detenuti ci sono in Italia?", a: `${num(IT_DET)} al 30 novembre 2026, su ${num(IT_POSTI)} posti regolamentari. Lo dice il Ministero della Giustizia.` },
    { q: "Con meno detenuti si risparmiano 149 euro al giorno a testa?", a: "No. Gran parte della spesa è fissa: stipendi ed edifici. Nel 2007, con meno detenuti, il costo medio era salito a 190 € al giorno." },
  ],
  altre: [
    { href: "/dove-vanno-i-soldi-pubblici/", t: "Dove vanno i soldi pubblici" },
    { href: "/quanti-dipendenti-pubblici-in-italia/", t: "Quanti sono i dipendenti pubblici" },
    { href: "/quanto-guadagna-un-carabiniere/", t: "Quanto guadagna un carabiniere" },
  ],
};
