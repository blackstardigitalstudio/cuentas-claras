// Ingreso mínimo vital (ES) e assegno di inclusione (IT): importi 2027, chi lo prende, quanto costa.
// Letto sui documenti il 2/01/2027.
//
// 🇪🇸 Importi 2027: CALCOLO con la Ley 19/2021 art. 13 sulla no contributiva di 10.045 € (RDL 46/2026). La stessa
//    formula ridà al centesimo i nove importi ufficiali 2026. ⚠️ Sostituire quando l'INSS pubblica la tabella.
//    Costo 2025: Cuentas anuales INSS 2025, programa 1205, voce 4850 + compensazioni a País Vasco e Navarra.
//    🚫 I 6.686 milioni di La Moncloa (2026) comprendono altre prestazioni familiari. 🚫 2.797 è la previsione vecchia.
//    🚫 Complemento infancia 2027: non pubblicato, e NON segue il +14,1%.
//    AIReF (52% che non lo chiede): il PDF non si è aperto, si cita il giornale.
// 🇮🇹 DL 48/2023 artt. 2-3 (testo vigente), legge 242/2026 comma 866 (−100 milioni di stanziamento, importi uguali).
//    Costo: Rendiconto INPS 2025 (speso davvero). Beneficiari: Appendice statistica INPS, giugno 2026.
// Le due spese non sono la stessa misura: niente classifica tra Paesi.

import { eur, num, r2, type Domanda } from "@/lib/domanda";

