import ranks from "@/data/rankings-es.json";
import { nEu } from "@/data/fasce-sindaci";

// Una sola fuente para /cuanto-cobra-un-ministro/ y /quanto-guadagna-un-ministro/.
// page.tsx (servidor) lee de aquí FAQ y cifras y se las pasa al cliente: así el
// JSON-LD y lo que se ve son el mismo texto, y rankings-es.json no entra en el
// bundle del navegador (el cliente solo importa los TIPOS de este archivo).
//
// Regla de la página: se habla del CARGO, nunca de la persona. Ningún nombre.

export type Fonte = { name: string; url: string };
export type Faq = { q: string; a: string };

// ─────────────────────────────── FUENTES ───────────────────────────────
export const FUENTES = {
  transparenciaPresidencia: {
    name: "Portal de la Transparencia · Retribuciones de la Presidencia del Gobierno (2025)",
    url: "https://transparencia.gob.es/servicios-buscador/buscar.htm?categoria=retribuciones&ente=EA0008567&lang=es",
  },
  transparenciaAltosCargos: {
    name: "Portal de la Transparencia · Retribuciones de altos cargos (2025, publicado el 19/01/2026)",
    url: "https://transparencia.gob.es/publicidad-activa/por-materias/altos-cargos/retribuciones",
  },
  boeLey31: {
    name: "BOE · Ley 31/2022, de Presupuestos Generales del Estado para 2023 (art. 21.Uno)",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-2022-22128",
  },
  boeRdl14: {
    name: "BOE · Real Decreto-ley 14/2025 (subida de 2026)",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-2025-24445",
  },
  gazzettaDl54: {
    name: "Gazzetta Ufficiale · DL 21/05/2013 n. 54, art. 3 (divieto di cumulo), convertito dalla legge 85/2013",
    url: "https://www.gazzettaufficiale.it/atto/serie_generale/caricaArticolo?art.codiceRedazionale=13A06329&art.dataPubblicazioneGazzetta=2013-07-19&art.flagTipoArticolo=0&art.idArticolo=3&art.idGruppo=0&art.idSottoArticolo=1&art.idSottoArticolo1=10&art.progressivo=0&art.versione=1",
  },
  governoMinistro: {
    name: "Presidenza del Consiglio · Amministrazione trasparente, compensi di un ministro senza portafoglio (legge 418/1999)",
    url: "https://presidenza.governo.it/AmministrazioneTrasparente/Organizzazione/OrganiIndirizzoPolitico/GovernoMeloni/MinLocatelli/Locatelli_compensi.pdf",
  },
  maseSottosegretario: {
    name: "Ministero dell'Ambiente e della Sicurezza Energetica · dichiarazione compensi legge 418/1999 (24/01/2023)",
    url: "https://www.mase.gov.it/sites/default/files/archivio/allegati/curriculum/sottosegretario_barbaro/2023_02_02_compensi_l_418_99.pdf",
  },
  governoPremier: {
    name: "Presidenza del Consiglio · dichiarazione dei compensi del Presidente del Consiglio (20/01/2023)",
    url: "https://presidenza.governo.it/AmministrazioneTrasparente/Organizzazione/OrganiIndirizzoPolitico/GovernoMeloni/PresMeloni/PresMeloni__Compensi.pdf",
  },
  giustizia: {
    name: "Ministero della Giustizia · dichiarazione del ministro della Giustizia (16/11/2022)",
    url: "https://www.giustizia.it/cmsresources/cms/documents/CarloNordio_art14_c1_lettC_2022.pdf",
  },
  camera: {
    name: "Camera dei deputati · trattamento economico dei deputati",
    url: "https://www.camera.it/deputati/trattamento-economico",
  },
} satisfies Record<string, Fonte>;

