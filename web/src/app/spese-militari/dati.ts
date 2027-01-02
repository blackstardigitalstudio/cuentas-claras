// Spesa militare di Italia e Spagna — SOLO cifre ufficiali, con la fonte.
//
// 🔹 NATO, "Defence Investment of NATO Countries (2014-2026)" (FONTI.nato, dati al 3/07/2026):
//    Tabella 1 "Core defence expenditure" (milioni di euro, prezzi correnti),
//    Tabella 3 (% del PIL reale), Tabella 7 (militari, migliaia), Tabelle 8a/8b (ripartizione).
//    2025 e 2026 sono STIME della NATO: lo diciamo sempre.
//    Dal 2026 la NATO chiama questa serie "core defence expenditure": è la difesa vera e
//    propria, quella che conta per l'obiettivo del 3,5% del PIL (l'1,5% "collegato" è a parte).
//    La NATO usa la stessa definizione per tutti i Paesi: per questo i numeri sono
//    più alti del solo bilancio del Ministero della Difesa (dentro ci sono anche
//    pensioni dei militari, missioni, programmi di armamento pagati da altri ministeri).
// 🔹 SIPRI, Trends in World Military Expenditure 2025 (FONTI.sipri): classifica
//    mondiale, Marocco, nota sul Ponte sullo Stretto.
// 🔹 La Moncloa, Plan Industrial y Tecnológico para la Seguridad y la Defensa
//    (FONTI.moncloaDefensa): i 10.471 M€ in più della Spagna nel 2025, voce per voce.
// 🔹 Marocco in % del PIL, DPP italiano, manovra 2027 e proroga spagnola: FONTI_DIFESA qui sotto.

// Fonti usate solo da questa coppia di pagine (le altre sono in src/lib/jsonld.ts).
export const FONTI_DIFESA = {
  bancaMondiale: { name: "World Bank · Military expenditure (% of GDP), MS.MIL.XPND.GD.ZS", url: "https://data.worldbank.org/indicator/MS.MIL.XPND.GD.ZS?locations=MA-ES-IT" },
  prorroga: { name: "Hacienda · Prórroga de los Presupuestos para 2027 (21/12/2026)", url: "https://www.hacienda.gob.es/es-ES/Prensa/Noticias/Paginas/2026/20261221-NP-PRORROGA-PGE-2027.aspx" },
  camera: { name: "Camera dei deputati, Servizio Studi · Documento programmatico pluriennale della Difesa 2026-2028 (24/11/2026)", url: "https://documenti.camera.it/leg19/dossier/testi/DI0219.htm" },
  moncloaNato: { name: "La Moncloa · Spain in NATO Report (8/07/2026)", url: "https://www.lamoncloa.gob.es/serviciosdeprensa/notasprensa/presidencia/Documents/2026/080726-July-Spain-in-NATO-Report.pdf" },
};

export const ANNI = [2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026];
// Anni che per la NATO sono ancora stime (nel rapporto: "2025e", "2026e").
export const STIME = [2025, 2026];
// Milioni di euro, prezzi correnti (NATO, Tabella 1).
export const IT_SERIE = [18427, 17642, 20226, 21166, 21702, 21042, 26360, 28001, 29901, 31302, 33402, 47183, 48310];
export const ES_SERIE = [9508, 10000, 9014, 10528, 11172, 11281, 11240, 12546, 15610, 17451, 22693, 33743, 35419];
// % del PIL, stessi anni (NATO, Tabella 3: PIL reale, prezzi 2021).
export const IT_PIL_SERIE = [1.13, 1.06, 1.17, 1.2, 1.22, 1.17, 1.58, 1.52, 1.5, 1.46, 1.52, 2.09, 2.1];
export const ES_PIL_SERIE = [0.92, 0.92, 0.8, 0.9, 0.92, 0.9, 1.0, 1.02, 1.13, 1.17, 1.42, 2.0, 2.0];
// "2,10%": in italiano e in spagnolo si scrive uguale.
export const pct = (n: number, dec = 2) => `${n.toLocaleString("it-IT", { minimumFractionDigits: dec, maximumFractionDigits: dec })}%`;
const pilDi = (s: number[]) => {
  const di = (a: number) => pct(s[ANNI.indexOf(a)]);
  return { 2014: di(2014), 2025: di(2025), 2026: di(2026) };
};
export const PIL = { it: pilDi(IT_PIL_SERIE), es: pilDi(ES_PIL_SERIE) };
const PIL_NUM = { it: IT_PIL_SERIE[ANNI.indexOf(2026)], es: ES_PIL_SERIE[ANNI.indexOf(2026)] }; // stima NATO

