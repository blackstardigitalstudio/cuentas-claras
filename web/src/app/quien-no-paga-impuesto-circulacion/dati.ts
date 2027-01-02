// Chi non paga la tassa dell'auto: bollo (IT) e impuesto de circulación, IVTM (ES). Letto sui documenti il 2/01/2027.
//
// 🇮🇹 Legge 242/2026 art. 1 commi 5-13 (GU n. 302 del 30/12/2026): esenzione PERMANENTE dal 1/01/2027, un solo veicolo
//    assicurato a persona fisica, auto a benzina o gasolio (anche ibride) fino a 80 kW compresi. Moto solo senza auto
//    fino a 80 kW. ⚠️ Molte pagine, anche di Regioni, dicono ancora «solo 2027»: era il DL 162/2026, abrogato.
//    Lombardia e Piemonte: chi ha l'addebito in banca deve revocarlo. Prima scadenza coperta: 1/02/2027.
//    Costo: comma 12 (2.293,5 milioni alle Regioni nel 2027). 13,2 milioni di auto e 168,4 € medi: UPB, Focus 5/2026.
//    Tariffe per kW: 2026 (le 2027 non sono uscite). Superbollo: soglia 200 kW solo per il 2027 (comma 147).
// 🇪🇸 RDLeg 2/2004 artt. 92-99: niente di nuovo per il 2027. Importi per città: 2026, consulta del Ministerio de Hacienda;
//    Madrid e Bilbao confermati per il 2027. 2.417,1 milioni nel 2024 sono derechos reconocidos: dire «vale», non «incassati».
//    🚫 «Le elettriche pagano il 25%» non è vero ovunque: lo decide il comune.

import { eur, num, r2, type Domanda } from "@/lib/domanda";

const F = {
  legge: { name: "Legge 242/2026, art. 1, commi 5-13 · Gazzetta Ufficiale n. 302 del 30/12/2026", url: "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:legge:2026-12-30;242" },
  upb: { name: "Ufficio parlamentare di bilancio · Focus 5/2026", url: "https://www.upbilancio.it/wp-content/uploads/2026/10/UPB_Focus-5_2026_Bollo-auto.pdf" },
  aci: { name: "ACI · Guida al bollo auto (31/12/2026)", url: "https://aci.gov.it/approfondimento/guida-al-bollo-auto/" },
  tariffe: { name: "ACI · Tariffario 2026 (Umbria, tariffa nazionale)", url: "https://aci.gov.it/app/uploads/2026/01/Tariffario-Umbria-2026.pdf" },
  lombardia: { name: "Regione Lombardia (29/12/2026)", url: "https://www.regione.lombardia.it/bollo-auto-e-tributi-regionali/tassa-automobilistica-bollo-auto/red-esenzione-tassa-auto-2027-ultime-novita" },
  piemonte: { name: "Regione Piemonte", url: "https://www.regione.piemonte.it/web/temi/tributi/tassa-automobilistica-bollo-auto/esenzione-dal-bollo-auto-2027" },
  disab: { name: "ACI · Esenzione dal bollo per le persone con disabilità", url: "https://aci.gov.it/approfondimento/disabilita-e-diritto-alla-mobilita/esenzione-pagamento-tassa-automobilistica-bollo-per-le-persone-con-disabilita/" },
  sicilia: { name: "Regione Siciliana (30/12/2026)", url: "https://www.regione.sicilia.it/la-regione-informa/bollo-auto-esenzione-anche-sicilia-fino-80-kw-prorogato-straccia-bollo" },
  dossier: { name: "Camera e Senato, dossier sulla legge di Bilancio 2027", url: "https://documenti.camera.it/leg19/dossier/pdf/ID0016hvol1.pdf" },
  gettito: { name: "Camera dei deputati, dossier su dati ACI", url: "https://documenti.camera.it/leg19/dossier/testi/D26162.htm" },
  trlrhl: { name: "BOE · Ley de Haciendas Locales (arts. 92-99)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2004-4214" },
  tipos: { name: "Ministerio de Hacienda · Consulta de tipos municipales 2026", url: "https://serviciostelematicosext.hacienda.gob.es/SGFAL/ConsultaTipos/" },
  madrid: { name: "Madrid, BOCM 30/12/2026", url: "https://www.bocm.es/boletin/CM_Orden_BOCM/2026/12/30/BOCM-20261230-84.PDF" },
  bilbao: { name: "Bilbao, ordenanzas fiscales 2027", url: "https://www.bilbao.eus/cs/Satellite?cid=3000679466&language=es&pagename=Bilbaonet%2FPage%2FBIO_ListadoCategorizado" },
  cifras: { name: "Ministerio de Hacienda · Haciendas Locales en Cifras 2024", url: "https://www.hacienda.gob.es/cdi/sgfal/hhll%20en%20cifras/hhll-en-cifras-2024.pdf" },
};

