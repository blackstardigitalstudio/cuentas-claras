import ranks from "@/data/rankings-es.json";
import { BASE_IT, FASCE_IT, lordoMensileIT, nEu } from "@/data/fasce-sindaci";
// Una sola fuente de verdad: las cifras vienen de las páginas dedicadas.
import { ASIG as SEN_ASIG, PAGAS as SEN_PAGAS } from "../cuanto-cobra-un-senador/dati";
import { DIP_ASIG, IT_LORDO, IT_DIARIA, CARGOS_CONGRESO } from "../cuanto-gana-un-diputado/dati";
import { PRES_2025, VICE_2025, MIN_2025, PRES_MES, MIN_MES } from "../cuanto-cobra-un-ministro/dati";

// Una sola fuente para las FAQ de /sueldos-politicos/ y /stipendi-politici/:
// la página las pinta y el JSON-LD las repite palabra por palabra.
// La primera pregunta es la que la gente teclea tal cual en Google
// («cuanto cobra un politico en españa»: 81 impresiones, 0 clics).
// ⚠️ Las preguntas exactas de cada cargo («¿Cuánto cobra un senador en España?»,
// «¿Cuánto cobra un ministro en España?», «Quanto guadagna un senatore in Spagna?»…)
// viven SOLO en su página dedicada: aquí van preguntas de comparación, para no
// competir con ellas en Google. Y sin rutas («/cuanto-…/») en el texto: no son
// enlaces y acaban tal cual en el JSON-LD.
// Todas las cifras ya están en el sitio, con su fuente:
// cargos del Gobierno → Portal de Transparencia 2025 (publicado el 19/01/2026);
// diputados → Congreso; senadores → Senado; alcaldes → ISPA;
// deputati italiani → Camera; sindaci → DM Interno 30/05/2022.

const es = (n: number) => `${nEu(n)} €`;
const itn = es;
// Con céntimos («3.366,99 €»), formato de-DE como en las páginas dedicadas.
const ec = (n: number) => `${n.toLocaleString("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €`;

// Tablas de cargos de España para PoliticosClient. Se pasan como prop desde el
// servidor: así rankings-es.json no entra en el bundle.
// ⚠️ Dos tablas, nunca mezcladas: el Gobierno en bruto AL AÑO (Portal de
// Transparencia) y los parlamentarios en base AL MES. Las pagas del diputado no
// están verificadas (ver cuanto-gana-un-diputado/dati.ts): un «× 12» al lado del
// «× 14» del senador inventaba una diferencia de miles de euros que no existe.
export type Cargo = { es: string; it: string; amount: number; href?: { es: string; it: string } };
const MIN_HREF = { es: "/cuanto-cobra-un-ministro/", it: "/quanto-guadagna-un-ministro/" };
export const POL_ES: Cargo[] = [
  { es: "Presidente del Gobierno", it: "Presidente del Governo", amount: Math.round(PRES_2025), href: MIN_HREF },
  { es: "Vicepresidente/a", it: "Vicepresidente", amount: Math.round(VICE_2025), href: MIN_HREF },
  { es: "Ministro/a", it: "Ministro", amount: Math.round(MIN_2025), href: MIN_HREF },
];
// Base bruta AL MES, con céntimos, 2026 (Senado y Congreso). Sin indemnizaciones.
export const POL_ES_MES: Cargo[] = [
  { es: "Senador/a", it: "Senatore", amount: SEN_ASIG, href: { es: "/cuanto-cobra-un-senador/", it: "/quanto-guadagna-un-senatore-in-spagna/" } },
  { es: "Diputado/a", it: "Deputato", amount: DIP_ASIG, href: { es: "/cuanto-gana-un-diputado/", it: "/quanto-guadagna-un-deputato/" } },
];

// Cargos del Congreso (Mesa y portavoces): base + complementos, € brutos al mes (1/12/2026). «cuanto cobra el
// presidente del congreso»: ~210 impresiones al mes en esta página, 0 clics y ninguna respuesta.
export const POL_ES_MESA: Cargo[] = CARGOS_CONGRESO.map((c) => ({ es: c.es, it: c.it, amount: c.total }));
const [presC, viceC] = CARGOS_CONGRESO;

const madrid = ranks.topSalaries[0];
const sindacoMin = lordoMensileIT(FASCE_IT[0]);

export type Faq = { q: string; a: string };

export const RISPOSTA_ES =
  `Depende del cargo. El presidente del Gobierno cobra ${es(PRES_2025)} brutos al año; un ministro, ${es(MIN_2025)} (2025); un diputado, ${ec(DIP_ASIG)} brutos al mes de base (Congreso, 2026), más indemnizaciones. ` +
  `Un alcalde cobra de media ${es(ranks.salaryAvg)} al año, pero uno de cada tres no cobra nada.`;

export const RISPOSTA_IT =
  `Dipende dalla carica. Un deputato prende ${itn(IT_LORDO)} lordi al mese (circa ${itn(IT_LORDO * 12)} l'anno), più ${itn(IT_DIARIA)} al mese di diaria per le spese. ` +
  `Un sindaco prende quello che fissa la legge: da ${itn(sindacoMin)} lordi al mese nei comuni più piccoli a ${itn(BASE_IT)} in una città metropolitana.`;

// Hacienda, «Cuantías retributivas 2027» (efectos 1/01/2027), leída el 2/01/2027. Es el sueldo FIJADO; las
// cifras de 2025 de arriba son lo PERCIBIDO (Portal de Transparencia). Puede subir otro 0,5% (RDL 14/2025).
export const GOB_2027 = { pres: 101283.36, vice: 95196.36, min: 89361.36 };

