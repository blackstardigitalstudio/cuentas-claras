// Quanto prende un insegnante della scuola pubblica, Spagna e Italia. Tutto LORDO. Letto sui documenti il 2/01/2027.
//
// 🇪🇸 Maestro A2 nivel 21, secundaria A1 nivel 24. Base 2027: tabella di Hacienda. Totali per comunità: 2026, somma
//    nostra di sueldo + destino + específico (+ consolidación in Castilla y León; + voci fisse nel País Vasco).
//    🚫 NON sommare la base 2027 ai complementi 2026. 🚫 Andalucía solo sindacato, Cataluña e altre: non trovate.
//    Navarra ha un sistema suo (base diversa). Murcia e Baleares hanno voci in più: non sono in tabella.
//    ⚠️ Da rifare gennaio-marzo 2027, quando escono gli ordini regionali delle nóminas 2027.
// 🇮🇹 CCNL Istruzione e Ricerca 2025-2027 (ARAN, 1/07/2026): Tabella A2 (12 mesi + 13ª) e A3 (RPD), dal 1/01/2027.
//    Sostegno: il contratto non ha una tabella a parte.

import { eur, num, r2, type Domanda } from "@/lib/domanda";

const F = {
  hacienda: { name: "Ministerio de Hacienda · Retribuciones del personal funcionario 2027", url: "https://www.sepg.pap.hacienda.gob.es/sitios/sepg/es-ES/CostesPersonal/EstadisticasInformes/Documents/A%c3%91O%202027/Personal%20Funcionario%202027.pdf" },
  niveles: { name: "BOE · niveles de los cuerpos docentes", url: "https://boe.es/buscar/doc.php?id=BOE-A-1999-129" },
  madrid: { name: "Madrid, BOCM 9/02/2026", url: "https://www.bocm.es/boletin/CM_Orden_BOCM/2026/02/09/BOCM-20260209-6.PDF" },
  galicia: { name: "Galicia, DOG 26/01/2026", url: "https://www.xunta.gal/dog/Publicados/2026/20260126/AnuncioG0597-220126-0002_es.html" },
  valencia: { name: "C. Valenciana, DOGV 27/02/2026", url: "https://dogv.gva.es/datos/2026/02/27/pdf/2026_6352_es.pdf" },
  cyl: { name: "Castilla y León, BOCYL 5/01/2026", url: "https://bocyl.jcyl.es/boletines/2026/01/05/pdf/BOCYL-D-05012026-2-2.pdf" },
  aragon: { name: "Aragón, transparencia 2026", url: "https://www.aragon.es/transparencia/administracion-personal/personal-funcionario-docente" },
  pv: { name: "País Vasco, instrucción de septiembre de 2026", url: "https://www.euskadi.eus/contenidos/informacion/langile_nominas_servicio/es_def/adjuntos/Instruccion-retribuciones_sep_2026-.pdf" },
  aran: { name: "ARAN · Contratto Istruzione e Ricerca 2025-2027 (1/07/2026)", url: "https://www.aranagenzia.it/wp-content/uploads/2026/07/2026_07_01_CCNL_C_IR_2025-2027-completo.pdf" },
  aranNews: { name: "ARAN · Firmato il contratto della scuola", url: "https://www.aranagenzia.it/novita/firmato-il-ccnl-comparto-istruzione-e-ricerca-2025-2027/" },
};

