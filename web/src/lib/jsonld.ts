// Dati strutturati "Article" con la CITAZIONE della fonte.
//
// PERCHÉ SERVE: i motori con l'AI (le AI Overviews di Google, ChatGPT,
// Perplexity) citano volentieri le pagine che dichiarano in modo leggibile da
// una macchina DA DOVE viene il numero. Noi la fonte ce l'abbiamo sempre, ma
// finora stava solo nel testo: nessuna pagina la dichiarava nello schema.
// È la differenza tra essere letti e essere citati.
//
// Regola: `source` deve puntare alla fonte VERA di quella pagina, quella che la
// pagina mostra già al lettore. Mai una fonte generica messa lì per riempire.

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.cuentas-clara.com";

export type Fonte = { name: string; url: string };

// L'Organization è dichiarata per intero nel layout (@id `${SITE}/#org`); qui la
// richiamiamo con lo stesso @id, più nome e logo per chi non risolve i riferimenti.
export const ORG_REF = {
  "@type": "Organization",
  "@id": `${SITE}/#org`,
  name: "Cuentas Claras",
  url: SITE,
  logo: { "@type": "ImageObject", url: `${SITE}/logo.png` },
};
// La persona vera dietro al sito: stesso @id usato in /quien-lo-hace/ e nel layout.
const PERSON = {
  "@type": "Person",
  "@id": "https://www.blackstardigitalstudio.com/cv/#matteo-stella",
  name: "Matteo Stella",
  url: `${SITE}/quien-lo-hace/`,
};

// Le date devono essere ISO e vere: una data scritta male blocca il build
// invece di finire online.
function isoDate(d: string | undefined, campo: string) {
  if (!d) return undefined;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) throw new Error(`articleLd: ${campo} "${d}" non è una data ISO AAAA-MM-GG`);
  return d;
}

export function articleLd(opts: {
  headline: string;
  lang: "es" | "it";
  url: string;
  source: Fonte | Fonte[];
  about: string;
  description?: string;
  /** Data del DATO principale (ISO AAAA-MM-GG), la stessa della riga <Aggiornato>. Mai new Date(). */
  dateModified?: string;
  /** Data di prima pubblicazione della pagina (ISO), se nota. */
  datePublished?: string;
  /** Chi firma: l'Organization del sito (default) o la Person di /quien-lo-hace/. */
  author?: "org" | "person";
}) {
  const fonti = Array.isArray(opts.source) ? opts.source : [opts.source];
  const dateModified = isoDate(opts.dateModified, "dateModified");
  const datePublished = isoDate(opts.datePublished, "datePublished");
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: opts.headline,
    ...(opts.description ? { description: opts.description } : {}),
    inLanguage: opts.lang,
    url: opts.url,
    isPartOf: { "@type": "WebSite", "@id": `${SITE}/#website`, name: "Cuentas Claras", url: opts.url.split("/").slice(0, 3).join("/") },
    ...(datePublished ? { datePublished } : {}),
    ...(dateModified ? { dateModified } : {}),
    author: opts.author === "person" ? PERSON : ORG_REF,
    // Stesso @id dell'Organization nel JSON-LD del layout: per Google è un'entità sola.
    publisher: ORG_REF,
    about: { "@type": "Thing", name: opts.about },
    citation: fonti.map((f) => ({ "@type": "CreativeWork", name: f.name, url: f.url })),
    isAccessibleForFree: true,
  };
}