// 🇮🇹 tariffe 2026 per kW, Euro 4-5-6
const TAR = { naz: 2.58, lazio: 2.84, camp: 3.12 };
const KW = [50, 69, 80, 81];
const euro2 = (n: number) => `${num(n, 2)}\u00a0€`;
const COSTO = 2293.5, GETTITO = 7683, AUTO = 13.2, MEDIA = 168.4;
// 🇪🇸 [ciudad, 8-11,99 CV, 12-15,99 CV] 2026
const CIU: [string, number, number][] = [
  ["Barcelona", 68.16, 143.88], ["Málaga", 65.8, 138.9], ["Sevilla", 61, 130.93], ["Madrid", 59, 129], ["Alicante", 60.47, 128.37], ["Valencia", 58.87, 128.05], ["Zaragoza", 56.1, 123.6], ["Las Palmas", 56.57, 119.42],
];
const BASE: [string, number][] = [["Menos de 8", 12.62], ["De 8 a 11,99", 34.08], ["De 12 a 15,99", 71.94], ["De 16 a 19,99", 89.61], ["20 o más", 112]];

export const IT: Domanda = {
  lang: "it",
  path: "/chi-non-paga-il-bollo-auto/",
  gemella: "/quien-no-paga-impuesto-circulacion/",
  title: "Bollo auto 2027: chi non lo paga più, e chi sì",
  description: "Fino a 80 kW il bollo non si paga più, ma solo per un'auto a testa. Come controlli la tua, quanto risparmi e l'errore da evitare in banca.",
  keywords: ["chi non paga il bollo auto 2027", "bollo auto 2027", "bollo auto 2027 si paga o no", "esenzione bollo auto 80 kw", "bollo auto 80 kw quanti cavalli", "bollo moto 2027", "abolizione bollo auto 2027"],
  tema: "Chi non paga il bollo auto nel 2027",
  hub: { nome: "Dove vanno i soldi pubblici", path: "/dove-vanno-i-soldi-pubblici/" },
  hero: { foto: "/photos/money.jpg", alt: "Monete da un euro", kicker: "🚗 Tasse · Bollo auto 2027", title: "BOLLO AUTO:", highlight: "CHI NON LO PAGA?", stat: "80 kW", statLabel: "circa 109 cavalli: fino a qui è gratis, per un'auto a testa" },
  dato: { data: "2026-12-30", fonte: F.legge },
  pubblicata: "2027-01-02",
  risposta: `Dal 2027 non paga il bollo chi ha un'auto a benzina o diesel, anche ibrida, fino a 80 kW compresi: circa 109 cavalli. Vale per una sola auto a persona, e deve essere assicurata. Non serve fare domanda e non conta quanto guadagni. Non è solo per quest'anno: la legge non mette una scadenza.`,
  spiega: [
    "Prendi il libretto dell'auto e cerca la voce P.2. È la potenza in kW. Se c'è scritto 80 o meno, sei dentro. Con 81 paghi tutto.",
    "Hai due auto piccole? Ne esce una sola, e la sceglie la legge: quella con meno kW. L'altra si paga.",
    "Il trucco che costa caro: se paghi il bollo con l'addebito in banca, in Lombardia e Piemonte devi annullarlo tu. Altrimenti i soldi partono lo stesso.",
  ],
  blocchi: [
    { titolo: "✅ Chi è dentro e chi è fuori", punti: ["Dentro: auto a benzina o diesel fino a 80 kW, anche ibride o con l'impianto a gas in più. Anche usate, anche vecchie.", "Dentro: una moto a benzina, ma solo se non hai un'auto fino a 80 kW. In quel caso una sola moto.", "Dentro: un motorino, ma solo se non hai già un'auto o una moto esente.", "Fuori: la seconda auto, anche se è piccola.", "Fuori: le auto intestate a una società.", "Fuori: le auto senza assicurazione.", "Le elettriche pure hanno regole loro: questa legge non le riguarda."], fonti: [F.legge, F.aci] },
    { titolo: "♿ L'altra strada: la disabilità", tono: "cyan", testi: ["L'esenzione per le persone con disabilità c'era già e resta. Vale anche oltre gli 80 kW: fino a 2.000 di cilindrata a benzina, 2.800 diesel, 150 kW se l'auto è elettrica. Un veicolo solo, anche intestato al familiare che ha la persona a carico.", "Questa però va chiesta alla Regione. Auto storiche ed elettriche hanno regole che cambiano da Regione a Regione: guarda il sito della tua."], fonti: [F.disab] },
    { titolo: "📅 Da quando vale", tono: "amber", testi: ["Conta la data entro cui dovevi pagare. Se il termine cade dal 1° gennaio 2027 in poi, non paghi. Il bollo che scadeva entro il 31 dicembre 2026 si paga, anche se copre mesi del 2027. E chi l'ha già pagato non riceve rimborsi per quei mesi.", "All'inizio l'esenzione era solo per il 2027: lo diceva il decreto di settembre. La legge di Bilancio l'ha sostituito e non ha messo una scadenza."], fonti: [F.legge, F.aci] },
    { titolo: "💶 Quanto risparmi", sotto: "Euro l'anno per un'auto Euro 4, 5 o 6. Conto nostro con le tariffe del 2026.", tabella: { testa: ["Potenza", "Base", "Lazio", "Campania"], righe: KW.map((k) => [`${k} kW${k > 80 ? " (paga)" : ""}`, num(r2(k * TAR.naz), 2), num(r2(k * TAR.lazio), 2), num(r2(k * TAR.camp), 2)]) }, testi: ["«Base» è la tariffa nazionale, che usano per esempio Lombardia, Puglia e Umbria. Ogni Regione può cambiarla un po'."], fonti: [F.tariffe] },
    { titolo: "🏦 Attento all'addebito in banca", tono: "rose", testi: ["Lombardia e Piemonte lo scrivono chiaro: se non revochi l'addebito automatico, il bollo viene preso alla scadenza anche se sei esente. Se hai l'addebito in un'altra Regione, controlla sul suo sito."], fonti: [F.lombardia, F.piemonte] },
    { titolo: "🧾 Chi ci mette i soldi", tono: "cyan", testi: [`Il bollo va alle Regioni, e vale ${num(GETTITO)} milioni l'anno (stima ACI per il 2025). Per coprire il buco lo Stato dà alle Regioni ${num(COSTO, 1)} milioni nel 2027.`, `La relazione tecnica del governo, riportata dall'Ufficio parlamentare di bilancio, stima ${num(AUTO, 1)} milioni di auto esenti, con un risparmio medio di ${euro2(MEDIA)}.`], fonti: [F.legge, F.gettito, F.upb] },
    { titolo: "🗺️ Vale in tutte le Regioni?", testi: ["Sì nelle Regioni normali. Le Regioni e Province autonome che hanno il bollo come tassa propria devono fare un accordo con lo Stato. La Sicilia l'ha fatto: l'esenzione vale dal 2027. In Friuli-Venezia Giulia, Sardegna e Valle d'Aosta vale senza accordo. Per Trento e Bolzano i giornali dicono che l'accordo c'è, ma l'atto ufficiale non l'abbiamo trovato."], fonti: [F.sicilia, F.dossier] },
    { titolo: "🇪🇸 E in Spagna?", tono: "violet", testi: ["Lì la tassa la decide il comune, e una soglia sotto la quale non si paga non c'è. Per la stessa auto si può pagare molto o poco a seconda della città."], fonti: [F.trlrhl], link: { href: "/quien-no-paga-impuesto-circulacion/", t: "Quanto si paga nelle città spagnole" } },
  ],
  condividi: "🚗 Bollo auto: fino a 80 kW non si paga più, ma solo per un'auto a testa. E c'è un errore da evitare in banca 👀",
  faq: [
    { q: "Chi non paga il bollo auto nel 2027?", a: "Le persone che hanno un'auto a benzina o diesel, anche ibrida, fino a 80 kW compresi e assicurata. Vale per una sola auto a testa. Il reddito non conta." },
    { q: "80 kW quanti cavalli sono?", a: "Circa 109. Si divide per 0,736. Il dato che conta però sono i kW scritti sul libretto, alla voce P.2." },
    { q: "Bisogna fare domanda per non pagare il bollo?", a: "No: Lombardia e Piemonte lo confermano, l'esenzione parte da sola. Se però hai l'addebito in banca, devi revocarlo tu." },
    { q: "Le moto pagano il bollo nel 2027?", a: "Una moto a benzina è esente se non hai un'auto fino a 80 kW. Con l'auto piccola l'esenzione va all'auto, e la moto paga." },
    { q: "Ho due auto sotto gli 80 kW: pago?", a: "Una sì. È esente quella con meno kW. A pari potenza, quella con il bollo più basso." },
    { q: "L'esenzione dal bollo vale solo per il 2027?", a: "No. Il decreto di settembre diceva così, ma la legge di Bilancio 2027 l'ha sostituito con un'esenzione senza scadenza." },
    { q: "Ho già pagato il bollo nel 2026: mi rimborsano?", a: "No. Il bollo che scadeva entro il 31 dicembre 2026 resta dovuto per intero, anche se copre mesi del 2027." },
  ],
  altre: [
    { href: "/tasse-benzina/", t: "Quante tasse paghi sulla benzina" },
    { href: "/tasse-stipendio/", t: "Le tasse sullo stipendio" },
    { href: "/dove-vanno-i-soldi-pubblici/", t: "Dove vanno i soldi pubblici" },
  ],
};