export const FAQ_ES: Faq[] = [
  {
    q: "¿Cuánto cobra un político en España?",
    a: `${RISPOSTA_ES} El que más cobra entre los alcaldes es el de ${madrid.name}: ${es(madrid.amount)} (${ranks.year}).`,
  },
  {
    q: "¿Quién cobra más dentro del Gobierno?",
    a: `El presidente: ${es(PRES_2025)} brutos al año (2025). Un vicepresidente cobra ${es(VICE_2025)} y un ministro, ${es(MIN_2025)}. Son 12 pagas, sin extras. Dato del Portal de Transparencia. Si además son diputados, solo cobran el sueldo del Gobierno, más la indemnización por gastos de la Cámara.`,
  },
  {
    q: "¿Hay alcaldes que cobran más que el presidente del Gobierno?",
    a: `Sí. En ${ranks.year} el alcalde de ${madrid.name} cobró ${es(madrid.amount)}, el de ${ranks.topSalaries[1].name} ${es(ranks.topSalaries[1].amount)} y el de ${ranks.topSalaries[2].name} ${es(ranks.topSalaries[2].amount)}. El presidente del Gobierno, ${es(PRES_2025)} (2025).`,
  },
  {
    q: "¿Quién cobra más: diputado, senador o ministro?",
    a: `El ministro: ${ec(MIN_MES)} brutos al mes (2025, en 12 pagas). Un senador tiene ${ec(SEN_ASIG)} al mes de base, en ${SEN_PAGAS} pagas, y un diputado ${ec(DIP_ASIG)} al mes de base (Senado y Congreso, 2026). A los dos parlamentarios se suma una indemnización para gastos que no paga IRPF. El detalle está en la página de cada cargo.`,
  },
  {
    q: "¿Cuánto cobra el presidente del Gobierno en 2027?",
    a: `El sueldo fijado para 2027 es de ${ec(GOB_2027.pres)} brutos al año, en 12 pagas. Un vicepresidente tiene ${ec(GOB_2027.vice)} y un ministro, ${ec(GOB_2027.min)}. Es la tabla del Ministerio de Hacienda, con la subida del 4,5%.`,
  },
  {
    q: "¿Cuánto cobra el presidente del Congreso de los Diputados?",
    a: `${ec(presC.total)} brutos al mes. Son los ${ec(DIP_ASIG)} de base de cualquier diputado más ${ec(presC.comp)} de complementos por el cargo. Un vicepresidente del Congreso llega a ${ec(viceC.total)}. Esa suma paga IRPF. Aparte, como cualquier diputado, recibe la indemnización para gastos, que no lo paga. La suma es nuestra, con las cifras del Congreso (1/12/2026).`,
  },
  {
    q: "¿Cuánto gana un diputado en Italia?",
    a: `La indemnización de un diputado de la Cámara es de ${es(IT_LORDO)} brutos al mes (unos ${es(IT_LORDO * 12)} al año). Además: una dieta de ${es(IT_DIARIA)} al mes y otros reembolsos para gastos (no son sueldo).`,
  },
  {
    q: "¿De dónde sale este dinero?",
    a: "De tus impuestos. Los sueldos de los altos cargos se publican oficialmente: Portal de Transparencia, Congreso y Senado en España (y el ISPA para los alcaldes); la Cámara de Diputados en Italia.",
  },
];

export const FAQ_IT: Faq[] = [
  {
    q: "Quanto guadagna un politico in Italia?",
    a: `${RISPOSTA_IT} Il Presidente della Repubblica ha un assegno di 239.182 € l'anno.`,
  },
  {
    q: "Quanto guadagna un deputato italiano?",
    a: `L'indennità di un deputato è di ${itn(IT_LORDO)} lordi al mese (circa ${itn(IT_LORDO * 12)} l'anno). In più: diaria di ${itn(IT_DIARIA)} al mese e altri rimborsi per le spese, che non sono stipendio. Il netto, voce per voce, è nella pagina del deputato.`,
  },
  {
    q: "Quanto guadagna il Presidente della Repubblica?",
    a: "L'assegno è di 239.182 € lordi l'anno. Dal 2022 il presidente Mattarella lo ha ridotto di sua scelta a 179.836 €, pari alla sua pensione da professore.",
  },
  {
    q: "Quanto guadagna un sindaco in Italia?",
    a: `Lo decide la legge in base agli abitanti, non il comune: da ${itn(sindacoMin)} lordi al mese nei comuni fino a 3.000 abitanti a ${itn(BASE_IT)} per il sindaco di una città metropolitana. Se il sindaco continua a lavorare da dipendente, prende la metà.`,
  },
  {
    q: "E in Spagna, chi guadagna di più tra premier, ministri e parlamentari?",
    a: `Il presidente del Governo: ${itn(PRES_2025)} lordi l'anno (2025), cioè ${ec(PRES_MES)} al mese in 12 mensilità. Meno di un deputato italiano. Un ministro prende ${ec(MIN_MES)} al mese. Un senatore ha ${ec(SEN_ASIG)} lordi al mese di base, in ${SEN_PAGAS} mensilità, e un deputato ${ec(DIP_ASIG)} al mese di base (Senado e Congreso, 2026). Ai parlamentari si aggiunge un rimborso spese esentasse. Il dettaglio è nella pagina di ogni carica.`,
  },
  {
    q: "Da dove escono questi soldi?",
    a: "Dalle tue tasse. Gli stipendi delle alte cariche sono pubblicati ufficialmente: Portale della Trasparenza, Congreso e Senado in Spagna; la Camera in Italia; per i sindaci, il decreto del Ministero dell'Interno.",
  },
];

export const faqLd = (faq: Faq[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});
