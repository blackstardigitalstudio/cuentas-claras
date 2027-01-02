// Quanto prende un'infermiera o un infermiere del servizio pubblico, Spagna e Italia. Tutto LORDO. Letto il 2/01/2027.
//
// 🇪🇸 Enfermera di reparto ospedaliero, 2026, senza anzianità, carriera, notti e festivi. Sei servizi con documento
//    ufficiale + Galicia (somma nostra). 🚫 Cataluña (ICS) solo sindacato; SAS e Osakidetza non si aprono.
//    ⚠️ Rifare gennaio-marzo 2027 con gli ordini regionali.
// 🇮🇹 IN VIGORE: CCNL Sanità 2022-2024 (27/10/2025): tabellare 24.918,93 e specificità 87,79 al mese.
//    IPOTESI 2025-2027 (29/07/2026): 26.481,33 e 181,14 a regime nel 2027. Firma definitiva convocata per il 4/01/2027.
//    ⚠️ Dopo la firma: cambiare risposta, stat e FAQ (oggi «in attesa della firma»).

import { eur, num, r2, type Domanda } from "@/lib/domanda";

const F = {
  murcia: { name: "Murcia, BORM 11/03/2026", url: "https://www.borm.es/services/anuncio/ano/2026/numero/1084/pdf?id=841766" },
  baleares: { name: "Baleares, IB-Salut 2026", url: "https://ibsalut.es/docs/rrhh/normativa/instrucciones%20y%20circulares/es/Tablas%20retributivas_2026_ESP.pdf" },
  canarias: { name: "Canarias, Instrucción 1/2026 del SCS", url: "https://www3.gobiernodecanarias.org/sanidad/scs/content/9f5fad50-f2e7-11f0-beee-ebafe1564515/Instruccion_1_26.pdf" },
  aragon: { name: "Aragón, transparencia 2026", url: "https://www.aragon.es/transparencia/administracion-personal/personal-funcionario-servicio-salud" },
  valencia: { name: "C. Valenciana, DOGV 27/02/2026", url: "https://dogv.gva.es/datos/2026/02/27/pdf/2026_6352_es.pdf" },
  galicia: { name: "Galicia, DOG 26/01/2026", url: "https://www.xunta.gal/dog/Publicados/2026/20260126/AnuncioG0597-220126-0002_es.html" },
  madrid: { name: "Madrid, BOCM 9/02/2026", url: "https://www.bocm.es/boletin/CM_Orden_BOCM/2026/02/09/BOCM-20260209-6.PDF" },
  rdl37: { name: "BOE · Real Decreto-ley 37/2026 (subida de 2027)", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-24119" },
  ccnl: { name: "ARAN · Contratto Sanità 2022-2024 (27/10/2025)", url: "https://www.aranagenzia.it/wp-content/uploads/2025/10/2025.10.27-CCNL-comparto-definitivo-alla-firma.pdf" },
  ipotesi: { name: "ARAN · Ipotesi di contratto Sanità 2025-2027 (29/07/2026)", url: "https://www.aranagenzia.it/wp-content/uploads/2026/07/2026.07.29-Ipotesi-CCNL-Comparto-2025-2027-Testo-firmato-1.pdf" },
  firma: { name: "Quotidiano Sanità", url: "https://www.quotidianosanita.it/studi-e-analisi/contratti-pa-aran-nel-2026-quasi-dimezzati-i-tempi-di-attesa-per-i-rinnovi-il-4-gennaio-firma-definitiva-per-il-comparto-sanit/" },
};

const SERV: [string, number][] = [["Murcia", 2878.42], ["Baleares", 2604.79], ["Canarias", 2583.98], ["Aragón", 2402.83], ["C. Valenciana", 2350.16], ["Galicia", 2323.57], ["Madrid", 2260.96]];
const [mur] = SERV, mad = SERV[6];
// 🇮🇹 [tabellare annuo su 12 mesi, specificità al mese]
const OGGI = { t: 24918.93, s: 87.79 }, NUOVO = { t: 26481.33, s: 181.14 };
const alMese = (x: { t: number; s: number }) => r2(x.t / 12 + x.s);
const anno = (x: { t: number; s: number }) => r2((x.t / 12) * 13 + x.s * 12);
const SU = r2(alMese(NUOVO) - alMese(OGGI));

export const ES: Domanda = {
  lang: "es",
  path: "/sueldo-enfermera/",
  gemella: "/stipendio-infermiere/",
  title: "¿Cuánto cobra una enfermera? 600 € más según dónde",
  description: "El mismo trabajo, en la misma sanidad pública, y 600 € de diferencia al mes. Cuánto cobra una enfermera en siete comunidades, con fuentes oficiales.",
  keywords: ["cuánto cobra una enfermera", "sueldo enfermera 2027", "sueldo enfermera madrid", "sueldo enfermera canarias", "sueldo enfermera sanidad pública", "cuánto cobra una enfermera por noche"],
  tema: "Sueldo de una enfermera en la sanidad pública",
  hub: { nome: "Sueldos por profesión", path: "/sueldos-profesiones/" },
  hero: { foto: "/photos/spain.jpg", alt: "España", kicker: "🏥 Sueldos públicos · Sanidad", title: "¿CUÁNTO COBRA", highlight: "UNA ENFERMERA?", stat: eur(mad[1]), statLabel: "brutos al mes en un hospital de Madrid, sin turnos (2026)" },
  dato: { data: "2026-03-11", fonte: F.murcia },
  pubblicata: "2027-01-02",
  risposta: `Depende de dónde trabaje. En 2026, una enfermera de planta en un hospital público cobraba ${eur(mad[1])} brutos al mes en Madrid y ${eur(mur[1])} en Murcia, sin contar noches, festivos ni antigüedad. Son unos ${num(mur[1] - mad[1])} € de diferencia. Son cifras brutas, y aparte hay dos pagas extra. Las tablas de 2027 salen en los próximos meses.`,
  spiega: [
    "En todas las comunidades hay una parte igual: la fija el Estado. El resto lo pone el servicio de salud de cada una, y ahí se abre la diferencia.",
    "Lo que ves aquí es lo que se cobra seguro cada mes, trabajando de día y sin años de antigüedad.",
    "Las noches, los domingos y las guardias van aparte. Para muchas enfermeras son una parte grande de la nómina.",
  ],
  blocchi: [
    { titolo: "📊 Siete comunidades", sotto: "Enfermera de planta en un hospital público. Euros brutos en un mes normal de 2026, sin turnos ni antigüedad.", tabella: { testa: ["Comunidad", "Al mes"], righe: SERV.map(([c, v]) => [c, eur(v)]) }, testi: ["En Canarias no está incluido el plus por vivir en las islas. La suma de Galicia es nuestra; las demás vienen hechas en la tabla oficial.", "De Andalucía, Cataluña y el País Vasco no hemos podido abrir la tabla oficial."], fonti: [F.murcia, F.baleares, F.canarias, F.aragon, F.valencia, F.galicia, F.madrid] },
    { titolo: "🌙 Cuánto se paga una noche", sotto: "Lo que se suma en 2026 por trabajar de noche o en festivo.", tabella: { testa: ["Dónde", "Una noche", "Un festivo"], righe: [["Madrid", eur(43.96), eur(67.12)], ["Aragón", eur(46.3), eur(75.18)]] }, testi: ["En Madrid es para quien tiene turno rotatorio. Canarias paga por horas: 4,51 € la hora de noche y 10,27 € la hora en festivo."], fonti: [F.madrid, F.aragon, F.canarias] },
    { titolo: "📈 ¿Y en 2027?", tono: "cyan", testi: ["La ley permite subir hasta un 4,5% a los empleados públicos. Cada servicio de salud tiene que publicar su tabla. Cuando salgan, cambiaremos las cifras de arriba."], fonti: [F.rdl37] },
    { titolo: "🇮🇹 ¿Y en Italia?", tono: "violet", testi: [`Allí el sueldo base es igual en casi todo el país (Trento y Bolzano tienen contratos propios): ${eur(alMese(OGGI))} brutos al mes, más una paga extra. Hay un contrato nuevo a punto de firmarse que lo sube a ${eur(alMese(NUOVO))}.`], fonti: [F.ccnl, F.ipotesi], link: { href: "/stipendio-infermiere/", t: "El caso italiano" } },
  ],
  condividi: `🏥 Una enfermera cobra ${eur(mad[1])} al mes en Madrid y ${eur(mur[1])} en Murcia. Mismo trabajo. ¿Y en tu comunidad? 👀`,
  faq: [
    { q: "¿Cuánto cobra una enfermera en la sanidad pública?", a: `En 2026, entre ${eur(mad[1])} brutos al mes en Madrid y ${eur(mur[1])} en Murcia, en las siete comunidades que hemos podido comprobar. Es una enfermera de planta, sin noches, festivos ni antigüedad.` },
    { q: "¿Cuánto cobra una enfermera en Madrid?", a: `${eur(mad[1])} brutos al mes en 2026 en un hospital público, de base. Cada noche en turno rotatorio suma 43,96 € y cada domingo o festivo, 67,12 €.` },
    { q: "¿Cuánto cobra una enfermera en Canarias?", a: `${eur(SERV[2][1])} brutos al mes en 2026, sin el plus de residencia ni los turnos.` },
    { q: "¿Cuánto cobra una enfermera por antigüedad?", a: "Un trienio vale 43,54 € brutos al mes en 2026. Se suma uno cada tres años. Aparte está la carrera profesional, que cambia en cada comunidad." },
    { q: "¿Cuánto sube el sueldo de las enfermeras en 2027?", a: "Hasta un 4,5%, como el resto de empleados públicos. Falta que cada servicio de salud publique su tabla." },
  ],
  altre: [
    { href: "/gasto-sanidad/", t: "¿Cuánto gasta tu comunidad en sanidad?" },
    { href: "/sueldo-profesor/", t: "¿Cuánto cobra un profesor?" },
    { href: "/sueldos-profesiones/", t: "Sueldos por profesión" },
  ],
};

export const IT: Domanda = {
  lang: "it",
  path: "/stipendio-infermiere/",
  gemella: "/sueldo-enfermera/",
  title: "Stipendio infermieri 2027: cosa cambia col nuovo contratto",
  description: `Quanto prende oggi un infermiere del servizio pubblico, e quanto prenderà con il contratto che aspetta la firma. Voce per voce, dai testi ARAN.`,
  keywords: ["stipendio infermiere 2027", "quanto guadagna un infermiere", "aumento stipendio infermieri 2027", "nuovo contratto sanità 2025-2027", "indennità di specificità infermieristica", "quanto prende un infermiere a notte"],
  tema: "Stipendio di un infermiere nel 2027",
  hub: { nome: "Stipendi per professione", path: "/stipendi-professioni/" },
  hero: { foto: "/photos/italy.jpg", alt: "Italia", kicker: "🏥 Stipendi pubblici · Sanità", title: "QUANTO GUADAGNA", highlight: "UN INFERMIERE?", stat: eur(alMese(OGGI)), statLabel: "lordi al mese con il contratto di oggi, senza turni" },
  dato: { data: "2026-07-29", fonte: F.ipotesi },
  pubblicata: "2027-01-02",
  risposta: `Con il contratto in vigore oggi un infermiere del servizio pubblico prende ${eur(alMese(OGGI))} lordi al mese, senza contare notti e festivi. Con il contratto nuovo, che aspetta la firma definitiva, nel 2027 sale a ${eur(alMese(NUOVO))}: circa ${num(SU)} € in più. La tredicesima è a parte.`,
  spiega: [
    "La base è la stessa quasi ovunque in Italia. Trento e Bolzano hanno contratti propri. Sono due pezzi: lo stipendio e un'indennità che prendono solo gli infermieri.",
    "Il contratto nuovo alza tutti e due. L'indennità più che raddoppia.",
    "Quello che cambia da persona a persona sono i turni: notti, domeniche, reparti difficili.",
  ],
  blocchi: [
    { titolo: "📊 Oggi e con il contratto nuovo", sotto: "Euro lordi. La cifra «nuovo» è quella del 2027, a regime.", tabella: { testa: ["Voce", "Oggi", "Nuovo"], righe: [["Stipendio al mese", eur(r2(OGGI.t / 12)), eur(r2(NUOVO.t / 12))], ["Indennità infermieri al mese", eur(OGGI.s), eur(NUOVO.s)], ["Totale al mese", eur(alMese(OGGI)), eur(alMese(NUOVO))], ["In un anno, con la 13ª", eur(anno(OGGI)), eur(anno(NUOVO))]] }, testi: [`In un anno la differenza è di ${eur(r2(anno(NUOVO) - anno(OGGI)))} lordi. I totali sono conti nostri sulle tabelle dell'ARAN.`], fonti: [F.ccnl, F.ipotesi] },
    { titolo: "✍️ A che punto è il contratto", tono: "amber", testi: ["L'accordo c'è dal 29 luglio 2026, ma non vale ancora. La firma definitiva è fissata per il 4 gennaio 2027, ha detto il presidente dell'ARAN. Fino a quel momento si applica il contratto vecchio."], fonti: [F.firma] },
    { titolo: "🌙 Notti, festivi e reparti difficili", sotto: "Quanto si aggiunge con il contratto di oggi.", tabella: { testa: ["Quando", "In più"], righe: [["Un'ora di notte (22-6)", eur(4)], ["Un'ora in un festivo", eur(2.55)], ["Un giorno in terapia intensiva, emergenza, dialisi", eur(5)]] }, testi: ["Chi fa i turni ha anche un piccolo extra per ogni giorno di lavoro: 2,07 €."], fonti: [F.ccnl] },
    { titolo: "🇪🇸 E in Spagna?", tono: "violet", testi: [`Lì cambia da una comunità all'altra: nel 2026 si andava da ${eur(mad[1])} lordi al mese a Madrid a ${eur(mur[1])} in Murcia, sempre senza turni. E le mensilità in più sono due, non una.`], fonti: [F.madrid, F.murcia], link: { href: "/sueldo-enfermera/", t: "Sette comunità spagnole" } },
  ],
  condividi: `🏥 Un infermiere prende ${eur(alMese(OGGI))} lordi al mese. Col contratto nuovo quanto? 👀 Voce per voce, dai testi ARAN`,
  faq: [
    { q: "Quanto guadagna un infermiere nel servizio pubblico?", a: `Con il contratto di oggi ${eur(alMese(OGGI))} lordi al mese, più la tredicesima. In un anno fanno ${eur(anno(OGGI))}, senza turni, notti e festivi.` },
    { q: "Di quanto aumenta lo stipendio degli infermieri nel 2027?", a: `Con il contratto nuovo, circa ${num(SU)} € lordi al mese in più rispetto a quello in vigore oggi. Serve però la firma definitiva, attesa per il 4 gennaio 2027.` },
    { q: "Cos'è l'indennità di specificità infermieristica?", a: `È un extra che prendono solo gli infermieri, per 12 mesi. Oggi vale ${eur(OGGI.s)} al mese. Con il contratto nuovo diventa ${eur(NUOVO.s)}.` },
    { q: "Quanto prende un infermiere per una notte?", a: "4 € lordi in più per ogni ora tra le 22 e le 6, con il contratto di oggi. Per otto ore sono 32 €." },
    { q: "Quanto prende netto un infermiere?", a: "Una cifra netta ufficiale non c'è: dipende da famiglia, regione, comune e turni. Qui trovi solo cifre lorde." },
  ],
  altre: [
    { href: "/spesa-sanita/", t: "Quanto spende l'Italia per la sanità" },
    { href: "/stipendio-insegnante/", t: "Quanto guadagna un insegnante" },
    { href: "/stipendi-professioni/", t: "Stipendi per professione" },
  ],
};