// 🇪🇸
const BASE27 = { maestro: 1872.25, sec: 2211.62 }; // sueldo + destino, Hacienda 2027
const B26 = { maestro: 1199.52 + 592.11, sec: 1387.24 + 729.14 };
const ESP: [string, number, number][] = [["Madrid", 781.84, 798.41], ["Galicia", 779.29, 779.29], ["Castilla y León", 717.65 + 25.27, 718.99 + 27.04], ["Aragón", 740.23, 756.22], ["C. Valenciana", 737.37, 741.97]];
const CCAA: [string, number, number][] = [["País Vasco", 3035.22, 3513.94], ...ESP.map(([c, m, s]): [string, number, number] => [c, r2(B26.maestro + m), r2(B26.sec + s)])];
const [, mad] = CCAA;
// Sexenios 2026: valor de cada uno, al mes
const SEX: [string, number[]][] = [["Madrid", [93.28, 117.7, 156.82, 214.64, 63.2]], ["C. Valenciana", [128.37, 135.98, 155.54, 169.3, 98.42]], ["Galicia", [89.63, 115.22, 153.67, 217.64, 64]], ["Castilla y León", [70.22, 88.56, 124.87, 251.87, 144.8]], ["Aragón", [96.53, 114.53, 143.73, 162.77, 60.09]]];
// 🇮🇹 Tabella A2: [anni, infanzia e primaria, media, superiori laureato]; RPD mensile
const IT_T: [string, number, number, number, number][] = [
  ["0-8", 23742.4, 25699.16, 25699.16, 210.4], ["9-14", 26254.75, 28624.65, 29360.37, 210.4], ["15-20", 28458.31, 31179.99, 32130.11, 258.7],
  ["21-27", 30611.63, 33700.21, 35712.33, 258.7], ["28-34", 32747.78, 36210.87, 38076.73, 328.6], ["da 35", 34362.76, 38076.73, 39953.75, 328.6],
];
const m = (t: number, rpd: number) => r2(t / 12 + rpd);
const INIZIO = { pri: m(IT_T[0][1], IT_T[0][4]), sec: m(IT_T[0][2], IT_T[0][4]) };
const FINE = { pri: m(IT_T[5][1], IT_T[5][4]), sup: m(IT_T[5][3], IT_T[5][4]) };
const ATA: [string, number, number, number][] = [["Collaboratore scolastico", 18485.88, 23889.43, 94.6], ["Operatore", 19384.86, 24926.24, 94.6], ["Assistente (segreteria, tecnici)", 20606.44, 27586.61, 104.2], ["Funzionario", 26991.13, 41935.22, 116.6]];

export const ES: Domanda = {
  lang: "es",
  path: "/sueldo-profesor/",
  gemella: "/stipendio-insegnante/",
  title: "Sueldo de un profesor: ¿cuánto cambia según tu comunidad?",
  description: "Un maestro y un profesor de instituto no cobran lo mismo en Madrid que en el País Vasco. Las cifras de seis comunidades y la base de 2027.",
  keywords: ["sueldo profesor 2027", "sueldo maestro 2027", "cuánto cobra un profesor de instituto", "cuánto cobra un maestro", "sueldo profesor secundaria madrid", "sexenios profesores cuánto se cobra"],
  tema: "Sueldo de un profesor y de un maestro en España",
  hub: { nome: "Sueldos por profesión", path: "/sueldos-profesiones/" },
  hero: { foto: "/photos/spain.jpg", alt: "España", kicker: "🏫 Sueldos públicos · Escuela", title: "¿CUÁNTO COBRA", highlight: "UN PROFESOR?", stat: eur(mad[2]), statLabel: "brutos al mes en un instituto de Madrid, al empezar (2026)" },
  dato: { data: "2027-01-01", fonte: F.hacienda },
  pubblicata: "2027-01-02",
  risposta: `En Madrid, un profesor de instituto que empezaba en 2026 cobraba ${eur(mad[2])} brutos al mes, y un maestro, ${eur(mad[1])}. En el País Vasco, entre 460 y 600 € más. Aparte hay dos pagas extra. Para 2027, falta que cada comunidad publique su tabla.`,
  spiega: [
    "La nómina de un profesor tiene dos partes. Una la fija el Estado y es la misma en casi todas partes. La otra la pone cada comunidad, y ahí está la diferencia.",
    "Un maestro da clase en infantil y primaria. Un profesor de secundaria, en el instituto. Están en grupos distintos, y por eso cobran distinto.",
    "Luego están los años: cada tres se suma un trienio, y cada seis un sexenio si has hecho formación.",
  ],
  blocchi: [
    { titolo: "📊 Seis comunidades, al empezar", sotto: "Euros brutos en un mes normal de 2026, sin trienios ni cargos. Suma nuestra con las tablas de cada comunidad.", tabella: { testa: ["Comunidad", "Maestro", "Secundaria"], righe: CCAA.map(([c, a, b]) => [c, eur(a), eur(b)]) }, testi: ["En el País Vasco se cobran desde el primer día dos sexenios, 316,77 €, y otro complemento: están incluidos. En las demás, los sexenios no están.", "Navarra, Murcia y Baleares reparten la nómina de otra forma, así que no las ponemos en la misma tabla. De las demás no hemos encontrado la tabla oficial completa."], fonti: [F.madrid, F.galicia, F.valencia, F.cyl, F.aragon, F.pv] },
    { titolo: "📈 Qué se sabe de 2027", tono: "cyan", testi: [`La parte común ya está publicada: ${eur(BASE27.maestro)} al mes para un maestro y ${eur(BASE27.sec)} para secundaria. Son el sueldo y el complemento de destino, con la subida del 4,5%.`, "La parte de cada comunidad sale entre enero y marzo. Hasta entonces, sumar una cifra de 2027 con otra de 2026 daría un número falso."], fonti: [F.hacienda, F.niveles] },
    { titolo: "🎓 Los sexenios: lo que suma cada uno", sotto: "Euros brutos al mes que añade el primero, el tercero y el cuarto sexenio, en 2026.", tabella: { testa: ["Comunidad", "1.º", "3.º", "4.º"], righe: SEX.map(([c, v]) => [c, num(v[0], 2), num(v[2], 2), num(v[3], 2)]) }, testi: ["Se van sumando. En Madrid, con los cinco sexenios, son " + eur(r2(SEX[0][1].reduce((a, b) => a + b, 0))) + " más al mes."], fonti: [F.madrid, F.valencia, F.galicia, F.cyl, F.aragon] },
    { titolo: "🇮🇹 ¿Y en Italia?", tono: "violet", testi: [`Allí el sueldo es igual en casi todo el país (Trento y Bolzano tienen reglas propias). En 2027 un maestro empieza con ${eur(INIZIO.pri)} brutos al mes y un profesor de instituto con ${eur(INIZIO.sec)}, más una paga extra. Sube solo con los años.`], fonti: [F.aran], link: { href: "/stipendio-insegnante/", t: "La tabla italiana, año a año" } },
  ],
  condividi: `🏫 Un profesor de instituto empieza con ${eur(mad[2])} brutos al mes en Madrid. ¿Y en tu comunidad? 👀`,
  faq: [
    { q: "¿Cuánto cobra un profesor de instituto?", a: `Depende de la comunidad. Al empezar, en 2026: ${eur(mad[2])} brutos al mes en Madrid, ${eur(CCAA[5][2])} en la Comunitat Valenciana y unos ${eur(CCAA[0][2])} en el País Vasco. Aparte hay dos pagas extra.` },
    { q: "¿Cuánto cobra un maestro de primaria?", a: `Al empezar, en 2026, ${eur(mad[1])} brutos al mes en Madrid y ${eur(CCAA[2][1])} en Galicia. En el País Vasco, unos ${eur(CCAA[0][1])}.` },
    { q: "¿Cuánto sube el sueldo de los profesores en 2027?", a: "Hasta un 4,5%, como el de los demás empleados públicos. La parte estatal ya está publicada. La de cada comunidad se publica en los primeros meses del año." },
    { q: "¿Qué es un sexenio?", a: "Un extra que se gana cada seis años de trabajo si haces formación. Hay cinco, y cada comunidad pone su precio. En Madrid el primero son 93,28 € brutos al mes." },
    { q: "¿Cuánto cobra un profesor en neto?", a: "No hay una cifra que valga para todos: depende de los hijos, la comunidad y el resto de tus ingresos. Las cifras de esta página son brutas." },
  ],
  altre: [
    { href: "/sueldos-profesiones/", t: "Sueldos por profesión" },
    { href: "/sueldo-enfermera/", t: "¿Cuánto cobra una enfermera?" },
    { href: "/impuestos-sueldo/", t: "¿Cuánto se queda el Estado?" },
  ],
};