const F = {
  ley19: { name: "BOE · Ley 19/2021 del ingreso mínimo vital", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2021-21007" },
  rdl46: { name: "BOE · Real Decreto-ley 46/2026 (pensiones de 2027)", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-26373" },
  cuentas: { name: "Seguridad Social · Cuentas anuales del INSS 2025", url: "https://www.seg-social.es/descarga/es/03_TOMO%20III_01_INSS_25.pdf" },
  cuentas24: { name: "Cuentas del INSS 2024", url: "https://www.seg-social.es/descarga/es/03_TOMO%20III_01_INSS_24.pdf" },
  nomina: { name: "INSS · Nómina del IMV, noviembre de 2026", url: "https://www.seg-social.es/wps/wcm/connect/wss/de015dd1-d9ff-4f53-b407-99de6ed6d7dd/202611+COMPLETO+Dossier+comunidad+aut%C3%B3noma+y+provincia.pdf?MOD=AJPERES" },
  empleo: { name: "BOE · Real Decreto 789/2022, IMV y trabajo", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2022-15764" },
  capi: { name: "Ministerio de Inclusión (9/12/2026)", url: "https://www.inclusion.gob.es/w/el-ingreso-minimo-vital-protege-en-noviembre-a-mas-de-2-7-millones-de-personas-que-viven-en-cerca-de-880.000-hogares" },
  debate: { name: "El Debate (23/07/2026), que cita a la AIReF", url: "https://www.eldebate.com/economia/20260723/airef-concluye-imv-sigue-arrastrando-mismos-problemas-cinco-anos-despues-creacion_442850.html" },
  dl48: { name: "Normattiva · DL 48/2023, art. 3", url: "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legge:2023-05-04;48~art3!vig=" },
  manovra: { name: "Legge 242/2026 (Bilancio 2027), art. 1 comma 866", url: "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:legge:2026-12-30;242" },
  rendiconto: { name: "INPS · Relazione sul Rendiconto generale 2025", url: "https://www.inps.it/content/dam/inps-site/pdf/allegatinews/Relazione_rendiconto_generale_2025.pdf" },
  osserv: { name: "INPS · Osservatorio ADI e SFL, luglio 2026", url: "https://www.inps.it/content/dam/inps-site/pdf/dati-analisi-bilanci/osservatori-statistici/osservatorio-adi-sfl/Appendice_Statistica_ADI_SFL_Luglio_2026.pdf" },
  scheda: { name: "INPS · Assegno di inclusione", url: "https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.assegno-di-inclusione-adi.html" },
};

// 🇪🇸
const PNC_2027 = 10045;
const imv = (k: number) => r2((PNC_2027 / 12) * k);
const FAM: [string, number, number][] = [ // [famiglia, coefficiente, importo ufficiale 2026]
  ["1 adulto", 1, 733.6], ["2 personas", 1.3, 953.68], ["3 personas", 1.6, 1173.76], ["4 personas", 1.9, 1393.84], ["5 o más", 2.2, 1613.92],
  ["1 adulto y 1 menor", 1.52, 1115.07], ["1 adulto y 2 menores", 1.82, 1335.15], ["1 adulto y 3 menores", 2.12, 1555.23], ["1 adulto y 4 o más", 2.42, 1775.31],
];
const COSTE = { inss: 4520.2, todo: 4846.7, a2024: 3832.6, a2022: 2507.4 }; // milioni
const HOG = 879214, PERS = 2711251, MEDIA = 518.93, SOLO_CAPI = 354218;
const CCAA: [string, number, number][] = [["Andalucía", 271758, 496.92], ["C. Valenciana", 100991, 551.12], ["Cataluña", 88358, 488.09], ["Madrid", 73615, 578.53], ["Castilla-La Mancha", 41546, 447.9], ["Canarias", 40784, 514.06], ["Galicia", 40714, 515.17], ["Murcia", 39753, 446.79], ["Castilla y León", 38909, 509.8], ["Extremadura", 34219, 443.4], ["País Vasco", 27624, 667.33]];
// 🇮🇹
const ADI = { a2024: 4442, a2025: 5612, sfl: 439 };
const NUCLEI = 690260, PERSONE = 1587182, MEDIA_IT = 672;
const REG: [string, number, number][] = [["Campania", 167723, 725], ["Sicilia", 142594, 711], ["Puglia", 70028, 673], ["Lazio", 57381, 658], ["Calabria", 52276, 675], ["Lombardia", 42028, 599], ["Piemonte", 32285, 631], ["Sardegna", 24040, 617], ["Emilia-Romagna", 17471, 567], ["Toscana", 16959, 583], ["Veneto", 14032, 565]];
const SOLA = r2(6500 / 12), AFF = r2(3640 / 12), ANZ = r2(8190 / 12), AFF_ANZ = r2(1950 / 12);

export const ES: Domanda = {
  lang: "es",
  path: "/ingreso-minimo-vital/",
  gemella: "/assegno-di-inclusione/",
  title: "Ingreso mínimo vital (IMV) 2027: ¿cuánto por familia?",
  description: "El ingreso mínimo vital sube un 14,1% en 2027. Cuánto toca según tu familia, cuánta gente lo cobra y cuánto paga el Estado de verdad.",
  keywords: ["imv 2027 cuantía", "imv 2027 tabla", "ingreso mínimo vital 2027", "cuánto le cuesta al estado el ingreso mínimo vital", "cuánto se cobra de ingreso mínimo vital", "imv y trabajo"],
  tema: "Ingreso mínimo vital 2027: importes y coste",
  hub: { nome: "En qué se gasta el dinero público", path: "/en-que-se-gasta-el-dinero-publico/" },
  hero: { foto: "/photos/money.jpg", alt: "Monedas de euro", kicker: "🤝 Ayudas · 2027", title: "INGRESO MÍNIMO VITAL:", highlight: "¿CUÁNTO SE COBRA?", stat: eur(imv(1)), statLabel: "al mes como máximo para un adulto solo (2027)" },
  dato: { data: "2026-12-16", fonte: F.rdl46 },
  pubblicata: "2027-01-02",
  risposta: `En 2027 un adulto que vive solo puede cobrar hasta ${eur(imv(1))} al mes, y una familia de cuatro, hasta ${eur(imv(1.9))}. Es cálculo nuestro con la fórmula de la ley. Son topes: si tienes otros ingresos, cobras solo la diferencia. Al Estado le costó unos ${num(COSTE.todo)} millones en 2025.`,
  spiega: [
    "Piensa en un vaso con una marca. La ley dice hasta dónde tiene que llegar el agua en tu casa. Si tus ingresos lo llenan a medias, el Estado pone lo que falta.",
    `Por eso mucha gente no llega al tope. La media es de ${eur(MEDIA)} al mes por familia, contando a quien cobra solo el extra por los hijos.`,
    "No sale de lo que cotizan los trabajadores: lo paga el Estado con impuestos.",
  ],
  blocchi: [
    { titolo: "📊 IMV 2027: lo máximo según tu familia", sotto: "Euros al mes. Lo de 2026 es la tabla oficial. Lo de 2027 es cálculo nuestro con la fórmula de la ley.", tabella: { testa: ["Familia", "2026", "2027"], righe: FAM.map(([f, k, a]) => [f, eur(a), eur(imv(k))]) }, testi: [`Con una discapacidad del 65% o más se suman unos ${num(imv(0.22))} € al mes.`, "Las cuatro últimas filas son para familias con un solo adulto a cargo de los menores. La Seguridad Social todavía enseña la tabla de 2026. Nuestra fórmula da al céntimo esas cifras, así que la de 2027 puede variar en un céntimo."], fonti: [F.ley19, F.rdl46] },
    { titolo: "👶 Y si tienes hijos", tono: "cyan", testi: ["Hay un extra por cada menor. En 2026 era de 115 € al mes con menos de 3 años, 80,50 € de 3 a 5 años y 57,50 € de 6 a 17. La cifra de 2027 no la hemos encontrado.", "Ese extra lo pueden pedir también familias que ganan algo más y no cobran el resto."], fonti: [F.capi] },
    { titolo: "💶 Lo que paga el Estado", sotto: "Dinero pagado de verdad, no previsto. Millones de euros, sin País Vasco y Navarra, que lo gestionan aparte.", tabella: { testa: ["Año", "Millones de €"], righe: [["2022", num(COSTE.a2022, 1)], ["2024", num(COSTE.a2024, 1)], ["2025", num(COSTE.inss, 1)]] }, testi: [`Con País Vasco y Navarra, 2025 sube a unos ${num(COSTE.todo)} millones (suma nuestra). Si lees que cuesta 2.800 millones, es lo que se había previsto, no lo que se gastó.`], fonti: [F.cuentas, F.cuentas24] },
    { titolo: "👨‍👩‍👧 Quién lo cobra", sotto: "Noviembre de 2026. Las comunidades con más familias; la última columna es la media al mes.", tabella: { testa: ["Comunidad", "Familias", "Media"], righe: CCAA.map(([c, h, m]) => [c, num(h), eur(m)]) }, testi: [`En toda España son ${num(HOG)} familias y ${num(PERS)} personas. De esas familias, ${num(SOLO_CAPI)} cobran solo el extra por los hijos, unos 124 € de media.`, "Las comunidades grandes salen arriba porque tienen más gente."], fonti: [F.nomina] },
    { titolo: "🔎 Cuatro cosas que se dicen", tono: "amber", punti: ["«Si trabajas, lo pierdes». No siempre. Si ya lo cobrabas, los primeros 6.000 € que ganes de más en un año no te lo bajan.", "«Con casa propia no te lo dan». La casa en la que vives no cuenta. Otras, sí.", "«Lo pagan las cotizaciones». No: lo paga el Estado con impuestos.", "«Es solo para extranjeros». De cada 100 titulares, 83 son españoles."], fonti: [F.empleo, F.ley19, F.nomina] },
    { titolo: "🙈 ¿Y los que no lo piden?", tono: "rose", testi: ["Más de la mitad de las familias con derecho no lo piden: el 52% en 2025. Es un cálculo de la AIReF, el organismo que vigila las cuentas públicas. Lo leemos en la prensa porque su web no se nos ha abierto."], fonti: [F.debate] },
    { titolo: "🇮🇹 ¿Y en Italia?", tono: "violet", testi: [`Allí se llama «assegno di inclusione» y costó ${num(ADI.a2025)} millones en 2025. Es más estricto: hace falta que en casa haya un menor, una persona con discapacidad, alguien de 60 años o más, o un caso seguido por los servicios sociales.`], fonti: [F.rendiconto, F.scheda], link: { href: "/assegno-di-inclusione/", t: "Cómo funciona en Italia" } },
  ],
  condividi: `🤝 El ingreso mínimo vital costó unos ${num(COSTE.todo)} millones en 2025. ¿Cuánto toca por familia en 2027? 👀 Datos oficiales`,
  faq: [
    { q: "¿Cuánto es el ingreso mínimo vital en 2027?", a: `Para un adulto solo, hasta ${eur(imv(1))} al mes. Dos personas, ${eur(imv(1.3))}; tres, ${eur(imv(1.6))}; cuatro, ${eur(imv(1.9))}; cinco o más, ${eur(imv(2.2))}. Es cálculo nuestro con la fórmula de la ley.` },
    { q: "¿Cuánto le cuesta al Estado el ingreso mínimo vital al año?", a: `En 2025 se pagaron ${num(COSTE.inss, 1)} millones de euros desde la Seguridad Social, y unos ${num(COSTE.todo)} contando País Vasco y Navarra. En 2024 la Seguridad Social pagó ${num(COSTE.a2024, 1)}.` },
    { q: "¿Cuánta gente cobra el ingreso mínimo vital?", a: `${num(HOG)} familias, en las que viven ${num(PERS)} personas. Son datos del INSS de noviembre de 2026.` },
    { q: "¿Se puede trabajar y cobrar el IMV?", a: "Sí. Si ya lo cobrabas, los primeros 6.000 € que ganes de más en un año no cuentan. Por encima, cuenta solo una parte. Si lo pides por primera vez, tus ingresos tienen que estar por debajo del tope de tu familia." },
    { q: "¿Cuánto cobra de media una familia con IMV?", a: `${eur(MEDIA)} al mes en noviembre de 2026. La media baja porque muchas familias cobran solo el extra por los hijos.` },
    { q: "¿Cuánto sube el IMV en 2027?", a: "Un 14,1%, como las pensiones no contributivas. Un adulto solo pasa de 733,60 € a unos 837 € al mes." },
  ],
  altre: [
    { href: "/subida-pensiones-2027/", t: "Subida de las pensiones 2027" },
    { href: "/en-que-se-gasta-el-dinero-publico/", t: "¿En qué se gasta el dinero público?" },
    { href: "/cuanto-cobra-un-jubilado/", t: "¿Cuánto cobra un jubilado?" },
  ],
};

export const IT: Domanda = {
  lang: "it",
  path: "/assegno-di-inclusione/",
  gemella: "/ingreso-minimo-vital/",
  title: "Assegno di inclusione 2027: importi e costo per lo Stato",
  description: "Quanto prende una persona sola? E se vive in affitto? Gli importi 2027, chi ne ha diritto e quanto ha speso davvero lo Stato.",
  keywords: ["assegno di inclusione 2027", "assegno di inclusione 2027 importi", "quanto costa allo stato l'assegno di inclusione", "assegno di inclusione quanto si prende", "assegno di inclusione requisiti 2027", "adi 2027"],
  tema: "Assegno di inclusione 2027: importi e costo",
  hub: { nome: "Dove vanno i soldi pubblici", path: "/dove-vanno-i-soldi-pubblici/" },
  hero: { foto: "/photos/money.jpg", alt: "Monete da un euro", kicker: "🤝 Aiuti · 2027", title: "ASSEGNO DI INCLUSIONE:", highlight: "QUANTO SI PRENDE?", stat: eur(SOLA), statLabel: "al mese al massimo: persona sola sotto i 67 anni, senza affitto" },
  dato: { data: "2026-12-30", fonte: F.manovra },
  pubblicata: "2027-01-02",
  risposta: `Nel 2027 una persona sola sotto i 67 anni, senza redditi, può arrivare a ${eur(SOLA)} al mese, più un aiuto per l'affitto fino a ${eur(AFF)}. Gli importi sono quelli di prima: non aumentano. In media, a giugno 2026, una famiglia prendeva ${eur(MEDIA_IT)}. Allo Stato è costato ${num(ADI.a2025)} milioni di euro nel 2025.`,
  spiega: [
    "Pensa a un bicchiere con una tacca. La legge dice fin dove deve arrivare l'acqua in casa tua. Se i tuoi soldi lo riempiono a metà, lo Stato mette il resto.",
    "Non basta avere pochi soldi. In famiglia ci deve essere un minore, una persona con disabilità, qualcuno di almeno 60 anni, o una situazione seguita dai servizi sociali.",
    "Chi non rientra, tra i 18 e i 59 anni, può avere un altro aiuto: 500 € al mese mentre segue un corso.",
  ],
  blocchi: [
    { titolo: "📊 Quanto si prende nel 2027", sotto: "Euro al mese, per chi non ha altri redditi. Calcolo nostro sulle cifre di legge, che sono annuali.", tabella: { testa: ["Chi", "Senza affitto", "In affitto, fino a"], righe: [["Persona sola", eur(SOLA), eur(r2(SOLA + AFF))], ["Persona sola, 67 anni o più", eur(ANZ), eur(r2(ANZ + AFF_ANZ))]] }, testi: ["Con più persone in casa la cifra sale: 15% in più per ognuno dei primi due figli minori, 40% per un altro adulto di almeno 60 anni, 50% per una persona con disabilità. Sono cifre massime: se hai dei redditi, ricevi la differenza.", "Per chiedere l'aiuto serve un ISEE sotto i 10.140 €."], fonti: [F.dl48, F.scheda] },
    { titolo: "✂️ Nel 2027 lo tagliano?", tono: "amber", testi: ["L'assegno no, i soldi messi da parte sì. La legge di Bilancio toglie 100 milioni l'anno al fondo, in base ai controlli sulla spesa. Gli importi e le regole non cambiano."], fonti: [F.manovra] },
    { titolo: "💶 Quanto ha speso lo Stato", sotto: "Soldi usciti davvero, in milioni di euro.", tabella: { testa: ["Anno", "Aiuto", "Milioni di €"], righe: [["2022", "Reddito di cittadinanza", num(8039)], ["2023", "Reddito di cittadinanza", num(6688)], ["2024", "Assegno di inclusione", num(ADI.a2024)], ["2025", "Assegno di inclusione", num(ADI.a2025)]] }, testi: [`A parte c'è il sostegno per chi segue un corso: ${num(ADI.sfl)} milioni nel 2025. Nel 2022 e 2023 la cifra comprende anche la pensione di cittadinanza.`], fonti: [F.rendiconto] },
    { titolo: "👨‍👩‍👧 Chi lo prende", sotto: "Giugno 2026. Le Regioni con più famiglie; l'ultima colonna è la media al mese.", tabella: { testa: ["Regione", "Famiglie", "Media"], righe: REG.map(([r, n, m]) => [r, num(n), eur(m)]) }, testi: [`In tutta Italia sono ${num(NUCLEI)} famiglie e ${num(PERSONE)} persone.`], fonti: [F.osserv] },
    { titolo: "🔎 Tre cose che si dicono", tono: "cyan", punti: ["«Se lavori lo perdi». Non subito: se trovi un lavoro mentre lo prendi, i primi 3.000 € lordi l'anno non lo riducono. Se ti assumono, avvisa l'INPS entro 30 giorni. Se ti metti in proprio, entro il giorno prima: altrimenti perdi l'aiuto.", "«Puoi rifiutare tutte le offerte». No. Chi è tenuto a cercare lavoro e dice no a un'offerta adeguata, senza un motivo valido, lo fa perdere a tutta la famiglia.", "«Va quasi tutto agli stranieri». A giugno 2026, 91 richiedenti su 100 erano cittadini italiani."], fonti: [F.dl48, F.scheda, F.osserv] },
    { titolo: "🇪🇸 E in Spagna?", tono: "violet", testi: [`Lì si chiama «ingreso mínimo vital» ed è costato circa ${num(COSTE.todo)} milioni nel 2025. Nel 2027 sale del 14,1%. Lo può chiedere anche un adulto solo, senza figli, di solito dai 23 anni.`], fonti: [F.cuentas, F.ley19], link: { href: "/ingreso-minimo-vital/", t: "Come funziona in Spagna" } },
  ],
  condividi: `🤝 L'assegno di inclusione è costato ${num(ADI.a2025)} milioni nel 2025. Quanto si prende nel 2027, e chi ne ha diritto? 👀 Dati INPS`,
  faq: [
    { q: "Quanto si prende con l'assegno di inclusione nel 2027?", a: `Una persona sola sotto i 67 anni, senza redditi, può arrivare a ${eur(SOLA)} al mese, e a ${eur(r2(SOLA + AFF))} se vive in affitto. Dai 67 anni la base è ${eur(ANZ)}. Con più persone in casa sale. La media vera, a giugno 2026, era di ${eur(MEDIA_IT)} a famiglia.` },
    { q: "Quanto costa allo Stato l'assegno di inclusione?", a: `${num(ADI.a2025)} milioni di euro nel 2025, contro i ${num(ADI.a2024)} del 2024, primo anno. Sono soldi usciti davvero, dal rendiconto dell'INPS.` },
    { q: "Chi ha diritto all'assegno di inclusione?", a: "Le famiglie con un ISEE sotto i 10.140 € in cui c'è almeno un minore, una persona con disabilità, una persona di almeno 60 anni, o qualcuno seguito dai servizi sociali. Contano anche i redditi e i beni della famiglia." },
    { q: "L'assegno di inclusione aumenta nel 2027?", a: "No. Le cifre sono fissate nella legge e non seguono l'inflazione. La Manovra 2027 riduce il fondo di 100 milioni l'anno, ma non tocca gli importi." },
    { q: "Si può lavorare con l'assegno di inclusione?", a: "Sì. Se ti assumono, i primi 3.000 € lordi l'anno non riducono l'assegno, e devi avvisare l'INPS entro 30 giorni. Se ti metti in proprio, devi avvisare entro il giorno prima di cominciare." },
    { q: "Quante famiglie prendono l'assegno di inclusione?", a: `${num(NUCLEI)} a giugno 2026, con ${num(PERSONE)} persone. È l'ultimo dato INPS che abbiamo trovato.` },
  ],
  altre: [
    { href: "/aumento-pensioni-2027/", t: "Aumento delle pensioni 2027" },
    { href: "/dove-vanno-i-soldi-pubblici/", t: "Dove vanno i soldi pubblici" },
    { href: "/quanto-prende-un-pensionato/", t: "Quanto prende un pensionato" },
  ],
};