// Altri Paesi NATO, % del PIL 2026 (stima, Tabella 3). Italia e Spagna vengono dalle serie.
export const NATO_2026 = [
  { es: "🇵🇱 Polonia", it: "🇵🇱 Polonia", p: 4.68 },
  { es: "🇺🇸 Estados Unidos", it: "🇺🇸 Stati Uniti", p: 3.17 },
  { es: "🇩🇪 Alemania", it: "🇩🇪 Germania", p: 2.69 },
  { es: "🇬🇧 Reino Unido", it: "🇬🇧 Regno Unito", p: 2.56 },
  { es: "🇫🇷 Francia", it: "🇫🇷 Francia", p: 2.22 },
  { es: "🇮🇹 Italia", it: "🇮🇹 Italia", p: PIL_NUM.it },
  { es: "🇵🇹 Portugal", it: "🇵🇹 Portogallo", p: 2.1 },
  { es: "🇪🇸 España", it: "🇪🇸 Spagna", p: PIL_NUM.es },
  { es: "🇧🇪 Bélgica", it: "🇧🇪 Belgio", p: 2.0 },
];
export const NATO_MEDIA_2026 = { europaCanada: 2.53, totale: 2.86 };

// Italia, i conti del Ministero in M€ (dossier Camera DI0219, sul DPP 2026-2028).
// `ddl2027` è il testo INIZIALE del governo (A.C. 3174): la legge è la 242/2026
// (30/12/2026), ma il totale definitivo del ministero non è stato trovato al 2/01/2027. Non si confronta con la cifra NATO né con
// `ordinario2026`: è lo stesso tipo di conto (spese finali, competenza), ma il 2027 è un testo iniziale poi cambiato.
export const MINISTERO_IT = { ordinario2026: 32415.8, integrato2026: 36789, ddl2027: 38823.1 };
// Militari, migliaia (NATO, Tabella 7; stime).
export const MILITARI = { it: { 2025: 185.4, 2026: 191.6 }, es: { 2025: 117.4, 2026: 119.9 } };
// Abitanti (milioni) per il conto "a testa", al 1/1/2026:
// Istat 58.943.000 (dato provvisorio, comunicato "Indicatori demografici - Anno 2025":
// https://www.istat.it/comunicato-stampa/indicatori-demografici-anno-2025/)
// INE 49.596.499 (https://www.ine.es/dyngs/Prensa/ECP3T26.htm).
export const ABITANTI = { it: 58.943, es: 49.596499 };

// Ripartizione per voce, % del totale (NATO, Tabelle 8a/8b). 2025 e 2026 sono stime.
// armi = equipaggiamento principale + ricerca su di esso; persone = stipendi e pensioni
// di militari e civili; altro = esercizio, manutenzione, operazioni e spese non ripartite.
export type Voci = { armi: number; persone: number; infra: number; altro: number };
export const VOCI: Record<"it" | "es", Record<2024 | 2025 | 2026, Voci>> = {
  it: {
    2024: { armi: 22.31, persone: 60.47, infra: 3.15, altro: 14.07 },
    2025: { armi: 24.78, persone: 61.25, infra: 2.52, altro: 11.44 },
    2026: { armi: 24.45, persone: 57.1, infra: 6.85, altro: 11.61 },
  },
  es: {
    2024: { armi: 30.79, persone: 51.43, infra: 1.47, altro: 16.3 },
    2025: { armi: 43.96, persone: 37.7, infra: 1.14, altro: 17.19 },
    2026: { armi: 33.98, persone: 38.55, infra: 1.72, altro: 25.75 },
  },
};