// ─────────────────────────────── ESPAÑA ────────────────────────────────
// Portal de la Transparencia, retribuciones de altos cargos del año 2025
// (publicadas el 19/01/2026). Brutos al año, SIN trienios.
// ⚠️ Actualizar en enero de 2027, cuando el Portal publique las de 2026.
// Hasta entonces NO hay cifra oficial de 2026: no se publica ninguna estimación
// (la regla +1,5% de RDL 14/2025 se explica, pero no se multiplica).
// aggiornare a gennaio 2027
export const ANNO_ES = 2025;
export const PRES_2025 = 95943.96;
export const VICE_2025 = 90177.84;
export const MIN_2025 = 84650.36;
export const PAGAS_ES = 12; // 12 pagas, sin extraordinarias (Ley 31/2022, art. 21.Uno)
const mes = (n: number) => Math.round((n / PAGAS_ES) * 100) / 100;
export const PRES_MES = mes(PRES_2025); // 7.995,33
export const VICE_MES = mes(VICE_2025); // 7.514,82
export const MIN_MES = mes(MIN_2025); // 7.054,20

// Base de la ley: Ley 31/2022 (PGE 2023), art. 21.Uno, prorrogada. Brutos al año.
export const LEY_2023 = { pres: 90010.2, vice: 84600.72, min: 79415.16 };
// Subidas: 2025 +2,5%; 2026 +1,5% sobre lo cobrado al 31/12/2025, más +0,5% solo
// si el IPC supera el umbral (RDL 14/2025). Se cuentan, no se aplican.
export const SUBIDA_2025_PCT = 2.5;
export const SUBIDA_2026_PCT = 1.5;
export const SUBIDA_2026_EXTRA_PCT = 0.5;

// ─────────────────────────────── ITALIA ────────────────────────────────
// Deputato: indennità 10.435 € lordi al mese (Camera, trattamento economico).
export const DEPUTATO_IT_MESE = 10435;
export const DEPUTATO_IT_NETTO_CIRCA = 5000;
// Ministro o sottosegretario NON parlamentare: legge 418/1999 art. 1 c. 1.
// Cifra delle dichiarazioni pubblicate dal Governo (la più recente: gennaio 2023).
// ⚠️ DA RICONTROLLARE in Gazzetta prima di pubblicare (legge di bilancio 2025).
export const MIN_IT_NON_PARL_ANNO = 110424.12;
export const MIN_IT_NON_PARL_MESE = Math.round((MIN_IT_NON_PARL_ANNO / 12) * 100) / 100; // 9.202,01
// Diaria: netta al mese, solo nei mesi in cui matura (base: 15 giorni di presenza).
export const DIARIA_IT_NETTA = 3503.11;
// Quanto prende in meno, al mese e lordo, un ministro non parlamentare rispetto a un deputato.
export const DIFF_DEP_MIN_IT = Math.round(DEPUTATO_IT_MESE - MIN_IT_NON_PARL_MESE); // ≈ 1.233

// ─────────────────────── ALCALDES (dato ya en el sitio) ─────────────────
// ISPA: retribuciones de alcaldes. Se compara el último año ISPA con el sueldo
// del presidente del Gobierno de 2025.
export const ALCALDES_ANNO = ranks.year;
export const ALCALDES_SOPRA = ranks.topSalaries
  .filter((a) => a.amount > PRES_2025)
  .map((a) => ({ name: a.name, amount: a.amount }));
const alcaldeTop = ranks.topSalaries[0];