// Le fonti ufficiali ricorrenti, in un posto solo: se un URL cambia si corregge
// qui e non in venti pagine.
export const FONTI = {
  haciendaDeuda: { name: "Ministerio de Hacienda · Deuda viva de las Entidades Locales (31/12/2025)", url: "https://www.hacienda.gob.es/CDI/Sist%20Financiacion%20y%20Deuda/InformacionEELLs/2025/Deuda-viva-ayuntamientos-202512.xlsx" },
  ispa: { name: "MTDFP · ISPA, retribuciones de alcaldes (ejercicio 2024)", url: "https://digital.gob.es/content/dam/portal-mtdfp/funcion-publica/dgfp/ispa/ispa2025/retrib_2024/retribuciones_alcaldes.xlsx" },
  siope: { name: "SIOPE · Ragioneria Generale dello Stato (MEF)", url: "https://bdap-opendata.rgs.mef.gov.it" },
  alcaldes: { name: "Ministerio de Política Territorial · Cargos Representativos Locales", url: "https://concejales.redsara.es/consulta" },
  dmInterno: { name: "Ministero dell'Interno · DM 30/05/2022, indennità amministratori locali", url: "https://dait.interno.gov.it/documenti/decreto-fl-30-05-2022-all-a.pdf" },
  accise: { name: "Camera dei deputati · Accise sui carburanti", url: "https://temi.camera.it/leg19/temi/19_tl18_accise.html" },
  irpef: { name: "Agenzia delle Entrate · aliquote e calcolo dell'IRPEF", url: "https://www.agenziaentrate.gov.it/portale/imposta-sul-reddito-delle-persone-fisiche-irpef-/aliquote-e-calcolo-dell-irpef" },
  manovra2027: { name: "Legge 30/12/2026 n. 242, Bilancio 2027 · Gazzetta Ufficiale n. 302 del 30/12/2026", url: "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:legge:2026-12-30;242" },
  ley31: { name: "Ley 31/2022 de Presupuestos Generales del Estado (disp. adic. 27ª)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2022-22128" },
  topes2027: { name: "Ministerio de Hacienda · Cuantías retributivas 2027 (Real Decreto-ley 37/2026)", url: "https://www.sepg.pap.hacienda.gob.es/sitios/sepg/es-ES/CostesPersonal/EstadisticasInformes/Documents/A%c3%91O%202027/Cuant%c3%adas%20retributivas%202027.pdf" },
  lbrl: { name: "Ley 7/1985, Reguladora de las Bases del Régimen Local", url: "https://www.boe.es/buscar/act.php?id=BOE-A-1985-5392" },
  tuel: { name: "D.Lgs. 267/2000 · Testo unico degli enti locali", url: "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2000-08-18;267" },
  uefaCircular2627: { name: "UEFA · Circular 48/2026, reparto 2026/27 (13/07/2026)", url: "https://www.ksi.is/api/download/media/e1wixrnh/20260713_circular_2026_48_en-1.pdf" },
  uefa: { name: "UEFA · distribución de ingresos", url: "https://www.uefa.com/" },
  fifa: { name: "FIFA · media releases", url: "https://inside.fifa.com/" },
  deloitte: { name: "Deloitte Football Money League", url: "https://www.deloitte.com/uk/en/services/consulting-financial/analysis/deloitte-football-money-league.html" },
  bde: { name: "Banco de España · deuda de las Administraciones Públicas", url: "https://www.bde.es/" },
  bankitalia: { name: "Banca d'Italia · debito delle Amministrazioni pubbliche", url: "https://www.bancaditalia.it/" },
  comisionUE: { name: "Comisión Europea · Recovery and Resilience Facility", url: "https://commission.europa.eu/strategy-and-policy/recovery-plan-europe_en" },
  sanidad: { name: "Ministerio de Sanidad · Estadística de Gasto Sanitario Público", url: "https://www.sanidad.gob.es/estadEstudios/estadisticas/inforRecopilaciones/gastoSanitario2005/home.htm" },
  istat: { name: "Istat · assistenza e previdenza", url: "https://www.istat.it/statistiche-per-tema/settori/assistenza-e-previdenza/" },
  segSocial: { name: "Seguridad Social · estadísticas y presupuestos", url: "https://www.seg-social.es/wps/portal/wss/internet/EstadisticasPresupuestosEstudios" },
  nato: { name: "NATO · Defence Investment of NATO Countries (2014-2026)", url: "https://www.nato.int/content/dam/nato/webready/documents/finance/def-exp-2026-en.pdf" },
  sipri: { name: "SIPRI · Trends in World Military Expenditure, 2025", url: "https://www.sipri.org/sites/default/files/2026-04/2604_milex_2025.pdf" },
  moncloaDefensa: { name: "La Moncloa · Plan Industrial y Tecnológico para la Seguridad y la Defensa (2025)", url: "https://lamoncloa.gob.es/consejodeministros/resumenes/Documents/2025/230425-plan-industrial-y-tecnologico-para-la-seguridad-y-la-defensa.pdf" },
  difesaStipendi: { name: "Ministero della Difesa · Trattamento economico, tabelle DPR 52/2025", url: "https://www.difesa.it/amministrazione-trasparente/persomil/trattamento-economico-anno-2025/71246.html" },
  sepg2025: { name: "Hacienda · SEPG, retribuciones del personal funcionario 2025 (RD-ley 14/2025)", url: "https://www.sepg.pap.hacienda.gob.es/sitios/sepg/es-ES/CostesPersonal/EstadisticasInformes/Documents/A%C3%91O%202025/Retribuciones%20del%20personal%20funcionario.%20Real%20Decreto-ley%2014%202025,%20de%202%20de%20diciembre.pdf" },
  sepg2026: { name: "Hacienda · SEPG, retribuciones del personal funcionario 2026 (RD-ley 14/2025)", url: "https://www.sepg.pap.hacienda.gob.es/sitios/sepg/es-ES/CostesPersonal/EstadisticasInformes/Documents/A%C3%91O%202026/Retribuciones%20del%20personal%20funcionario%202026.%20Real%20Decreto-ley%2014%202025%2C%20de%202%20de%20diciembre..pdf" },
  rd248: { name: "BOE · Real Decreto 248/2025, retribuciones de las Fuerzas Armadas", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2025-6002" },
  ocse: { name: "OCDE · Taxing Wages 2026 (datos 2025)", url: "https://doi.org/10.1787/3a5169ef-en" },
  // Politici ed elezioni (15/12/2026). Stesse fonti delle pagine dedicate
  // (cuanto-cobra-un-senador, cuanto-gana-un-diputado, cuanto-cobra-un-ministro,
  // cuanto-cobra-un-partido-por-voto, subvenciones-partidos-politicos).
  senado: { name: "Senado · Régimen económico de los senadores (15/09/2026)", url: "https://www.senado.es/web/composicionorganizacion/senadores/regimeneconomico/index.html" },
  congreso: { name: "Congreso de los Diputados · Régimen económico y ayudas de los diputados (1/12/2026)", url: "https://www.congreso.es/es/cem/regecodip" },
  congresoCese: { name: "Congreso de los Diputados · Reglamento de pensiones parlamentarias, art. 12 (indemnización por cese)", url: "https://www.congreso.es/docu/prot_social/6_4_IndemnizacionCese.pdf" },
  transparenciaAltosCargos: { name: "Portal de la Transparencia · Retribuciones de altos cargos (2025)", url: "https://transparencia.gob.es/publicidad-activa/por-materias/altos-cargos/retribuciones" },
  boeRdl14_2025: { name: "BOE · Real Decreto-ley 14/2025 (subida de 2026)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2025-24445" },
  boeOrdenGenerales2026: { name: "BOE · Orden HAC/1062/2026, subvenciones electorales de las generales del 29/11/2026", url: "https://www.boe.es/boe/dias/2026/10/08/pdfs/BOE-A-2026-20962.pdf" },
  boeOrdenLocales2023: { name: "BOE · Orden HFP/329/2023, subvenciones electorales de las locales del 28/05/2023", url: "https://www.boe.es/boe/dias/2023/04/05/pdfs/BOE-A-2023-8578.pdf" },
  boeSubvPartidos: { name: "BOE-A-2026-1645 · Subvenciones de funcionamiento a partidos, 4º trimestre 2025", url: "https://www.boe.es/boe/dias/2026/01/23/pdfs/BOE-A-2026-1645.pdf" },
  ineMunicipales2027: { name: "INE · Elecciones municipales del 23 de mayo de 2027", url: "https://ine.es/dyngs/Prensa/EM2027CEREARV.htm" },
  camera: { name: "Camera dei deputati · Trattamento economico dei deputati", url: "https://www.camera.it/deputati/trattamento-economico" },
  cameraBollettinoRef2025: { name: "Camera dei deputati · V Commissione, bollettino 7/05/2025 (relazione tecnica DL 27/2025)", url: "https://documenti.camera.it/leg19/resoconti/commissioni/bollettini/pdf/2025/05/07/leg.19.bol0491.data20250507.com05.pdf" },
  governoPremierCompensi: { name: "Presidenza del Consiglio · dichiarazione dei compensi del Presidente del Consiglio (20/01/2023)", url: "https://presidenza.governo.it/AmministrazioneTrasparente/Organizzazione/OrganiIndirizzoPolitico/GovernoMeloni/PresMeloni/PresMeloni__Compensi.pdf" },
  mef2xmille2025: { name: "MEF · Dipartimento delle Finanze · Due per mille IRPEF ai partiti, dichiarazioni 2025", url: "https://www1.finanze.gov.it/finanze/2xmille/public/index.php?tree=2025AADUEXM0101" },
  normattivaDl149: { name: "Normattiva · DL 149/2013 (abolizione dei rimborsi elettorali ai partiti)", url: "https://www.normattiva.it/eli/id/2013/12/28/13G00194/ORIGINAL" },
} satisfies Record<string, Fonte>;