// Spagna: i 10.471 M€ del piano 2025, voce per voce (La Moncloa).
export const PIANO_ES = [
  { es: "Sueldos, preparación y equipo de la tropa", it: "Stipendi, addestramento e dotazione dei soldati", v: 3712.49, p: "35%" },
  { es: "Telecomunicaciones y ciberseguridad", it: "Telecomunicazioni e sicurezza informatica", v: 3262.76, p: "31%" },
  { es: "Armas nuevas: defensa y disuasión", it: "Armi nuove: difesa e deterrenza", v: 1962.98, p: "19%" },
  { es: "Emergencias: inundaciones, incendios", it: "Emergenze: alluvioni, incendi", v: 1751.53, p: "17%" },
  { es: "Misiones en el extranjero", it: "Missioni all'estero", v: 328.74, p: "3%" },
];
export const PIANO_ES_TOTALE = 10471;

// Quanto guadagna un militare. SOLO la parte fissa uguale per tutti dello stesso grado:
// niente anzianità, indennità operative, missioni o straordinari (cambiano da persona a persona).
//
// 🇮🇹 Ministero della Difesa, testo coordinato del DPR 52/2025 (contratto 2022-2024),
//    allegati C (stipendio = parametro × 195,50 €, dal 1/1/2024) ed E (importo aggiuntivo
//    pensionabile). Importi annui lordi, SENZA tredicesima. In vigore finché non arriva
//    il contratto 2025-2027 (c'è solo un piccolo anticipo, l'IVC: 15-25 € al mese).
// 🇪🇸 Hacienda (SEPG), tabelle 2026 (RD-ley 14/2025, +1,5%): sueldo del gruppo + complemento
//    di destino del livello del grado (= complemento de empleo, RD 1314/2005 art. 3 e
//    allegati I e II). Più il componente general del complemento específico (RD 248/2025,
//    importi al 31/12/2024): +2,5% nel 2025 e poi +1,5% nel 2026. Quel +1,5% è un NOSTRO
//    calcolo per analogia: la SEPG non pubblica la tabella 2026 di questa voce per i militari.
//    Mensile lordo; l'annuo conta le 2 pagas extra di sueldo e complemento de empleo,
//    non quella del complemento específico.
//    Gruppi (RD 1314/2005, allegato I): il cabo mayor è C1; il soldato è C2 perché ha un
//    rapporto temporaneo (da permanente sarebbe C1).
export const STIPENDI_IT = [
  { grado: "Graduato (caporal maggiore)", gradoEs: "Graduato (cabo)", stip: 20576.38, iap: 4422.48 },
  { grado: "Sergente", gradoEs: "Sergente (sargento)", stip: 22824.63, iap: 4458.0 },
  { grado: "Maresciallo", gradoEs: "Maresciallo (suboficial)", stip: 24290.88, iap: 4626.12 },
  { grado: "Tenente", gradoEs: "Tenente (teniente)", stip: 28934.0, iap: 4906.92 },
  { grado: "Capitano", gradoEs: "Capitano (capitán)", stip: 29422.75, iap: 4950.36 },
].map((r) => ({ ...r, anno: Math.round(r.stip + r.iap), mese: Math.round((r.stip + r.iap) / 12) }));