// ─────────────────────────────── FORMATO ───────────────────────────────
const eu = (n: number) => `${nEu(n)} €`;
// Con céntimos y punto de miles también en números de 4 cifras (7.995,33).
export const dec = (n: number) => {
  const [i, d] = n.toFixed(2).split(".");
  return `${i.replace(/\B(?=(\d{3})+(?!\d))/g, ".")},${d} €`;
};
const lista = (xs: string[], y: string) => (xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} ${y} ${xs[xs.length - 1]}`);

// ─────────────────────────────── TÍTULOS ───────────────────────────────
export const TITLE_ES = "¿Cuánto cobra un ministro y el presidente?";
export const DESC_ES = `Un ministro cobra ${eu(MIN_2025)} brutos al año; el presidente del Gobierno, ${eu(PRES_2025)} (${ANNO_ES}). En 12 pagas, sin extras. ¿Y hay alcaldes que cobran más?`;
export const TITLE_IT = "Quanto guadagna un ministro? E il premier?";
export const DESC_IT = `Un ministro che è anche parlamentare non prende un euro in più dal ministero. Chi non lo è prende ${eu(MIN_IT_NON_PARL_MESE)} lordi al mese. E il premier? Fonti del Governo.`;

// ─────────────────────────── RESPUESTA DIRECTA ─────────────────────────
export const RISPOSTA_ES =
  `Un ministro cobra ${dec(MIN_2025)} brutos al año (${ANNO_ES}). El presidente del Gobierno, ${dec(PRES_2025)}. ` +
  `Son 12 pagas y ninguna extra: unos ${eu(MIN_MES)} y ${eu(PRES_MES)} brutos al mes.`;

export const RISPOSTA_IT =
  `Dipende da una cosa: se il ministro è anche parlamentare. Se lo è, dal ministero non prende un euro in più. ` +
  `Se non lo è, prende ${dec(MIN_IT_NON_PARL_MESE)} lordi al mese. E il premier? Oggi dalla Presidenza del Consiglio prende zero: tiene solo lo stipendio da deputata.`;

// ─────────────────────────────── FAQ ───────────────────────────────────
const faqAlcaldeES = ALCALDES_SOPRA.length
  ? `Sí. Con los últimos datos oficiales de los alcaldes (${ALCALDES_ANNO}), ${ALCALDES_SOPRA.length === 1 ? "un alcalde cobró" : `${ALCALDES_SOPRA.length} alcaldes cobraron`} más de lo que cobra el presidente del Gobierno en ${ANNO_ES}: ` +
    `${lista(ALCALDES_SOPRA.map((a) => `${a.name} (${eu(a.amount)})`), "y")}. El presidente, ${eu(PRES_2025)} al año. Fuentes: ISPA y Portal de la Transparencia.`
  : `No. Con los últimos datos oficiales (${ALCALDES_ANNO}), el alcalde que más cobra es el de ${alcaldeTop.name}: ${eu(alcaldeTop.amount)} al año. El presidente del Gobierno, ${eu(PRES_2025)} (${ANNO_ES}).`;

export const FAQ_ES: Faq[] = [
  {
    q: "¿Cuánto cobra un ministro en España?",
    a: `${dec(MIN_2025)} brutos al año en ${ANNO_ES}, según el Portal de la Transparencia. Son 12 pagas de ${dec(MIN_MES)} brutos al mes, sin pagas extra. Si el ministro es funcionario, suma además sus trienios: lo que se cobra por cada tres años de antigüedad.`,
  },
  {
    q: "¿Cuál es el sueldo del presidente del Gobierno?",
    a: `${dec(PRES_2025)} brutos al año en ${ANNO_ES}: ${dec(PRES_MES)} brutos al mes, en 12 pagas y sin extras. Es la cifra que publica el Portal de la Transparencia para la Presidencia del Gobierno.`,
  },
  {
    q: "¿Cuánto cobra un vicepresidente del Gobierno?",
    a: `${dec(VICE_2025)} brutos al año en ${ANNO_ES}, sin contar trienios: ${dec(VICE_MES)} al mes. Un vicepresidente que es funcionario suma su antigüedad. Por eso un vicepresidente puede aparecer con una cifra más alta que la del propio presidente.`,
  },
  {
    q: "¿Cobra más un alcalde que el presidente del Gobierno?",
    a: faqAlcaldeES,
  },
  {
    q: "¿Cuánto cobrará el Gobierno en 2026?",
    a: `Todavía no hay cifra oficial. La regla ya está aprobada: una subida del ${String(SUBIDA_2026_PCT).replace(".", ",")}% sobre lo que se cobraba a 31 de diciembre de 2025, y un ${String(SUBIDA_2026_EXTRA_PCT).replace(".", ",")}% más solo si los precios (el IPC) suben por encima del límite fijado (Real Decreto-ley 14/2025). Las cifras oficiales de 2026 se esperan en enero de 2027: las de 2025 se publicaron el 19 de enero de 2026.`,
  },
  {
    q: "¿Un ministro que es diputado cobra dos sueldos?",
    a: "No. Del Estado cobra solo el sueldo del Gobierno. Si además es diputado o senador, puede recibir la indemnización para gastos de su Cámara, que no es un sueldo. Así lo explica el propio Portal de la Transparencia.",
  },
];

export const FAQ_IT: Faq[] = [
  {
    q: "Quanto guadagna un ministro in Italia?",
    a: `Dipende. Se è anche deputato o senatore, dal ministero non prende un euro in più: tiene solo lo stipendio da parlamentare (${eu(DEPUTATO_IT_MESE)} lordi al mese per un deputato), più diaria e rimborsi. Se non è parlamentare prende ${dec(MIN_IT_NON_PARL_ANNO)} lordi l'anno: ${dec(MIN_IT_NON_PARL_MESE)} al mese per 12 mesi, secondo le dichiarazioni pubblicate dal Governo (la più recente datata gennaio 2023).`,
  },
  {
    q: "Quanto guadagna il presidente del Consiglio?",
    a: `Dalla Presidenza del Consiglio, oggi, zero euro. Chi guida il Governo è deputata e prende solo lo stipendio da deputata: ${eu(DEPUTATO_IT_MESE)} lordi al mese (circa ${eu(DEPUTATO_IT_NETTO_CIRCA)} netti), più diaria e rimborsi della Camera. Lo dice la dichiarazione dei compensi del 20/01/2023, pubblicata dalla Presidenza del Consiglio. La legge 212 del 1952 dà al premier lo stipendio da ministro più il 50%, ma oggi non viene pagato: non si somma a quello da parlamentare.`,
  },
  {
    q: "Un ministro che è anche parlamentare prende due stipendi?",
    a: "No. Dal 2013 c'è il divieto di cumulo (decreto-legge 54/2013, articolo 3): il ministro o il sottosegretario che è anche parlamentare non prende niente in più dal Governo. Resta lo stipendio da parlamentare, con diaria e rimborsi.",
  },
  {
    q: "Quanto prende un ministro che non è parlamentare?",
    a: `${dec(MIN_IT_NON_PARL_ANNO)} lordi l'anno, cioè ${dec(MIN_IT_NON_PARL_MESE)} al mese per 12 mesi (legge 418/1999). In più una diaria di ${dec(DIARIA_IT_NETTA)} netti al mese, ma solo nei mesi in cui la matura: è legata alla presenza, con una base di 15 giorni. Senza diaria, sono circa ${eu(DIFF_DEP_MIN_IT)} lordi al mese meno di un deputato. Sono le cifre delle dichiarazioni pubblicate dal Governo: la più recente è di gennaio 2023.`,
  },
  {
    q: "Quanto guadagna un sottosegretario?",
    a: `Stessa regola del ministro. Se è parlamentare, dal Governo non prende niente in più. Se non lo è, prende ${dec(MIN_IT_NON_PARL_ANNO)} lordi l'anno: è la cifra della dichiarazione pubblicata dal Ministero dell'Ambiente il 24/01/2023.`,
  },
  {
    q: "Quanto guadagna il presidente del Governo spagnolo?",
    a: `${dec(PRES_2025)} lordi l'anno nel ${ANNO_ES}, secondo il Portale della Trasparenza spagnolo: ${dec(PRES_MES)} al mese, in 12 mensilità e senza tredicesima. Un ministro spagnolo prende ${dec(MIN_2025)}.`,
  },
];

export const faqLd = (faq: Faq[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

// Lo que el cliente necesita para pintar la página (solo números, serializable).
export const DATI = {
  ANNO_ES,
  PRES_2025,
  VICE_2025,
  MIN_2025,
  PRES_MES,
  VICE_MES,
  MIN_MES,
  LEY_2023,
  SUBIDA_2025_PCT,
  SUBIDA_2026_PCT,
  SUBIDA_2026_EXTRA_PCT,
  DEPUTATO_IT_MESE,
  MIN_IT_NON_PARL_ANNO,
  MIN_IT_NON_PARL_MESE,
  DIARIA_IT_NETTA,
  DIFF_DEP_MIN_IT,
  ALCALDES_ANNO,
  ALCALDES_SOPRA,
  FUENTES,
};
export type Dati = typeof DATI;
