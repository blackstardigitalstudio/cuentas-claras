// Le fonti ufficiali del sito, raggruppate per tema, per la pagina «Cómo
// trabajamos» / «Come lavoriamo». Gli URL NON si scrivono qui: vengono da
// FONTI in lib/jsonld.ts (un posto solo, se un link cambia si corregge lì).
//
// Se qualcuno aggiunge una fonte a FONTI e si dimentica di metterla in un
// gruppo, non sparisce: finisce da sola in «Otras fuentes / Altre fonti».

import { FONTI, type Fonte } from "@/lib/jsonld";
import { DATA_SOURCE_URL } from "@/lib/data";

type Chiave = keyof typeof FONTI;

// Fonti da non elencare. Vuoto: le fonti sui finanziamenti ai partiti
// (/subvenciones-partidos-politicos/ ↔ /due-per-mille-partiti/) sono entrate nel
// gruppo «politicos» con il «sì» di Matteo del 15/12/2026 (AGENTS.md §2-bis).
const ESCLUSE: Chiave[] = [];

// Fonti vere usate dal sito che non stanno in FONTI (stesso URL del codice che le usa).
const EXTRA = {
  // lib/data.ts → DATA_SOURCE_URL: presupuestos y liquidaciones de los ayuntamientos.
  haciendaPresupuestos: {
    name: "Ministerio de Hacienda · Presupuestos y liquidaciones de las Entidades Locales (datos.gob.es)",
    url: DATA_SOURCE_URL,
  },
  // AGENTS.md §3-bis → data/etl-sindaci-it.mjs: sindaci italiani in carica.
  viminaleSindaci: {
    name: "Ministero dell'Interno · Amministratori locali in carica (open data)",
    url: "https://dait.interno.gov.it/elezioni/open-data/amministratori-locali-in-carica",
  },
} satisfies Record<string, Fonte>;

type Gruppo = { id: string; es: string; it: string; fonti: Fonte[] };

const GRUPPI_BASE: { id: string; es: string; it: string; chiavi: Chiave[]; extra?: Fonte[] }[] = [
  {
    id: "ayuntamientos",
    es: "Presupuestos y deuda de los ayuntamientos",
    it: "Bilanci e debito dei comuni",
    chiavi: ["haciendaDeuda", "siope"],
    extra: [EXTRA.haciendaPresupuestos],
  },
  {
    id: "alcaldes",
    es: "Alcaldes, sindaci y concejales",
    it: "Sindaci, alcaldes e consiglieri",
    chiavi: ["alcaldes", "ispa", "topes2027", "ley31", "lbrl", "dmInterno", "tuel"],
    extra: [EXTRA.viminaleSindaci],
  },
  {
    id: "politicos",
    es: "Políticos y elecciones",
    it: "Politici ed elezioni",
    chiavi: [
      "congreso",
      "congresoCese",
      "senado",
      "transparenciaAltosCargos",
      "boeRdl14_2025",
      "boeOrdenGenerales2026",
      "boeOrdenLocales2023",
      "ineMunicipales2027",
      "camera",
      "cameraBollettinoRef2025",
      "governoPremierCompensi",
      "boeSubvPartidos",
      "mef2xmille2025",
      "normattivaDl149",
    ],
  },
  {
    id: "deuda",
    es: "Deuda del país y fondos europeos",
    it: "Debito pubblico e fondi europei",
    chiavi: ["bde", "bankitalia", "comisionUE"],
  },
  {
    id: "pensiones",
    es: "Pensiones y sanidad",
    it: "Pensioni e sanità",
    chiavi: ["segSocial", "istat", "sanidad"],
  },
  {
    id: "sueldos",
    es: "Sueldos públicos y defensa",
    it: "Stipendi pubblici e difesa",
    chiavi: ["sepg2025", "sepg2026", "rd248", "difesaStipendi", "nato", "sipri", "moncloaDefensa"],
  },
  {
    id: "impuestos",
    es: "Impuestos",
    it: "Tasse",
    chiavi: ["irpef", "ocse"],
  },
  {
    id: "futbol",
    es: "Fútbol (premios oficiales y cuentas de los clubes)",
    it: "Calcio (premi ufficiali e conti dei club)",
    chiavi: ["uefa", "fifa", "deloitte"],
  },
];

export function fontiPerTema(): Gruppo[] {
  const usate = new Set<Chiave>(ESCLUSE);
  const gruppi: Gruppo[] = GRUPPI_BASE.map((g) => {
    g.chiavi.forEach((k) => usate.add(k));
    return { id: g.id, es: g.es, it: g.it, fonti: [...(g.extra ?? []), ...g.chiavi.map((k) => FONTI[k])] };
  });
  const altre = (Object.keys(FONTI) as Chiave[]).filter((k) => !usate.has(k)).map((k) => FONTI[k]);
  if (altre.length) gruppi.push({ id: "otras", es: "Otras fuentes", it: "Altre fonti", fonti: altre });
  return gruppi;
}