// Componente general del complemento específico: importi al 31/12/2024 × 1,025 (2025, RD-ley
// 14/2025) × 1,015 (2026: calcolo nostro per analogia, vedi sopra).
const CE_2026 = 1.025 * 1.015;
export const STIPENDI_ES = [
  // gruppo e livello: RD 1314/2005, allegati I e II · mese/anno sueldo+CD: tabella SEPG 2026
  { grado: "Soldado o marinero", gradoIt: "Soldado (soldato)", gruppo: "C2", livello: 14, base: 1131.15, baseAnno: 15822.44, ce: 382.48 },
  { grado: "Cabo mayor", gradoIt: "Cabo mayor (il graduato più alto)", gruppo: "C1", livello: 18, base: 1394.49, baseAnno: 19278.44, ce: 584.84 },
  { grado: "Sargento", gradoIt: "Sargento (sergente)", gruppo: "A2", livello: 19, base: 1721.46, baseAnno: 23451.06, ce: 522.34 },
  { grado: "Teniente", gradoIt: "Teniente (tenente)", gruppo: "A1", livello: 24, base: 2116.38, baseAnno: 28566.94, ce: 596.09 },
  { grado: "Capitán", gradoIt: "Capitán (capitano)", gruppo: "A1", livello: 26, base: 2260.62, baseAnno: 30586.3, ce: 734.52 },
].map((r) => ({ ...r, mese: Math.round(r.base + r.ce * CE_2026), anno: Math.round(r.baseAnno + r.ce * CE_2026 * 12) }));

// SIPRI 2025 (dollari).
export const SIPRI = { mondo: 2887, itPosto: 12, esPosto: 15, esMld: 40.2, maroccoMld: 6.3 };
// % del PIL nel 2025, Banca Mondiale (serie aggiornata al 16/12/2026). Metodo diverso dalla
// NATO: per questo la Spagna qui è al 2,13% e non al 2,00%.
export const BM_PIL_2025 = { es: 2.13, marocco: 3.54 };

export const ultimo = (s: number[]) => s[s.length - 1];
export const penultimo = (s: number[]) => s[s.length - 2];
export const aTesta = (milioni: number, abitantiMln: number) => Math.round(milioni / abitantiMln / 10) * 10;
export const anno = (a: number, s: number[]) => s[ANNI.indexOf(a)];

// Calcolo NOSTRO, dichiarato: PIL 2026 ricavato dai dati NATO (spesa / % del PIL, stime),
// moltiplicato per il nuovo obiettivo (3,5% "difesa vera" entro il 2035, 5% con il resto).
const pil2026 = (spesa: number, pct: number) => spesa / (pct / 100);
export const OBIETTIVO = {
  it: { core: Math.round((pil2026(ultimo(IT_SERIE), PIL_NUM.it) * 3.5) / 100), tot: Math.round((pil2026(ultimo(IT_SERIE), PIL_NUM.it) * 5) / 100) },
  es: { core: Math.round((pil2026(ultimo(ES_SERIE), PIL_NUM.es) * 3.5) / 100), tot: Math.round((pil2026(ultimo(ES_SERIE), PIL_NUM.es) * 5) / 100) },
};

// Formati numerici usati nei testi generati (FAQ, metadata). "de-DE" per lo spagnolo:
// mette il punto delle migliaia anche sui numeri a 4 cifre (1.529), come si scrive in Spagna.
export const numEs = (n: number, dec = 0) => n.toLocaleString("de-DE", { minimumFractionDigits: dec, maximumFractionDigits: dec });
export const numIt = (n: number, dec = 0) => n.toLocaleString("it-IT", { minimumFractionDigits: dec, maximumFractionDigits: dec });
export const mldIt = (milioni: number) => (milioni / 1000).toLocaleString("it-IT", { maximumFractionDigits: 1 });

