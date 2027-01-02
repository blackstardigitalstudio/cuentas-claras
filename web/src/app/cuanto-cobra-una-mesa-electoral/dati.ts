// Quanto prende chi sta al seggio: mesa electoral (ES) e scrutatore (IT). Letto sui documenti il 2/01/2027.
//
// 🇪🇸 Orden INT/650/2026 (BOE 27/06/2026): 75 € a presidente e vocales; supplenti solo se diventano titolari.
//    Vale per le elezioni della LOREG e i referendum. Una comunità che vota DA SOLA può fissare la sua
//    cifra (Castilla y León 2026: 76,41 €, Decreto 4/2026). Tasse: RD 439/2007 art. 9.B.3.
//    Multa: LOREG art. 143 + Código Penal art. 50.4 (2-400 € al giorno, mesi da 30 giorni) → 360 €-288.000 €.
//    🚫 Costo totale delle diete e paga del rappresentante dell'amministrazione: nessuna fonte ufficiale.
// 🇮🇹 Legge 70/1980 (importi base) e circolari DAIT. Il +15% non è fisso: nel 2026 l'ha dato il DL 196/2025.
//    ItaliaOggi scrive 119,50 € per il referendum 2026: la circolare 27/2026 dice 119,60.
//    Tasse: dal 1/01/2027 vale il D.Lgs. 117/2026, art. 3 c. 3 lett. g (la L. 53/1990 art. 9 c. 2 è abrogata).
//    ⚠️ Da aggiornare quando escono la circolare DAIT 2027 e le date delle comunali.

import { eur, type Domanda } from "@/lib/domanda";

