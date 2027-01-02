// Quanto prendono guardia civil e policía (ES), carabiniere e poliziotto (IT), nel 2027.
// Cifre lette sui documenti il 2/01/2027.
//
// 🇪🇸 Hacienda, «Personal Funcionario 2027» (sueldo e complemento de destino, effetti 1/01/2027, +4,5%
//    del RDL 37/2026). Gruppi: LO 9/2015 art. 17.3 e Ley 29/2014 art. 105.2. Livelli: RD 950/2005,
//    allegato II. L'abbinamento grado → riga della tabella è NOSTRO.
//    🚫 Complemento específico 2027: nessuna fonte ufficiale lo pubblica per grado. Nel BOE c'è solo
//    quello del 2009 (RD 29/2009), che alcune accademie presentano come 2027: non usarlo.
//    ⚠️ Può arrivare uno 0,5% in più sul 2026 (RDL 14/2025): allora Hacienda rifà le tabelle.
// 🇮🇹 DPR 13/10/2026 n. 226, GU n. 283 del 4/12/2026, S.O. 44: stipendio annuo (12 mesi) e indennità
//    pensionabile (al mese) dal 1/01/2027. Parametri uguali per Polizia e Carabinieri.
//    🚫 Nessuna cifra netta: non ne esiste una ufficiale.

import { eur, num, r2, type Domanda } from "@/lib/domanda";