// I numeri che tornano in FAQ, metadata e testi: tutti calcolati dalle serie qui sopra.
export const IT_TOT = ultimo(IT_SERIE);
export const ES_TOT = ultimo(ES_SERIE);
export const IT_TESTA = aTesta(IT_TOT, ABITANTI.it);
export const ES_TESTA = aTesta(ES_TOT, ABITANTI.es);
// Il salto vero è tra il 2024 e il 2025 (il 2026 sale di poco): è quello che raccontiamo.
export const IT_SALTO = anno(2025, IT_SERIE) - anno(2024, IT_SERIE);
export const ES_SALTO = anno(2025, ES_SERIE) - anno(2024, ES_SERIE);
export const IT_VOLTE = IT_TOT / IT_SERIE[0];
export const ES_VOLTE = ES_TOT / ES_SERIE[0];
// Spagna: quanto del salto 2024-2025 è finito in armi e mezzi (calcolo NOSTRO, NATO Tab. 1 e 8a).
export const ES_ARMI_2024 = Math.round((anno(2024, ES_SERIE) * VOCI.es[2024].armi) / 100);
export const ES_ARMI_2025 = Math.round((anno(2025, ES_SERIE) * VOCI.es[2025].armi) / 100);
export const ES_ARMI_SU_10 = Math.round(((ES_ARMI_2025 - ES_ARMI_2024) / ES_SALTO) * 10);

const soldEs = STIPENDI_ES[0];
const sargEs = STIPENDI_ES.find((r) => r.grado === "Sargento")!;
const tenEs = STIPENDI_ES.find((r) => r.grado === "Teniente")!;

export const FAQ_IT = [
  { q: "Quanto spende l'Italia per la difesa all'anno?", a: `Circa ${mldIt(IT_TOT)} miliardi di euro nel 2026, secondo la stima della NATO. È il ${PIL.it[2026]} del PIL: circa ${numIt(IT_TESTA)} € per ogni abitante. Nel 2025 erano ${mldIt(anno(2025, IT_SERIE))} miliardi (anche questa è una stima NATO), nel 2024 ${mldIt(anno(2024, IT_SERIE))}.` },
  { q: "Quanto spende l'Italia per la difesa in percentuale del PIL?", a: `Il ${PIL.it[2026]} nel 2026 e il ${PIL.it[2025]} nel 2025 (stime NATO). Nel 2014 era l'${PIL.it[2014]}. Il 2025 è il primo anno dal 2014 in cui l'Italia arriva al 2% chiesto dalla NATO.` },
  { q: "Quanto spenderà l'Italia per la difesa nel 2027?", a: `A ottobre il governo ha proposto ${mldIt(MINISTERO_IT.ddl2027)} miliardi di euro per il Ministero della Difesa nel 2027. Poi il testo è cambiato in Parlamento. La legge è uscita il 30 dicembre 2026, ma non abbiamo ancora trovato la cifra finale del ministero. Non confrontarla con i ${mldIt(IT_TOT)} miliardi della NATO: è un altro conto.` },
  { q: "Quanto sono cresciute le spese militari negli ultimi 10 anni?", a: `Da ${mldIt(IT_SERIE[0])} miliardi nel 2014 a ${mldIt(IT_TOT)} miliardi nel 2026 (stima NATO): circa ${numIt(IT_VOLTE, 1)} volte tanto. Il salto più grosso è tra il 2024 e il 2025: ${mldIt(IT_SALTO)} miliardi in più in un anno solo.` },
  { q: "Cosa vuol dire il 5% del PIL per la difesa?", a: `Nel giugno 2025 i Paesi NATO hanno promesso di arrivare al 5% del PIL entro il 2035: 3,5% per la difesa vera e 1,5% per spese collegate (infrastrutture, sicurezza informatica, industria). Per l'Italia il 3,5% vorrebbe dire circa ${mldIt(OBIETTIVO.it.core)} miliardi l'anno, il 5% circa ${Math.round(OBIETTIVO.it.tot / 1000)}. È un nostro calcolo sul PIL 2026 stimato dalla NATO.` },
  { q: "Quanto guadagna un soldato italiano?", a: "Un graduato (caporal maggiore) prende di parte fissa circa 25.000 € lordi l'anno, più la tredicesima: circa 2.080 € lordi al mese. Un sergente circa 27.300 €, un tenente circa 33.800 €. Poi si aggiungono anzianità, indennità e missioni. Fonte: tabelle del Ministero della Difesa (DPR 52/2025)." },
  { q: "Quanto costa la difesa a ogni italiano?", a: `Circa ${numIt(IT_TESTA)} € all'anno a testa nel 2026 (stima NATO), neonati compresi. Non è una tassa a parte: esce dal salvadanaio generale delle tasse.` },
];