const F = {
  orden: { name: "BOE · Orden INT/650/2026, dietas de las mesas electorales (27/06/2026)", url: "https://www.boe.es/boe/dias/2026/06/27/pdfs/BOE-A-2026-13948.pdf" },
  orden07: { name: "BOE · Orden INT/3782/2007", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2007-22211" },
  orden19: { name: "BOE · Orden INT/282/2019", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2019-3641" },
  orden23: { name: "BOE · Orden INT/212/2023", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2023-5750" },
  loreg: { name: "BOE · Ley Orgánica 5/1985 del Régimen Electoral General", url: "https://www.boe.es/buscar/act.php?id=BOE-A-1985-11672" },
  irpf: { name: "BOE · Reglamento del IRPF, art. 9.B.3", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2007-6820" },
  penal: { name: "BOE · Código Penal, art. 50", url: "https://www.boe.es/buscar/act.php?id=BOE-A-1995-25444" },
  jec: { name: "Junta Electoral Central · Instrucción 6/2011, excusas para no estar en la mesa", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2011-7705" },
  cyl: { name: "INAP · Decreto 4/2026 de Castilla y León", url: "https://laadministracionaldia.inap.es/noticia.asp?id=1262813" },
  ine: { name: "INE · Elecciones municipales de 2027", url: "https://ine.es/dyngs/Prensa/EM2027CEREARV.htm" },
  l70: { name: "Normattiva · Legge 70/1980, compensi dei seggi", url: "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:legge:1980-03-13;70" },
  dait48: { name: "Ministero dell'Interno · Circolare DAIT 48/2026 (comunali)", url: "https://dait.interno.gov.it/documenti/circ-dait-048-finloc-08-05-2026.pdf" },
  dait27: { name: "Ministero dell'Interno · Circolare DAIT 27/2026 (referendum)", url: "https://dait.interno.gov.it/documenti/circ-dait-027-finloc-02-03-2026.pdf" },
  dait41: { name: "Ministero dell'Interno · Circolare DAIT 41/2025 (cinque referendum)", url: "https://dait.interno.gov.it/documenti/circ-dait-041-finloc-12-05-2025.pdf" },
  dait34: { name: "Ministero dell'Interno · Circolare DAIT 34/2024 (europee)", url: "https://prefettura.interno.gov.it/sites/default/files/62/2024-04/2024_34.pdf" },
  dait92: { name: "Ministero dell'Interno · Circolare DAIT 92/2022 (politiche)", url: "https://www.regione.sicilia.it/system/files/2022-09/Competenze%20dovute%20ai%20componenti%20degli%20Uffici%20elettorali.e%20circolare%20DAIT%20n.%2092.%202022.pdf" },
  tuir: { name: "Normattiva · D.Lgs. 117/2026, art. 3", url: "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2026-06-19;117" },
  l95: { name: "Normattiva · Legge 95/1989, albo degli scrutatori", url: "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:legge:1989-03-08;95" },
  dpr361: { name: "Normattiva · DPR 361/1957, art. 119", url: "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.del.presidente.della.repubblica:1957-03-30;361~art119" },
  l182: { name: "Normattiva · Legge 182/1991, date delle comunali", url: "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:legge:1991-06-07;182" },
};

const ES_DIETA = 75;
const MULTA_MIN = 6 * 30 * 2; // 360
const MULTA_MAX = 24 * 30 * 400; // 288.000, tetto teorico
const IT_COM = { p: 172.5, s: 138 }; // comunali 2026, col 15%
const IT_COM_LEGGE = { p: 150, s: 120 };
const IT_POL = { p: 187, s: 145 }; // politiche 2022, due schede
const IT_VOTI: [string, number, number][] = [
  ["Comunali, maggio 2026", IT_COM.p, IT_COM.s],
  ["Referendum, marzo 2026", 149.5, 119.6],
  ["Cinque referendum, giugno 2025", 262, 192],
  ["Europee, giugno 2024", 138, 110.4],
  ["Europee più comunali, 2024", 209.5, 163],
  ["Politiche, settembre 2022", IT_POL.p, IT_POL.s],
];

export const ES: Domanda = {
  lang: "es",
  path: "/cuanto-cobra-una-mesa-electoral/",
  gemella: "/quanto-prende-uno-scrutatore/",
  title: "Mesa electoral 2027: ¿cuánto se cobra y quién se libra?",
  description: "Te toca mesa el 23 de mayo de 2027: ¿cuánto cobras, qué pasa si no vas y qué excusas valen? Con el BOE y la Junta Electoral en la mano.",
  keywords: ["cuánto cobra un miembro de mesa electoral", "cuánto pagan por estar en una mesa electoral", "cuánto cobra un presidente de mesa electoral", "cuánto cobra un vocal de mesa electoral", "excusas mesa electoral 2027", "multa por no ir a la mesa electoral"],
  tema: "Cuánto cobra un miembro de mesa electoral",
  hub: { nome: "Cuánto cuestan las elecciones", path: "/cuanto-cobra-un-partido-por-voto/" },
  hero: { foto: "/photos/justice.jpg", alt: "Edificio institucional", kicker: "🗳️ Elecciones 2027 · Mesa electoral", title: "TE TOCA MESA:", highlight: "¿CUÁNTO COBRAS?", stat: eur(ES_DIETA), statLabel: "por todo el día, igual para el presidente y los vocales" },
  dato: { data: "2026-06-27", fonte: F.orden },
  pubblicata: "2027-01-02",
  risposta: `Un miembro de mesa electoral cobra ${eur(ES_DIETA)} por todo el día. Da igual que seas presidente o vocal. Ese dinero no paga IRPF. Si eres suplente, solo cobras si te quedas en la mesa. ¿Librarte? Solo con un motivo justificado, como tener entre 65 y 69 años o estar de baja médica.`,
  spiega: [
    "Llega una carta: te ha tocado mesa. No es una invitación, es una obligación. Entras antes de que abra el colegio y sales cuando se han contado los votos.",
    `A cambio te dan ${eur(ES_DIETA)}. Es una cantidad fija: si la jornada se alarga, no sube. Si ese domingo hay dos elecciones a la vez, tampoco.`,
    "El truco que muchos no saben: al día siguiente tienes derecho a trabajar cinco horas menos, y te las pagan.",
  ],
  blocchi: [
    { titolo: "📈 De 60 a 75 euros", sotto: "Lo que se cobra por una jornada en la mesa.", tabella: { testa: ["Desde", "Cobras"], righe: [["2007", eur(60)], ["2019", eur(65)], ["2023", eur(70)], ["Junio de 2026", eur(ES_DIETA)]] }, testi: ["Los 60 € de 2007 eran el punto de partida: subían cada año con los sueldos públicos.", "Ojo con las autonómicas. Si tu comunidad vota sola, puede fijar su propia cantidad. En Castilla y León, en 2026, fueron 76,41 €."], fonti: [F.orden, F.orden23, F.orden19, F.orden07, F.cyl] },
    { titolo: "⚠️ ¿Y si no vas?", tono: "rose", testi: ["Es un delito. La ley electoral prevé de tres meses a un año de cárcel, o una multa de seis a veinticuatro meses. También para los suplentes que no aparecen.", `¿Cuánto es esa multa? Según el Código Penal, entre 2 y 400 € al día. Sale un mínimo de ${eur(MULTA_MIN)}. El máximo en teoría es de ${eur(MULTA_MAX)}, pero el juez mira lo que ganas (cálculo nuestro).`], fonti: [F.loreg, F.penal] },
    { titolo: "🙋 Las excusas que valen", sotto: "Tienes 7 días desde que te avisan, y hay que presentar justificantes. Estas se aceptan siempre:", punti: ["Tener entre 65 y 69 años. Con 70 ya no te pueden llamar.", "Estar de baja médica o tener una discapacidad reconocida.", "Embarazo desde el sexto mes, o permiso por nacimiento.", "Dar el pecho, o cuidar de forma directa a un menor de 12 años o a una persona con discapacidad.", "Haber estado en una mesa tres veces en los últimos diez años, si quedan vecinos suficientes."], testi: ["Otras se miran caso por caso: una operación que no se puede mover, un cambio de comunidad, una boda en la familia. Decide la Junta Electoral de tu zona en cinco días."], fonti: [F.jec, F.loreg] },
    { titolo: "💼 Tu trabajo y la mesa", tono: "cyan", testi: ["Si ese domingo trabajas, tienes el día entero libre y pagado. Y al día siguiente, cinco horas menos, trabajes o no el domingo. Es para asalariados y funcionarios: la ley no dice nada de los autónomos."], fonti: [F.loreg] },
    { titolo: "📅 ¿Cuándo toca en 2027?", tono: "amber", testi: ["Las municipales son el 23 de mayo de 2027: la ley dice el cuarto domingo de mayo. El sorteo de las mesas cae entre el 24 y el 28 de abril (cuenta nuestra con los plazos de la ley). Hoy la cantidad en vigor son 75 €."], fonti: [F.ine, F.loreg], link: { href: "/cuanto-cobra-un-partido-por-voto/", t: "¿Y cuánto cobra un partido por cada voto?" } },
    { titolo: "🇮🇹 ¿Y en Italia?", tono: "violet", testi: [`Allí se cobra según lo que se vota. En las municipales de 2026, un «scrutatore» cobró ${eur(IT_COM.s)} y el presidente ${eur(IT_COM.p)}. Otra diferencia: allí te apuntas tú a una lista. Aquí te toca por sorteo.`], fonti: [F.dait48], link: { href: "/quanto-prende-uno-scrutatore/", t: "Los importes en Italia" } },
  ],
  condividi: `🗳️ ¿Te toca mesa electoral en 2027? Cobras ${eur(ES_DIETA)} por todo el día. Mira qué excusas valen y qué pasa si no vas 👀`,
  faq: [
    { q: "¿Cuánto cobra un presidente de mesa electoral?", a: `${eur(ES_DIETA)}, lo mismo que un vocal. La orden del Ministerio del Interior no hace diferencias entre los dos.` },
    { q: "¿Cuánto cobra un suplente de mesa electoral?", a: `Nada, si llegan los titulares y te vas a casa. Si te quedas porque falta alguien, cobras los ${eur(ES_DIETA)} completos.` },
    { q: "¿Hay que declarar lo que se cobra en la mesa electoral?", a: "No paga IRPF. El reglamento del impuesto dice que estas dietas quedan fuera." },
    { q: "¿Qué pasa si no me presento a la mesa electoral?", a: `Es un delito electoral. La ley prevé de tres meses a un año de prisión o una multa de seis a veinticuatro meses, que como mínimo son ${eur(MULTA_MIN)} (cálculo nuestro con el Código Penal).` },
    { q: "¿Puedo decir que no si me toca mesa electoral?", a: "Solo con un motivo justificado y con justificantes. Tienes 7 días desde la notificación. Tener de 65 a 69 años, una baja médica o cuidar de un menor de 12 años son motivos que se aceptan siempre." },
    { q: "¿Cuándo son las elecciones municipales de 2027?", a: "El 23 de mayo de 2027, el cuarto domingo de mayo, como manda la ley electoral." },
  ],
  altre: [
    { href: "/cuanto-cobra-un-partido-por-voto/", t: "¿Cuánto cobra un partido por voto?" },
    { href: "/cuanto-cobra-un-concejal/", t: "¿Cuánto cobra un concejal?" },
    { href: "/sueldos-alcaldes/", t: "¿Cuánto cobra tu alcalde?" },
  ],
};

export const IT: Domanda = {
  lang: "it",
  path: "/quanto-prende-uno-scrutatore/",
  gemella: "/cuanto-cobra-una-mesa-electoral/",
  title: "Compenso scrutatori 2027: quanto si prende al seggio?",
  description: "Comunali, politiche, referendum: quanto prendono scrutatori, segretario e presidente di seggio. Si pagano le tasse? E come ci si iscrive?",
  keywords: ["compenso scrutatori 2027", "quanto prende uno scrutatore", "compenso scrutatori comunali 2027", "compenso scrutatori politiche 2027", "quanto prende un presidente di seggio", "come diventare scrutatore"],
  tema: "Quanto prende uno scrutatore",
  hub: { nome: "Quanto costano le elezioni", path: "/quanto-costano-le-elezioni/" },
  hero: { foto: "/photos/justice.jpg", alt: "Edificio istituzionale", kicker: "🗳️ Elezioni 2027 · Seggi", title: "QUANTO PRENDE", highlight: "UNO SCRUTATORE?", stat: eur(IT_COM_LEGGE.s), statLabel: "alle comunali, con la legge di oggi" },
  dato: { data: "2026-05-08", fonte: F.dait48 },
  pubblicata: "2027-01-02",
  risposta: `Con la legge di oggi, nel 2027 uno scrutatore prende ${eur(IT_COM_LEGGE.s)} alle comunali e ${eur(IT_POL.s)} alle politiche, senza tasse. Il presidente di seggio ${eur(IT_COM_LEGGE.p)} e ${eur(IT_POL.p)}. Alle comunali del 2026 lo scrutatore ne ha presi ${eur(IT_COM.s)}: c'era un 15% in più perché si votava in due giorni. Per il 2027 non è ancora deciso.`,
  spiega: [
    "Sei al seggio dal giorno prima: si preparano le schede, si vota, si conta. Ti pagano una cifra fissa per tutto il lavoro, non a ore.",
    "La cifra cambia con quello che si vota. Più schede, più soldi: ogni scheda in più vale 25 € per uno scrutatore e 37 € per il presidente (un po' meno nei referendum).",
    "Il segretario prende quanto uno scrutatore.",
  ],
  blocchi: [
    { titolo: "📊 Quanto si è preso davvero", sotto: "Euro a testa per tutto il turno di voto. Gli scrutatori e il segretario prendono uguale.", tabella: { testa: ["Voto", "Presidente", "Scrutatore"], righe: IT_VOTI.map(([v, p, s]) => [v, eur(p), eur(s)]) }, testi: ["Nel 2026 c'era un 15% in più perché si è votato in due giorni, e anche alle europee del 2024. Non è automatico: ogni volta serve una legge."], fonti: [F.dait48, F.dait27, F.dait41, F.dait34, F.dait92] },
    { titolo: "📅 E nel 2027?", tono: "amber", testi: ["La circolare del Ministero per il 2027 non è ancora uscita. Con la legge di oggi si parte da qui:"], punti: [`Comunali: ${eur(IT_COM_LEGGE.s)} allo scrutatore, ${eur(IT_COM_LEGGE.p)} al presidente.`, `Politiche, due schede: ${eur(IT_POL.s)} allo scrutatore, ${eur(IT_POL.p)} al presidente.`], fonti: [F.l70, F.dait92] },
    { titolo: "🗓️ Quando si vota", tono: "cyan", testi: ["Le comunali cadono in una domenica tra il 15 aprile e il 15 giugno 2027. Le politiche vanno fatte al più tardi entro dicembre 2027. Al 2 gennaio non c'è una data ufficiale per nessuna delle due."], fonti: [F.l182], link: { href: "/quanto-costano-le-elezioni/", t: "Quanto costa votare" } },
    { titolo: "✍️ Come si diventa scrutatore", sotto: "Non ti chiamano a caso: devi essere in un elenco del tuo comune.", punti: ["Chiedi al comune di iscriverti all'albo entro il 30 novembre. Per la primavera 2027 ormai è tardi.", "Serve aver finito la scuola dell'obbligo e votare in quel comune.", "Per fare il presidente serve il diploma, e la domanda va fatta entro ottobre.", "I nomi li sceglie una commissione del comune, tra 25 e 20 giorni prima del voto."], fonti: [F.l95] },
    { titolo: "💼 Tasse e lavoro", tono: "violet", testi: ["I soldi del seggio non si tassano: quello che leggi è quello che prendi. Se hai un lavoro da dipendente puoi assentarti, e i giorni al seggio contano come giorni di lavoro."], fonti: [F.tuir, F.dpr361] },
    { titolo: "🇪🇸 E in Spagna?", tono: "rose", testi: [`Lì prendono tutti ${eur(ES_DIETA)}, presidente compreso. E non ti iscrivi: ti sorteggiano. Chi non si presenta rischia una multa o perfino il carcere.`], fonti: [F.orden], link: { href: "/cuanto-cobra-una-mesa-electoral/", t: "Come funziona in Spagna" } },
  ],
  condividi: `🗳️ Quanto prende uno scrutatore nel 2027? ${eur(IT_COM_LEGGE.s)} alle comunali con la legge di oggi, senza tasse. E alle politiche? 👀`,
  faq: [
    { q: "Quanto prende uno scrutatore alle comunali 2027?", a: `Con la legge di oggi ${eur(IT_COM_LEGGE.s)}. Nel 2026 sono stati ${eur(IT_COM.s)}, perché un decreto aveva aggiunto il 15% per il voto in due giorni. Per il 2027 la circolare non è ancora uscita.` },
    { q: "Quanto prende uno scrutatore alle politiche 2027?", a: `${eur(IT_POL.s)} con la legge di oggi, come nel 2022: due schede, Camera e Senato. Il presidente di seggio ${eur(IT_POL.p)}.` },
    { q: "Quanto prende un presidente di seggio?", a: `Alle comunali 2026 ha preso ${eur(IT_COM.p)}, al referendum di marzo 2026 ${eur(149.5)}. Con la legge di oggi, per le comunali si parte da ${eur(IT_COM_LEGGE.p)}.` },
    { q: "Il compenso da scrutatore è tassato?", a: "No. I compensi dei seggi non entrano nel reddito su cui paghi le tasse. Dal 1° gennaio 2027 lo dice l'articolo 3 del nuovo testo unico delle imposte sui redditi (decreto legislativo 117/2026)." },
    { q: "Come si diventa scrutatore?", a: "Ti iscrivi all'albo del tuo comune con una domanda entro novembre. Poi, a ogni voto, la commissione elettorale del comune sceglie i nomi dall'albo." },
    { q: "Quanto prende uno scrutatore al giorno?", a: "Non si paga a giorni. È una cifra sola per tutto il turno, dalla preparazione del seggio alla fine dello spoglio." },
  ],
  altre: [
    { href: "/quanto-costano-le-elezioni/", t: "Quanto costano le elezioni" },
    { href: "/due-per-mille-partiti/", t: "Il 2 per mille ai partiti" },
    { href: "/stipendi-sindaci/", t: "Quanto guadagna il tuo sindaco" },
  ],
};