const F = {
  hacienda: { name: "Ministerio de Hacienda · Retribuciones del personal funcionario 2027", url: "https://www.sepg.pap.hacienda.gob.es/sitios/sepg/es-ES/CostesPersonal/EstadisticasInformes/Documents/A%c3%91O%202027/Personal%20Funcionario%202027.pdf" },
  rd950: { name: "BOE · Real Decreto 950/2005, retribuciones de las Fuerzas y Cuerpos de Seguridad del Estado", url: "https://www.boe.es/eli/es/rd/2005/07/29/950/con" },
  ley29: { name: "BOE · Ley 29/2014, personal de la Guardia Civil (art. 105)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2014-12408" },
  lo9: { name: "BOE · Ley Orgánica 9/2015, Policía Nacional (art. 17)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2015-8468" },
  rdl37: { name: "BOE · Real Decreto-ley 37/2026 (subida de 2027)", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-24119" },
  dpr: { name: "Gazzetta Ufficiale n. 283 del 4/12/2026 · DPR 13/10/2026 n. 226, Forze di polizia 2025-2027", url: "https://www.normattiva.it/eli/id/2026/12/04/26G00241/ORIGINAL" },
};

// [grado, al mese sueldo+destino, all'anno con le 2 pagas extra]
type GradoEs = [string, number, number];
const GC: GradoEs[] = [
  ["Guardia civil", 1427.87, 19734.76], ["Cabo y cabo primero", 1486.59, 20556.84], ["Cabo mayor", 1515.92, 20967.46],
  ["Sargento y sargento primero", 1828.26, 24917.04], ["Brigada y subteniente", 1919.93, 26200.42], ["Suboficial mayor", 1967.74, 26869.76],
  ["Teniente", 2211.62, 29852.48], ["Capitán", 2259.4, 30521.4], ["Comandante", 2489.94, 33748.96], ["Teniente coronel", 2537.74, 34418.16], ["Coronel", 2585.47, 35086.38],
];
const PN: GradoEs[] = [
  ["Policía", 1427.87, 19734.76], ["Oficial de policía", 1486.59, 20556.84], ["Subinspector", 1872.25, 25532.9],
  ["Inspector", 2211.62, 29852.48], ["Inspector jefe", 2259.4, 30521.4], ["Comisario y comisario principal", 2489.94, 33748.96],
];
const TRIENIO_C1 = 34.44;
const righeEs = (g: GradoEs[]) => g.map(([n, m, a]) => [n, eur(a), eur(m)]);

// [Polizia, Carabinieri, stipendio annuo su 12 mesi, indennità pensionabile al mese]
type GradoIt = [string, string, number, number];
const IT_G: GradoIt[] = [
  ["Agente", "Carabiniere", 21840.43, 648.56], ["Agente scelto", "Carabiniere scelto", 22514.84, 687.28], ["Assistente", "Appuntato", 23241.12, 739.89],
  ["Assistente capo", "Appuntato scelto", 24174.92, 808.57], ["Vice sovrintendente", "Vice brigadiere", 24226.79, 888.42], ["Sovrintendente", "Brigadiere", 25212.47, 892.6],
  ["Sovrintendente capo", "Brigadiere capo", 25783.12, 945.81], ["Vice ispettore", "Maresciallo", 25886.87, 920.43], ["Ispettore", "Maresciallo ordinario", 27183.81, 950.24],
  ["Ispettore capo", "Maresciallo capo", 27702.59, 980.69], ["Ispettore superiore", "Maresciallo maggiore", 28532.63, 1024.63], ["Sostituto commissario", "Luogotenente", 29777.69, 1036.69],
  ["Vice commissario", "Sottotenente", 28376.99, 1006.79], ["Commissario", "Tenente", 30711.48, 1048.04], ["Commissario capo", "Capitano", 31230.26, 1058.88],
];
const mese = (g: GradoIt) => r2(g[2] / 12 + g[3]);
const base = mese(IT_G[0]); // 2.468,60
const capitano = mese(IT_G[14]);
// Aumento 2027 sul 2026 per chi è all'inizio, dallo stesso DPR: stipendio 21.618,35 → 21.840,43 all'anno,
// indennità 617,52 → 648,56 al mese.
const SU_STIP = r2((21840.43 - 21618.35) / 12), SU_IND = r2(648.56 - 617.52);
const SU_2026 = r2(SU_STIP + SU_IND); // 49,55

export const ES: Domanda = {
  lang: "es",
  path: "/sueldo-policia-guardia-civil/",
  gemella: "/quanto-guadagna-un-carabiniere/",
  title: "Sueldo guardia civil y policía 2027: ¿cuánto es de base?",
  description: `De guardia civil a coronel y de policía a comisario: el sueldo de 2027 empleo por empleo, con las tablas de Hacienda. ¿Y qué parte de la nómina falta?`,
  keywords: ["sueldo guardia civil 2027", "sueldo policía nacional 2027", "cuánto cobra un guardia civil", "cuánto cobra un policía nacional", "subida guardia civil 2027", "sueldo sargento guardia civil"],
  tema: "Sueldo de un guardia civil y de un policía nacional en 2027",
  hub: { nome: "Sueldos por profesión", path: "/sueldos-profesiones/" },
  hero: { foto: "/photos/spain.jpg", alt: "España", kicker: "👮 Sueldos públicos · 2027", title: "¿CUÁNTO COBRA", highlight: "UN GUARDIA CIVIL?", stat: eur(GC[0][1]), statLabel: "brutos al mes de base, sin el complemento del puesto" },
  dato: { data: "2027-01-01", fonte: F.hacienda },
  pubblicata: "2027-01-02",
  risposta: `En 2027 un guardia civil y un policía nacional que empiezan cobran de base ${eur(GC[0][1])} brutos al mes: sueldo más complemento de destino, según las tablas de Hacienda. En la nómina hay más: falta el complemento específico, y no hemos encontrado ninguna fuente oficial que diga cuánto es en 2027.`,
  spiega: [
    "Piensa en la nómina como una tarta de tres trozos. El primero es el sueldo, igual para todos los funcionarios del mismo grupo. El segundo, el complemento de destino, depende del nivel del puesto.",
    "El tercero es el complemento específico: paga el riesgo, el horario y el puesto. Es un trozo grande y cambia de una persona a otra.",
    "Ojo: el último importe por empleo que hemos encontrado en el BOE es de 2009. Por eso aquí no sumamos el tercer trozo.",
  ],
  blocchi: [
    { titolo: "🟢 Guardia Civil: sueldo de 2027 por empleo", sotto: "Euros brutos. Sueldo más complemento de destino, sin el específico ni los trienios.", tabella: { testa: ["Empleo", "Al año, con 2 extras", "Al mes"], righe: righeEs(GC) }, fonti: [F.hacienda, F.ley29, F.rd950] },
    { titolo: "🔵 Policía Nacional: sueldo de 2027 por categoría", sotto: "Euros brutos. Mismo cálculo. En la Policía el nivel puede ser más alto según el puesto.", tabella: { testa: ["Categoría", "Al año, con 2 extras", "Al mes"], righe: righeEs(PN) }, testi: ["Los importes son de Hacienda. Colocar cada empleo en su fila es cosa nuestra, con el grupo y el nivel que marca la ley."], fonti: [F.hacienda, F.lo9, F.rd950] },
    { titolo: "➕ Lo que se suma a esas cifras", tono: "amber", punti: [`Los trienios: ${eur(TRIENIO_C1)} al mes por cada tres años de servicio en la escala básica.`, "El complemento específico: una parte va por empleo y otra por el puesto concreto. No hemos encontrado las cifras de 2027 en ningún documento oficial.", "La productividad y los servicios extra, que cambian cada mes."], fonti: [F.hacienda, F.rd950] },
    { titolo: "📈 ¿Cuánto sube en 2027?", tono: "cyan", testi: ["Hasta un 4,5% desde el 1 de enero de 2027, como el resto de empleados públicos. Lo fija el Real Decreto-ley 37/2026. Las tablas de arriba ya llevan la subida.", "Puede llegar otro 0,5% ligado a la inflación de 2026. Si se aprueba, Hacienda hará tablas nuevas y las cambiaremos aquí."], fonti: [F.rdl37] },
    { titolo: "🇮🇹 ¿Y en Italia?", tono: "violet", testi: [`Un carabiniere o un agente de policía italiano empieza con ${eur(base)} brutos al mes en 2027, más una paga extra. Allí el decreto publica las dos partes fijas de la nómina, grado por grado. No compares las dos cifras: la española no incluye el complemento del puesto.`], fonti: [F.dpr], link: { href: "/quanto-guadagna-un-carabiniere/", t: "La tabla italiana" } },
  ],
  condividi: `👮 Sueldo de un guardia civil en 2027: ${eur(GC[0][1])} brutos al mes de base. ¿Y el resto de la nómina? Lo que es oficial y lo que no 👀`,
  faq: [
    { q: "¿Cuánto cobra un guardia civil en 2027?", a: `De base, ${eur(GC[0][1])} brutos al mes: sueldo más complemento de destino. Al año son ${eur(GC[0][2])} con las dos pagas extra. A eso se suman el complemento específico, los trienios y la productividad. Fuente: Ministerio de Hacienda, tablas de 2027.` },
    { q: "¿Cuánto cobra un policía nacional en 2027?", a: `La base es la misma que la de un guardia civil: ${eur(PN[0][1])} brutos al mes. Un subinspector tiene ${eur(PN[2][1])} y un inspector, ${eur(PN[3][1])}. Falta sumar el complemento específico y los trienios.` },
    { q: "¿Cuánto cobra un sargento de la Guardia Civil?", a: `${eur(GC[3][1])} brutos al mes de sueldo y complemento de destino en 2027, lo mismo que un sargento primero. Al año, ${eur(GC[3][2])} con las dos extras. Falta el complemento específico.` },
    { q: "¿Cuánto es el complemento específico en 2027?", a: "No hemos encontrado una cifra oficial. El último importe por empleo que hemos encontrado en el BOE es de 2009. El resto depende del puesto de cada uno." },
    { q: "¿Cuánto sube el sueldo de la Guardia Civil y la Policía en 2027?", a: "Hasta un 4,5% desde el 1 de enero de 2027, igual que los demás empleados públicos. Está en el Real Decreto-ley 37/2026." },
    { q: "¿Cuánto es un trienio en la Guardia Civil?", a: `${eur(TRIENIO_C1)} brutos al mes en 2027 para la escala de cabos y guardias, que está en el subgrupo C1. Se suma uno cada tres años.` },
  ],
  altre: [
    { href: "/sueldos-profesiones/", t: "¿Y un médico o un profesor?" },
    { href: "/gasto-militar/", t: "Cuánto gasta España en defensa" },
    { href: "/sueldos-politicos/", t: "Cuánto cobra un político" },
  ],
};

export const IT: Domanda = {
  lang: "it",
  path: "/quanto-guadagna-un-carabiniere/",
  gemella: "/sueldo-policia-guardia-civil/",
  title: "Stipendio carabiniere e poliziotto 2027: tabella per grado",
  description: `Da carabiniere a capitano, da agente a commissario capo: lo stipendio lordo 2027 grado per grado, dal decreto in Gazzetta Ufficiale. E cosa resta fuori?`,
  keywords: ["stipendio carabiniere 2027", "stipendio poliziotto 2027", "quanto guadagna un carabiniere", "quanto guadagna un poliziotto", "aumento stipendio forze dell'ordine 2027", "stipendio maresciallo carabinieri", "tabelle stipendi polizia di stato 2027"],
  tema: "Stipendio di un carabiniere e di un poliziotto nel 2027",
  hub: { nome: "Stipendi per professione", path: "/stipendi-professioni/" },
  hero: { foto: "/photos/italy.jpg", alt: "Italia", kicker: "👮 Stipendi pubblici · 2027", title: "QUANTO GUADAGNA", highlight: "UN CARABINIERE?", stat: eur(base), statLabel: "lordi al mese a inizio carriera" },
  dato: { data: "2026-12-04", fonte: F.dpr },
  pubblicata: "2027-01-02",
  risposta: `Un carabiniere all'inizio prende ${eur(base)} lordi al mese nel 2027, e un agente di polizia la stessa cifra. Un capitano o un commissario capo arriva a ${eur(capitano)}. In più c'è la tredicesima. Lo fissa il decreto 226/2026, in Gazzetta Ufficiale dal 4 dicembre 2026.`,
  spiega: [
    "La busta paga ha due pezzi fissi. Il primo è lo stipendio. Il secondo si chiama «indennità pensionabile»: è un extra che prendi ogni mese perché fai quel lavoro.",
    "Carabinieri e Polizia hanno nomi diversi per i gradi, ma a parità di grado le cifre sono identiche.",
    "Poi c'è la parte che cambia da persona a persona: turni, notti, straordinari, ordine pubblico. Quella qui non c'è.",
  ],
  blocchi: [
    { titolo: "📊 Stipendio 2027, grado per grado", sotto: "Euro lordi al mese: stipendio più indennità pensionabile. Somma nostra sulle cifre del decreto. La tredicesima è a parte.", tabella: { testa: ["Carabinieri", "Polizia", "Al mese"], righe: IT_G.map((g) => [g[1], g[0], eur(mese(g))]) }, testi: ["Con gli anni di servizio, appuntati, brigadieri e marescialli hanno importi un po' più alti. I dirigenti non sono in questo decreto."], fonti: [F.dpr] },
    { titolo: "🔍 I due pezzi, separati", sotto: "Stipendio all'anno (12 mesi) e indennità pensionabile al mese, dal 1° gennaio 2027. Lordi.", tabella: { testa: ["Grado", "Stipendio all'anno", "Indennità al mese"], righe: [0, 3, 5, 8, 11, 14].map((i) => [`${IT_G[i][1]} / ${IT_G[i][0]}`, eur(IT_G[i][2]), eur(IT_G[i][3])]) }, fonti: [F.dpr] },
    { titolo: "📈 Quanto sale nel 2027?", tono: "cyan", testi: [`Chi è all'inizio prende ${eur(SU_2026)} lordi in più al mese rispetto al 2026: ${eur(SU_STIP)} di stipendio e ${eur(SU_IND)} di indennità (calcolo nostro). È l'ultima tappa del contratto 2025-2027.`], fonti: [F.dpr] },
    { titolo: "🤔 E il netto?", tono: "amber", testi: ["Non te lo diamo, e c'è un motivo: una cifra netta ufficiale non esiste. Cambia con i figli, le detrazioni, la regione e il comune dove vivi. Ogni cifra netta che trovi è una stima."], link: { href: "/tasse-stipendio/", t: "Quante tasse ti tolgono dallo stipendio" } },
    { titolo: "🇪🇸 E in Spagna?", tono: "violet", testi: [`Un guardia civil ha ${eur(GC[0][1])} lordi al mese di base nel 2027. Sembra molto meno, ma manca un pezzo: il complemento legato al posto, che per il 2027 non abbiamo trovato pubblicato. Per questo le due cifre non si confrontano.`], fonti: [F.hacienda], link: { href: "/sueldo-policia-guardia-civil/", t: "La tabella spagnola" } },
  ],
  condividi: `👮 Quanto prende un carabiniere nel 2027? ${eur(base)} lordi al mese all'inizio. E un maresciallo? La tabella dalla Gazzetta Ufficiale 👀`,
  faq: [
    { q: "Quanto guadagna un carabiniere nel 2027?", a: `${eur(base)} lordi al mese a inizio carriera: ${eur(r2(IT_G[0][2] / 12))} di stipendio e ${eur(IT_G[0][3])} di indennità pensionabile. In più la tredicesima. Fonte: DPR 226/2026.` },
    { q: "Quanto guadagna un poliziotto nel 2027?", a: `Un agente di polizia prende come un carabiniere: ${eur(base)} lordi al mese. Un assistente capo ${eur(mese(IT_G[3]))}, un ispettore ${eur(mese(IT_G[8]))}. Turni, notti e straordinari sono a parte.` },
    { q: "Quanto guadagna un maresciallo dei carabinieri?", a: `${eur(mese(IT_G[7]))} lordi al mese appena promosso maresciallo nel 2027. Un maresciallo ordinario ${eur(mese(IT_G[8]))}, un maresciallo maggiore ${eur(mese(IT_G[10]))}.` },
    { q: "Carabinieri e polizia guadagnano uguale?", a: "Sì, a parità di grado. Il decreto usa gli stessi importi: un brigadiere dei Carabinieri prende quanto un sovrintendente della Polizia. Cambiano solo turni, missioni e straordinari di ciascuno." },
    { q: "Cos'è l'indennità pensionabile?", a: `È un extra fisso che arriva ogni mese insieme allo stipendio. Nel 2027 va da ${num(IT_G[0][3], 2)} € per un carabiniere a ${num(IT_G[14][3], 2)} € per un capitano. Si chiama così perché conta anche per la pensione.` },
    { q: "Quanto prende netto un carabiniere?", a: "Una cifra netta ufficiale non c'è. Dipende da detrazioni, figli, regione e comune. Le cifre che trovi in giro sono stime." },
  ],
  altre: [
    { href: "/stipendi-professioni/", t: "E un medico o un insegnante?" },
    { href: "/spese-militari/", t: "Quanto spende l'Italia per la difesa" },
    { href: "/tasse-stipendio/", t: "Le tasse sullo stipendio" },
  ],
};