export const FAQ_ES = [
  { q: "¿Cuánto gasta España en defensa al año?", a: `Unos ${numEs(ES_TOT)} millones de euros en 2026, según la estimación de la OTAN. Es el ${PIL.es[2026]} del PIB: unos ${numEs(ES_TESTA)} € por habitante. En 2025 eran ${numEs(anno(2025, ES_SERIE))} millones (también estimación OTAN) y en 2024, ${numEs(anno(2024, ES_SERIE))}.` },
  { q: "¿Qué porcentaje del PIB gasta España en defensa?", a: `El ${PIL.es[2025]} en 2025 y ${PIL.es[2026] === PIL.es[2025] ? "lo mismo" : `el ${PIL.es[2026]}`} en 2026 (estimaciones OTAN). En 2014 era el ${PIL.es[2014]}. 2025 es el primer año en que España llega al 2% desde que se pactó en 2014.` },
  { q: "¿Cuánto gasta realmente España en defensa?", a: `Depende de quién cuente. El presupuesto del Ministerio de Defensa es solo una parte. La OTAN suma también pensiones militares, misiones y programas de armas que paga Industria. Con esa cuenta, común para todos los países, salen ${numEs(ES_TOT)} millones en 2026 (estimación OTAN).` },
  { q: "¿Cuánto gasta España en defensa frente a Marruecos?", a: `Según el SIPRI, España gastó ${numEs(SIPRI.esMld * 1000)} millones de dólares en 2025 y Marruecos ${numEs(SIPRI.maroccoMld * 1000)} millones: unas seis veces más. Pero Marruecos pone una parte mayor de lo que produce: el ${pct(BM_PIL_2025.marocco)} de su PIB, frente al ${pct(BM_PIL_2025.es)} de España (Banco Mundial, 2025).` },
  { q: "¿Cuál es el presupuesto de defensa de España para 2027?", a: "A 27 de diciembre de 2026 no hemos encontrado una cifra oficial. El 21 de diciembre el Gobierno aprobó cómo se prorrogan en 2027 los Presupuestos que ya estaban en vigor en 2026. La nota de Hacienda no dice cuánto toca a Defensa." },
  { q: "¿Cuánto cobra un militar en España?", a: `Un soldado o marinero cobra de parte fija unos ${numEs(soldEs.mese)} € brutos al mes en 2026, y unos ${numEs(Math.round(soldEs.anno / 100) * 100)} € al año con las pagas extra. Un sargento, unos ${numEs(sargEs.mese)} € al mes; un teniente, unos ${numEs(tenEs.mese)} €. Luego se suman trienios, destino y misiones. Cálculo nuestro con las tablas oficiales de Hacienda de 2026 y el BOE.` },
  { q: "¿Qué es el 5% del PIB que pide la OTAN?", a: `En junio de 2025 los países de la OTAN prometieron llegar al 5% del PIB en 2035: un 3,5% para defensa pura y un 1,5% para gastos relacionados. España pidió flexibilidad y defiende que con un 2,1% cumple. Para España, el 3,5% serían unos ${numEs(Math.round(OBIETTIVO.es.core / 1000) * 1000)} millones al año (cálculo nuestro sobre el PIB de 2026 que estima la OTAN).` },
];
