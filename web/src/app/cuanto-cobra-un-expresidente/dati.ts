// Cosa resta ai politici quando smettono. ES: expresidente del Gobierno. IT: vitalizi e pensioni degli ex
// deputati. Letto sui documenti il 2/01/2027. Regola: si parla della CARICA, mai della persona.
//
// 🇪🇸 Indennità: Ley 74/1980 art. 10.5 norma primera (80%, massimo 24 mesi), richiamata dal RD 405/1992 art. 4.1.
//    Base 2027: tabella di Hacienda «Cuantías retributivas 2027» (101.283,36 €, 12 mensilità).
//    Mezzi: RD 405/1992 art. 3. Dotazione: PGE 2023 prorogati, programma 912M, 298,32 mila euro per tutti.
//    «Paga vitalicia»: lo STIPENDIO no (24 mesi). La PENSIONE sì: norma tercera, all'età della pensione
//    «pensión vitalicia del ochenta por ciento» del sueldo de ministro. Beneficiari: non trovati. Dirlo sempre.
//    Consejo de Estado: pagina ufficiale, ottobre 2026: 134.446,24 € e nessun consigliere nato vitalizio.
//    ⚠️ RICONTROLLARE dopo l'IPC di dicembre: può scattare uno 0,5% che cambia la tabella 2027.
// 🇮🇹 Camera: bilancio 2026 (Doc. VIII n. 8, progetto del 17/06/2026) e consuntivo 2025 (Doc. VIII n. 7).
//    🚫 Senato solo stampa; numero di chi li prende: nessun dato ufficiale aggiornato.

import { eur, num, r2, type Domanda } from "@/lib/domanda";

const F = {
  hacienda: { name: "Ministerio de Hacienda · Cuantías retributivas 2027", url: "https://www.sepg.pap.hacienda.gob.es/sitios/sepg/es-ES/CostesPersonal/EstadisticasInformes/Documents/A%c3%91O%202027/Cuant%c3%adas%20retributivas%202027.pdf" },
  ley74: { name: "BOE · Ley 74/1980, art. 10.5", url: "https://www.boe.es/eli/es/l/1980/12/29/74" },
  rd405: { name: "BOE · Real Decreto 405/1992, estatuto de los expresidentes", url: "https://www.boe.es/buscar/act.php?id=BOE-A-1992-9509" },
  ley3: { name: "BOE · Ley 3/2015 del alto cargo (arts. 6 y 7)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2015-3444" },
  pge: { name: "Presupuestos Generales del Estado 2023, prorrogados · programa 912M", url: "https://www.sepg.pap.hacienda.gob.es/Presup/PGE2023Ley/MaestroTomos/PGE-ROM/doc/L_23_E_G15.PDF" },
  consejo: { name: "Consejo de Estado · Retribuciones de altos cargos 2026", url: "https://www.consejo-estado.es/transparencia/informacion-economica-y-presupuestaria/retribuciones/retribuciones-altos-cargos-2026/" },
  maldita: { name: "Maldita.es (15/07/2026)", url: "https://maldita.es/desinfo/20260715/los-cobros-de-mariano-rajoy-como-expresidente/" },
  camera: { name: "Camera dei deputati · Trattamento economico dei deputati", url: "https://www.camera.it/deputati/trattamento-economico" },
  bilancio26: { name: "Camera dei deputati · Progetto di bilancio 2026 (Doc. VIII n. 8)", url: "https://documenti.camera.it/_dati/leg19/lavori/documentiparlamentari/IndiceETesti/008/008/INTERO.pdf" },
  conto25: { name: "Camera dei deputati · Conto consuntivo 2025 (Doc. VIII n. 7)", url: "https://documenti.camera.it/_dati/leg19/lavori/documentiparlamentari/indiceetesti/008/007/INTERO.pdf" },
  sky: { name: "Sky TG24 (16/07/2026)", url: "https://tg24.sky.it/politica/2026/07/16/elezioni-anticipate-pensioni-parlamentari" },
};

// 🇪🇸
const PRES = 101283.36, VICE = 95196.36, MIN = 89361.36; // Hacienda 2027, al año
const ochenta = (n: number) => r2(n * 0.8);
const mes80 = (n: number) => r2((n * 0.8) / 12);
const DOTACION = 298320; // para todos los expresidentes
const CONSEJO = 134446.24;
// 🇮🇹 bilancio Camera 2026, previsioni di competenza (euro)
const VIT = { diretti: 64000000, reversibilita: 25000000, pensioni: 25500000, pensRev: 1500000, senato: 14100000 };
const TOT26 = 130100000, TOT25 = 129700000, TOT27 = 132400000;
const mlnIt = (n: number) => `${num(n / 1e6, 1)} milioni`;
const VITALIZI = VIT.diretti + VIT.reversibilita; // 89 milioni