export const ES: Domanda = {
  lang: "es",
  path: "/quien-no-paga-impuesto-circulacion/",
  gemella: "/chi-non-paga-il-bollo-auto/",
  title: "Impuesto de circulación 2027: ¿quién no paga y cuánto es?",
  description: "El mismo coche paga 119 € en una ciudad y casi 144 € en otra. Cuánto toca en ocho ciudades, quién está exento y qué descuentos puedes pedir.",
  keywords: ["impuesto de circulación 2027", "quién no paga el impuesto de circulación", "cuánto se paga de impuesto de circulación", "impuesto de circulación madrid 2027", "impuesto de circulación coche eléctrico", "exención impuesto de circulación discapacidad", "ivtm 2027"],
  tema: "Impuesto de circulación 2027: quién paga y cuánto",
  hub: { nome: "En qué se gasta el dinero público", path: "/en-que-se-gasta-el-dinero-publico/" },
  hero: { foto: "/photos/money.jpg", alt: "Monedas de euro", kicker: "🚗 Impuestos · Circulación 2027", title: "IMPUESTO DE CIRCULACIÓN:", highlight: "¿QUIÉN NO PAGA?", stat: eur(129), statLabel: "al año en Madrid por un coche medio (2027)" },
  dato: { data: "2026-12-30", fonte: { name: "Ministerio de Hacienda y ordenanza de Madrid", url: F.tipos.url } },
  pubblicata: "2027-01-02",
  risposta: "No paga quien tiene una discapacidad reconocida del 33% o más, por un solo coche y si lo pide. Tampoco las ambulancias, los autobuses urbanos y los tractores con cartilla. Los demás pagan lo que diga su ayuntamiento: en Madrid, 129 € al año por un coche de 12 a 15,99 caballos fiscales, también en 2027.",
  spiega: [
    "Este impuesto es de tu ayuntamiento. El Estado pone un precio mínimo, y cada ciudad puede subirlo hasta el doble.",
    "Cuentan los caballos fiscales, que no son los del anuncio del coche. Están en la ficha técnica. Un coche normal suele tener entre 8 y 16.",
    "Ojo: pagas en el municipio que sale en el permiso de circulación. Y cuenta quién tenía el coche el 1 de enero.",
  ],
  blocchi: [
    { titolo: "📊 Ocho ciudades, el mismo coche", sotto: "Euros al año en 2026, según los caballos fiscales (CV). El último dato completo del Ministerio de Hacienda.", tabella: { testa: ["Ciudad", "8-11,99 CV", "12-15,99 CV"], righe: CIU.map(([c, a, b]) => [c, euro2(a), euro2(b)]) }, testi: ["Madrid mantiene sus importes en 2027. De las demás no hemos leído todavía la ordenanza definitiva.", "Barcelona no puede subir más el tramo de 12 a 15,99: ya está en el máximo que permite la ley. Bilbao va aparte, porque Bizkaia tiene su propia norma: 153,25 € o 216,95 €, también en 2027."], fonti: [F.tipos, F.madrid, F.bilbao] },
    { titolo: "✅ Quién no paga", punti: ["Una persona con discapacidad del 33% o más, por un coche de uso propio. Hay que pedirlo.", "Vehículos especiales para personas con movilidad reducida: hasta 350 kilos y 45 km/h. Un coche normal adaptado no entra aquí.", "Ambulancias y vehículos sanitarios.", "Autobuses urbanos de más de nueve plazas.", "Tractores y maquinaria agrícola con su cartilla."], fonti: [F.trlrhl] },
    { titolo: "💡 Descuentos que dependen de tu ciudad", tono: "amber", punti: ["Hasta el 75% por el tipo de motor o de combustible: eléctricos, híbridos y otros.", "Hasta el 100% para coches históricos o de 25 años o más."], testi: ["«Hasta» quiere decir eso: cada ayuntamiento decide si lo da y cuánto. Un eléctrico no paga lo mismo en todas partes. Mira la ordenanza de tu municipio."], fonti: [F.trlrhl] },
    { titolo: "📏 El mínimo y el máximo", sotto: "Euros al año para un coche. El máximo es el doble del mínimo.", tabella: { testa: ["Caballos fiscales", "Mínimo", "Máximo"], righe: BASE.map(([c, v]) => [c, euro2(v), euro2(v * 2)]) }, fonti: [F.trlrhl] },
    { titolo: "🏛️ Cuánto dinero es", tono: "cyan", testi: ["En 2024 este impuesto supuso 2.417 millones de euros para los ayuntamientos. Es el segundo más grande, muy por detrás del IBI, que pasa de 15.000."], fonti: [F.cifras], link: { href: "/ranking/", t: "¿Y en qué lo gasta tu ayuntamiento?" } },
    { titolo: "🇮🇹 ¿Y en Italia?", tono: "violet", testi: ["Desde 2027 mucha gente ya no lo paga: está exento un coche de gasolina o diésel por persona, si no pasa de 80 kW, unos 109 caballos. Da igual lo que ganes."], fonti: [F.legge], link: { href: "/chi-non-paga-il-bollo-auto/", t: "Cómo funciona en Italia" } },
  ],
  condividi: "🚗 El mismo coche paga 119 € al año en Las Palmas y casi 144 € en Barcelona. ¿Y en tu ciudad? 👀",
  faq: [
    { q: "¿Quién no paga el impuesto de circulación?", a: "Quien tiene una discapacidad del 33% o más, por un solo vehículo y si lo solicita. También ambulancias, autobuses urbanos de más de nueve plazas y maquinaria agrícola con cartilla." },
    { q: "¿Cuánto se paga de impuesto de circulación en Madrid?", a: "129 € al año por un coche de 12 a 15,99 caballos fiscales. De 8 a 11,99 son 59 €, y de 16 a 19,99, 179 €. En 2027 no cambia." },
    { q: "¿Un coche eléctrico paga impuesto de circulación?", a: "Sí, pero con descuento en muchas ciudades. La ley permite hasta un 75%, y cada ayuntamiento decide cuánto da." },
    { q: "¿Los coches de más de 25 años pagan?", a: "Depende del ayuntamiento. La ley le permite quitar hasta el 100%, pero no le obliga." },
    { q: "Si vendo el coche en febrero, ¿quién paga el impuesto?", a: "Quien lo tenía el 1 de enero. El impuesto solo se reparte por trimestres si compras un coche nuevo, lo das de baja definitiva o te lo roban." },
    { q: "¿Sube el impuesto de circulación en 2027?", a: "El Estado no ha cambiado nada. Lo decide cada ayuntamiento. Madrid y Bilbao mantienen los mismos importes." },
  ],
  altre: [
    { href: "/impuestos-sueldo/", t: "¿Cuánto se queda el Estado de tu sueldo?" },
    { href: "/deuda-municipios/", t: "¿Cuánto debe tu ayuntamiento?" },
    { href: "/ranking/", t: "¿En qué gasta tu ciudad?" },
  ],
};