export const IT: Domanda = {
  lang: "it",
  path: "/stipendio-insegnante/",
  gemella: "/sueldo-profesor/",
  title: "Stipendio insegnanti 2027: la tabella per anni di servizio",
  description: "Primaria, medie, superiori: quanto prende un insegnante nel 2027, da appena entrato a fine carriera. E bidelli e segreteria? Dal contratto ARAN.",
  keywords: ["stipendio insegnanti 2027", "stipendio insegnante scuola primaria", "quanto guadagna un insegnante", "stipendio insegnante scuola superiore", "aumento stipendio insegnanti gennaio 2027", "stipendio ata 2027", "stipendio collaboratore scolastico 2027"],
  tema: "Stipendio di un insegnante nel 2027",
  hub: { nome: "Stipendi per professione", path: "/stipendi-professioni/" },
  hero: { foto: "/photos/italy.jpg", alt: "Italia", kicker: "🏫 Stipendi pubblici · Scuola 2027", title: "QUANTO GUADAGNA", highlight: "UN INSEGNANTE?", stat: eur(INIZIO.pri), statLabel: "lordi al mese alla primaria, appena entrato" },
  dato: { data: "2026-07-01", fonte: F.aran },
  pubblicata: "2027-01-02",
  risposta: `Nel 2027 un insegnante di scuola primaria parte da ${eur(INIZIO.pri)} lordi al mese. Alle medie e alle superiori si parte da ${eur(INIZIO.sec)}. A fine carriera, dopo 35 anni, si arriva a ${eur(FINE.pri)} alla primaria e a ${eur(FINE.sup)} alle superiori. In più c'è la tredicesima.`,
  spiega: [
    "Lo stipendio di un insegnante non dipende da quanto è bravo. Dipende dal tipo di scuola e dagli anni di servizio. Trento e Bolzano hanno regole proprie.",
    "Ogni tot anni si sale di un gradino. I gradini sono sei, e l'ultimo arriva dopo 35 anni.",
    "Le cifre qui comprendono lo stipendio e un extra fisso che prendono tutti, ogni mese, per dodici mesi.",
  ],
  blocchi: [
    { titolo: "📊 Quanto si prende, gradino per gradino", sotto: "Euro lordi al mese dal 1° gennaio 2027, extra fisso compreso. La tredicesima è a parte. Conto nostro sulle tabelle del contratto.", tabella: { testa: ["Anni", "Primaria", "Medie", "Superiori"], righe: IT_T.map(([a, p, s, u, r]) => [a, num(m(p, r)), num(m(s, r)), num(m(u, r))]) }, testi: ["La scuola dell'infanzia ha le stesse cifre della primaria. Alle superiori la colonna è per chi insegna con la laurea; i diplomati hanno una tabella più bassa.", "Per il sostegno il contratto non ha una tabella a parte."], fonti: [F.aran] },
    { titolo: "📈 L'aumento di gennaio 2027", tono: "cyan", testi: ["È l'ultima tappa del contratto 2025-2027, firmato il 1° luglio 2026. A regime, dice l'ARAN, per i docenti fa in media 143 € lordi al mese in più, per 13 mesi."], fonti: [F.aranNews] },
    { titolo: "🧹 E chi non insegna?", sotto: "Personale ATA, euro lordi al mese nel 2027: appena entrati e dopo 35 anni. Extra fisso compreso.", tabella: { testa: ["Ruolo", "All'inizio", "Dopo 35 anni"], righe: ATA.map(([n, a, b, c]) => [n, eur(m(a, c)), eur(m(b, c))]) }, fonti: [F.aran] },
    { titolo: "🤔 E il netto?", tono: "amber", testi: ["Una cifra netta ufficiale non c'è: cambia con la famiglia, la regione e il comune. Ogni numero netto che trovi è una stima."], link: { href: "/tasse-stipendio/", t: "Quante tasse ti tolgono dallo stipendio" } },
    { titolo: "🇪🇸 E in Spagna?", tono: "violet", testi: [`Lì cambia da una comunità all'altra. Un professore delle superiori a Madrid partiva da ${eur(mad[2])} lordi al mese nel 2026. Gli stipendi sono più alti, ma anche le regole e le mensilità sono diverse: le pagas extra sono due.`], fonti: [F.madrid], link: { href: "/sueldo-profesor/", t: "Sei comunità spagnole a confronto" } },
  ],
  condividi: `🏫 Un insegnante di primaria parte da ${eur(INIZIO.pri)} lordi al mese nel 2027. E dopo 35 anni? 👀 La tabella dal contratto`,
  faq: [
    { q: "Quanto guadagna un insegnante di scuola primaria nel 2027?", a: `${eur(INIZIO.pri)} lordi al mese appena entrato, ${eur(FINE.pri)} dopo 35 anni. In più la tredicesima. Fonte: contratto ARAN 2025-2027.` },
    { q: "Quanto guadagna un professore delle superiori?", a: `Con la laurea parte da ${eur(INIZIO.sec)} lordi al mese nel 2027 e arriva a ${eur(FINE.sup)} dopo 35 anni. In più la tredicesima.` },
    { q: "Di quanto aumentano gli stipendi della scuola a gennaio 2027?", a: "Scatta l'ultima tappa del contratto firmato il 1° luglio 2026. In media, contando tutte le tappe, i docenti prendono 143 € lordi al mese in più, per 13 mesi. Lo dice l'ARAN." },
    { q: "Quanto guadagna un collaboratore scolastico nel 2027?", a: `${eur(m(ATA[0][1], ATA[0][3]))} lordi al mese all'inizio e ${eur(m(ATA[0][2], ATA[0][3]))} dopo 35 anni, più la tredicesima.` },
    { q: "Un insegnante di sostegno guadagna di più?", a: "Il contratto non prevede una tabella diversa per il sostegno. Lo stipendio segue il tipo di scuola e gli anni di servizio." },
  ],
  altre: [
    { href: "/stipendi-professioni/", t: "Stipendi per professione" },
    { href: "/stipendio-infermiere/", t: "Quanto guadagna un infermiere" },
    { href: "/quanti-dipendenti-pubblici-in-italia/", t: "Quanti sono i dipendenti pubblici" },
  ],
};