export const ES: Domanda = {
  lang: "es",
  path: "/cuanto-cobra-un-expresidente/",
  gemella: "/pensione-parlamentari-vitalizi/",
  title: "¿Cuánto cobra un expresidente del Gobierno? ¿De por vida?",
  description: "¿Sueldo para toda la vida? No exactamente. Cuánto cobra un expresidente, durante cuántos meses y qué le queda después: oficina, coche y escolta.",
  keywords: ["cuánto cobra un expresidente del gobierno", "paga vitalicia presidente del gobierno", "cuánto cobra un expresidente al mes", "sueldo vitalicio expresidentes", "sueldo presidente del gobierno 2027"],
  tema: "Cuánto cobra un expresidente del Gobierno",
  hub: { nome: "Sueldos de políticos", path: "/sueldos-politicos/" },
  hero: { foto: "/photos/justice.jpg", alt: "Edificio institucional", kicker: "🏛️ Después del cargo · 2027", title: "¿CUÁNTO COBRA", highlight: "UN EXPRESIDENTE?", stat: eur(mes80(PRES)), statLabel: "brutos al mes, como máximo dos años" },
  dato: { data: "2027-01-01", fonte: F.hacienda },
  pubblicata: "2027-01-02",
  risposta: `Un expresidente del Gobierno puede cobrar el 80% de su sueldo durante un máximo de dos años. Con el sueldo de 2027 son ${eur(mes80(PRES))} brutos al mes (cálculo nuestro con la tabla de Hacienda). No es un sueldo para toda la vida. Pero la ley sí prevé una pensión vitalicia al llegar a la edad de jubilación, y la oficina, el coche y la seguridad no tienen fecha de fin.`,
  spiega: [
    "Cuando un presidente deja el cargo, la ley le da una ayuda por un tiempo. Es dinero para cubrir el tiempo hasta que vuelva a trabajar.",
    "Dura tanto como estuvo en el cargo, y nunca más de 24 meses. Si empieza a cobrar otro sueldo, público o privado, la pierde.",
    "Ojo: cuando lees «75.000 euros de por vida», no es un sueldo. Es dinero para pagar la oficina.",
  ],
  blocchi: [
    { titolo: "💶 Cuánto es ese 80%", sotto: "Con los sueldos de 2027. Brutos. La misma regla vale para vicepresidentes y ministros.", tabella: { testa: ["Cargo", "Sueldo al año", "Al dejarlo, al mes"], righe: [["Presidente del Gobierno", eur(PRES), eur(mes80(PRES))], ["Vicepresidente", eur(VICE), eur(mes80(VICE))], ["Ministro", eur(MIN), eur(mes80(MIN))]] }, testi: [`Para un presidente serían ${eur(ochenta(PRES))} en un año. Paga IRPF, como una nómina. El 80% es cálculo nuestro; los sueldos son de Hacienda.`], fonti: [F.hacienda, F.ley74, F.ley3] },
    { titolo: "🔎 ¿Existe la «paga vitalicia»?", tono: "amber", testi: ["Como sueldo, no: la ley lo corta a los 24 meses.", "Como pensión, la ley dice que sí. Una norma de 1980 prevé una pensión vitalicia al llegar a la edad de jubilación: el 80% del sueldo de un ministro. No se puede cobrar a la vez que la ayuda de los 24 meses. No hemos encontrado ningún documento que diga quién la cobra hoy, así que no damos más cifras."], fonti: [F.ley74, F.rd405] },
    { titolo: "🏢 Lo que sí se queda", sotto: "El real decreto no le pone fecha de fin.", punti: ["Dos personas de apoyo.", "Dinero para la oficina y el alquiler.", "Coche con conductor.", "La seguridad que decida el Ministerio del Interior."], testi: [`¿Cuánto es el dinero de la oficina? En los Presupuestos hay ${eur(DOTACION)} para todos los expresidentes juntos. Entre cuatro salen ${eur(DOTACION / 4)} para cada uno, que es la cifra que da Maldita.es.`], fonti: [F.rd405, F.pge, F.maldita] },
    { titolo: "⚖️ La otra puerta: el Consejo de Estado", tono: "cyan", testi: [`Un expresidente puede entrar en el Consejo de Estado para toda la vida, si quiere. Ahí sí hay sueldo: ${eur(CONSEJO)} brutos en 2026. Pero es por trabajar allí, y no se puede sumar a la ayuda de los 24 meses.`, "¿Quién lo usa? En octubre de 2026, nadie. Lo dice la propia web del Consejo."], fonti: [F.consejo] },
    { titolo: "🇮🇹 ¿Y en Italia?", tono: "violet", testi: [`Allí el debate es otro: los «vitalizi», las viejas pensiones de los diputados. La Cámara italiana prevé ${num(VITALIZI / 1e6)} millones de euros para pagarlas en 2026. Desde 2012 ya no se crean nuevas.`], fonti: [F.bilancio26], link: { href: "/pensione-parlamentari-vitalizi/", t: "Las cuentas italianas" } },
  ],
  condividi: `🏛️ ¿Un expresidente cobra de por vida? El sueldo, no: el 80% y como mucho dos años. Lo que no caduca es otra cosa 👀`,
  faq: [
    { q: "¿Cuánto cobra un expresidente del Gobierno al mes?", a: `Con el sueldo de 2027, ${eur(mes80(PRES))} brutos al mes, durante un máximo de 24 meses. Es el 80% de lo que cobra un presidente en activo (cálculo nuestro).` },
    { q: "¿Los expresidentes tienen una paga vitalicia?", a: "El sueldo se acaba a los 24 meses como máximo. Pero la ley de 1980 prevé una pensión vitalicia al llegar a la edad de jubilación. No hemos encontrado quién la cobra hoy. Tampoco tienen fecha de fin la oficina, las dos personas de apoyo, el coche y la seguridad." },
    { q: "¿Cuánto cobra el presidente del Gobierno en 2027?", a: `${eur(PRES)} brutos al año, según la tabla de Hacienda. Son 12 pagas de ${eur(r2(PRES / 12))}, sin extras.` },
    { q: "¿Puede un expresidente trabajar y cobrar a la vez?", a: "Puede trabajar, pero entonces pierde la ayuda. No se puede sumar a otro sueldo, sea público o privado, ni a una pensión de jubilación." },
    { q: "¿Y los ministros, cobran algo al dejar el cargo?", a: `Sí, la misma regla: el 80% del sueldo durante el tiempo que estuvieron, y como mucho 24 meses. Con el sueldo de 2027 son ${eur(mes80(MIN))} brutos al mes (cálculo nuestro).` },
    { q: "¿Cuánto cobra un expresidente en el Consejo de Estado?", a: `${eur(CONSEJO)} brutos al año en 2026, si decide entrar. En octubre de 2026 no había ninguno.` },
  ],
  altre: [
    { href: "/sueldos-politicos/", t: "¿Cuánto cobra un político?" },
    { href: "/cuanto-cobra-un-ministro/", t: "¿Cuánto cobra un ministro?" },
    { href: "/cuanto-cobra-un-presidente-autonomico/", t: "¿Y tu presidente autonómico?" },
  ],
};

export const IT: Domanda = {
  lang: "it",
  path: "/pensione-parlamentari-vitalizi/",
  gemella: "/cuanto-cobra-un-expresidente/",
  title: "Vitalizi e pensione dei parlamentari: quanto ci costano?",
  description: `I vitalizi non si danno più dal 2012, ma la Camera li paga ancora. Quanti milioni nel 2026? E un deputato di oggi, quando prende la pensione?`,
  keywords: ["vitalizi parlamentari", "pensione parlamentari", "quanto prende di pensione un parlamentare", "pensione parlamentari dopo 5 anni", "quanto costano i vitalizi", "pensione deputato dopo una legislatura"],
  tema: "Vitalizi e pensione dei parlamentari",
  hub: { nome: "Stipendi dei politici", path: "/stipendi-politici/" },
  hero: { foto: "/photos/justice.jpg", alt: "Edificio istituzionale", kicker: "🏛️ Dopo la carica · 2026-2027", title: "QUANTO CI COSTANO", highlight: "I VITALIZI?", stat: `${num(VITALIZI / 1e6)} mln €`, statLabel: "previsti dalla sola Camera per il 2026" },
  dato: { data: "2026-06-17", fonte: F.bilancio26 },
  pubblicata: "2027-01-02",
  risposta: `La Camera prevede ${num(VITALIZI / 1e6)} milioni di euro per i vitalizi nel 2026: ${num(VIT.diretti / 1e6)} agli ex deputati e ${num(VIT.reversibilita / 1e6)} ai loro familiari. Con le pensioni nuove si arriva a ${mlnIt(TOT26)}. Dal 2012 il vitalizio non c'è più: chi entra oggi ha una pensione calcolata sui contributi versati.`,
  spiega: [
    "Il vitalizio era un assegno a vita per chi era stato in Parlamento, con regole tutte sue.",
    "Dal 1° gennaio 2012 è finito. Chi è arrivato dopo ha una pensione calcolata sui contributi: più versi, più prendi.",
    "Il punto che sfugge: i vecchi vitalizi si pagano ancora. Sono stati ricalcolati al ribasso dal 2019, ma restano la fetta più grossa del conto.",
  ],
  blocchi: [
    { titolo: "📊 Quanto prevede di pagare la Camera agli ex deputati", sotto: "Previsione 2026, in milioni di euro. Solo la Camera: il Senato ha un bilancio suo.", tabella: { testa: ["Voce", "Milioni di €"], righe: [["Vitalizi agli ex deputati", num(VIT.diretti / 1e6, 1)], ["Vitalizi ai familiari (reversibilità)", num(VIT.reversibilita / 1e6, 1)], ["Pensioni nuove agli ex deputati", num(VIT.pensioni / 1e6, 1)], ["Pensioni nuove ai familiari", num(VIT.pensRev / 1e6, 1)], ["Quote rimborsate al Senato", num(VIT.senato / 1e6, 1)], ["Totale", num(TOT26 / 1e6, 1)]] }, testi: [`Nel 2025 il totale era ${mlnIt(TOT25)}, ma 12 erano soldi messi da parte per rifare i conti dei vecchi vitalizi. Per il 2027 la Camera ne prevede ${num(TOT27 / 1e6, 1)}.`], fonti: [F.bilancio26, F.conto25] },
    { titolo: "🧓 Quando scatta la pensione di un deputato di oggi", sotto: "Le regole per chi è entrato dal 2012 in poi.", punti: ["Servono almeno 5 anni effettivi di mandato.", "Arriva a 65 anni.", "Ogni anno di mandato in più abbassa l'età di un anno, fino a 60.", "Ogni mese il deputato versa l'8,80% dell'indennità."], testi: ["Chi c'era prima del 2012 ha un sistema misto: una parte con le regole vecchie, una con le nuove."], fonti: [F.camera] },
    { titolo: "📅 Cosa succede ad aprile 2027?", tono: "amber", testi: ["Sky TG24 scrive che chi è alla prima legislatura matura il diritto alla pensione il 14 aprile 2027, cioè dopo 4 anni, 6 mesi e un giorno. La pagina della Camera parla di 5 anni effettivi. Da dove nasce la differenza non l'abbiamo ancora verificato sul regolamento, quindi te le diciamo tutte e due."], fonti: [F.sky, F.camera] },
    { titolo: "❓ Cosa manca", tono: "rose", testi: ["Quante persone prendono ancora il vitalizio: un numero ufficiale aggiornato non l'abbiamo trovato. Quelli che girano sono di anni diversi e non si possono sommare. Per il Senato abbiamo solo cifre di giornale, quindi qui non ci sono."] },
    { titolo: "🇪🇸 E in Spagna?", tono: "violet", testi: [`Lì la discussione è sugli ex presidenti del Governo. Possono prendere l'80% dello stipendio, al massimo per due anni: con le cifre del 2027 sono ${eur(mes80(PRES))} lordi al mese. Poi restano ufficio, auto e scorta, e la legge prevede una pensione all'età giusta.`], fonti: [F.hacienda, F.ley74], link: { href: "/cuanto-cobra-un-expresidente/", t: "Il caso spagnolo" } },
  ],
  condividi: `🏛️ I vitalizi non esistono più dal 2012, ma per quelli vecchi la Camera prevede ancora ${num(VITALIZI / 1e6)} milioni nel 2026. Ecco il conto, voce per voce 👀`,
  faq: [
    { q: "I vitalizi esistono ancora?", a: `Per chi entra oggi no: sono finiti il 1° gennaio 2012. Ma quelli vecchi si pagano ancora. La Camera prevede ${num(VITALIZI / 1e6)} milioni per il 2026, compresi quelli ai familiari.` },
    { q: "Dopo quanto un parlamentare prende la pensione?", a: "La Camera scrive: a 65 anni, con almeno 5 anni effettivi di mandato. Con più anni di mandato l'età scende, fino a 60." },
    { q: "Quanto prende di pensione un parlamentare dopo una legislatura?", a: "Una cifra ufficiale non c'è: dipende dai contributi versati e dall'età. I giornali danno importi molto diversi tra loro, quindi non ne scegliamo uno." },
    { q: "Quanto costano i vitalizi in tutto?", a: `Per la Camera, ${num(VITALIZI / 1e6)} milioni nel 2026. Con le pensioni nuove e il rimborso al Senato si sale a ${mlnIt(TOT26)}. Il Senato ha un conto suo, che non abbiamo ancora potuto leggere.` },
    { q: "I vitalizi sono stati tagliati?", a: "Sì. Dal 1° gennaio 2019 la Camera ha ricalcolato quelli vecchi sui contributi versati davvero." },
  ],
  altre: [
    { href: "/quanto-guadagna-un-deputato/", t: "Quanto guadagna un deputato" },
    { href: "/quanto-prende-un-pensionato/", t: "Quanto prende un pensionato" },
    { href: "/stipendi-politici/", t: "Quanto guadagna un politico" },
  ],
};
