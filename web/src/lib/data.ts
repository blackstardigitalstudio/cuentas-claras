// ---------------------------------------------------------------------------
// Modelo de datos de Cuentas Claras
//
// ⚠️ INTEGRIDAD: los importes de este fichero son DATOS DE EJEMPLO generados de
// forma determinista, etiquetados con `isSample: true`. NO son cifras oficiales.
// Se sustituirán por los datos reales del Ministerio de Hacienda en la fase ETL
// (ver /data y README). La interfaz muestra siempre un aviso visible mientras
// `DATA_IS_SAMPLE` sea true.
// ---------------------------------------------------------------------------

// Solo i nomi delle province: le coordinate (MB) restano fuori dal bundle comune.
import provinceNames from "@/data/province-names.json";
import barcelonaReal from "@/data/real/barcelona.json";
import valenciaReal from "@/data/real/valencia.json";
import vitoriaReal from "@/data/real/vitoria.json";
import sevillaReal from "@/data/real/sevilla.json";
import malagaReal from "@/data/real/malaga.json";
import gobiertoCities from "@/data/real/gobierto-cities.json";
import milanoReal from "@/data/real/milano.json";
import bolognaReal from "@/data/real/bologna.json";
import extraCitiesEs from "@/data/real/extra-cities.json";
import itExtraCities from "@/data/real/it-extra-cities.json";
import esPopulation from "@/data/real/es-population.json";
import ALCALDES_ES from "@/data/real/alcaldes-es.json";

// Il registro del Ministero scrive i nomi senza accenti; qui la grafia giusta,
// verificata sulla fonte ufficiale del comune (alcaldes-es.json si rigenera
// con data/etl-alcaldes.mjs, quindi la correzione sta qui e non nel JSON).
const NOMBRE_CORRECTO: Record<string, string> = {
  redondela: "Digna Rosa Rivas Gómez", // concello de Redondela
  xativa: "Roger Cerdà Boluda", // DOGV
  blanes: "Jordi Hernández Martínez", // actas del Ple de Blanes, 26/03/2026
};
import { CITY_EXTRAS } from "@/data/real/city-extras";

const ES_POP = esPopulation as Record<string, number>;

export const DATA_YEAR = 2024;
export const DATA_IS_SAMPLE = true;
export const DATA_SOURCE_URL =
  // Stesso dataset di Hacienda: l'editore su datos.gob.es ha cambiato codice
  // (e05188501 → e05250001) e il vecchio indirizzo dava 404. Verificato 200 il 14/12/2026.
  "https://datos.gob.es/es/catalogo/e05250001-presupuestos-y-liquidaciones-de-las-entidades-locales-datos-individuales";

export type CategoryDatum = {
  key: string;
  label: string;
  color: string;
  amount: number; // en euros
  children?: CategoryDatum[]; // nivel de detalle (subcategorías)
};

// Retribución del alcalde / indennità del sindaco (dato oficial y verificable).
// Nome ufficiale del sindaco in carica. Serve a rispondere alle ricerche fatte
// col NOME della persona, che sono tantissime e su cui eravamo gia posizionati
// senza prendere un clic (vedi data/etl-alcaldes.mjs).
export type Alcalde = {
  nombre: string;
  desde?: string | null; // data di insediamento, dd/mm/aaaa
  source: { name: string; url: string };
};

export type MayorSalary = {
  amount: number; // € brutos al año
  dedicacion?: string; // ES: Exclusiva / Parcial / Sin dedicación
  basis: string; // cómo se obtiene (ley/portal) — integridad
  source: { name: string; url: string };
};

// Deuda viva del municipio (dato oficial).
export type Debt = {
  amount: number; // € (deuda viva)
  year: number;
  source: { name: string; url: string };
};

export type RegionData = {
  name: string;
  slug: string;
  ingresos: number;
  gastos: number;
  ingresosByCat: CategoryDatum[];
  gastosByCat: CategoryDatum[];
  gastosByEconomic?: CategoryDatum[];
  year: number;
  isSample: boolean;
  source?: { name: string; url: string };
  basis?: string;
  isCity?: boolean;
  provincia?: string; // città non capoluogo (chiave = slug): la sua provincia sulla mappa
  mayorSalary?: MayorSalary;
  alcalde?: Alcalde; // nome del sindaco in carica (solo Spagna, per ora)
  debt?: Debt;
  poblacion?: number; // popolazione (per calcolare valori "per abitante", quando disponibile)
};

// Categorías de GASTO — clasificación por programas (lenguaje ciudadano)
export const GASTO_CATS: { key: string; label: string; color: string; weight: number }[] = [
  { key: "social", label: "Protección y promoción social", color: "#f472b6", weight: 0.18 },
  { key: "basicos", label: "Servicios públicos básicos", color: "#22d3ee", weight: 0.27 },
  { key: "preferente", label: "Sanidad, educación y cultura", color: "#a3e635", weight: 0.21 },
  { key: "economico", label: "Actuaciones económicas", color: "#fbbf24", weight: 0.14 },
  { key: "general", label: "Administración y deuda", color: "#818cf8", weight: 0.2 },
];

// Categorías de INGRESO — clasificación económica (lenguaje ciudadano)
export const INGRESO_CATS: { key: string; label: string; color: string; weight: number }[] = [
  { key: "directos", label: "Impuestos directos (IBI, IAE…)", color: "#34d399", weight: 0.3 },
  { key: "indirectos", label: "Impuestos indirectos", color: "#2dd4bf", weight: 0.06 },
  { key: "tasas", label: "Tasas y otros ingresos", color: "#38bdf8", weight: 0.16 },
  { key: "transfer", label: "Transferencias del Estado", color: "#a78bfa", weight: 0.4 },
  { key: "patrim", label: "Ingresos patrimoniales", color: "#fb923c", weight: 0.08 },
];

// Hash determinista (sin Math.random) para generar muestras estables.
function hash(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) / 4294967295; // 0..1
}

export function slugify(name: string): string {
  return name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

// Subcategorías de ejemplo por área de gasto (para el desglose en la demo).
const GASTO_SUB: Record<string, string[]> = {
  social: ["Servicios sociales", "Fomento del empleo", "Otras prestaciones"],
  basicos: ["Seguridad y movilidad", "Vivienda y urbanismo", "Limpieza y alumbrado", "Medio ambiente"],
  preferente: ["Educación", "Cultura", "Deporte", "Sanidad"],
  economico: ["Comercio y turismo", "Transporte público", "Infraestructuras"],
  general: ["Órganos de gobierno", "Administración", "Deuda e intereses"],
};

type CatSet = {
  gasto: { key: string; label: string; color: string; weight: number }[];
  ingreso: { key: string; label: string; color: string; weight: number }[];
  sub: Record<string, string[]>;
};
const CATS_ES: CatSet = { gasto: GASTO_CATS, ingreso: INGRESO_CATS, sub: GASTO_SUB };

function buildRegion(name: string, C: CatSet = CATS_ES): RegionData {
  const seed = hash(name);
  // "Presupuesto" base de ejemplo: entre ~40M€ y ~6.000M€ según el hash.
  const base = 40_000_000 + Math.pow(seed, 3) * 6_000_000_000;
  const gastos = Math.round(base);
  const superavit = 0.9 + hash(name + "i") * 0.25; // 0.90..1.15
  const ingresos = Math.round(base * superavit);

  const split = (
    total: number,
    cats: { key: string; label: string; color: string; weight: number }[],
    salt: string
  ): CategoryDatum[] => {
    const noisy = cats.map((c) => ({
      ...c,
      w: c.weight * (0.7 + hash(name + salt + c.key) * 0.6),
    }));
    const sum = noisy.reduce((a, c) => a + c.w, 0);
    return noisy.map((c) => ({
      key: c.key,
      label: c.label,
      color: c.color,
      amount: Math.round((c.w / sum) * total),
    }));
  };

  // Añade subcategorías de ejemplo a cada área de gasto (desglose).
  const withSub = (cats: CategoryDatum[]): CategoryDatum[] =>
    cats.map((c) => {
      const labels = C.sub[c.key];
      if (!labels) return c;
      const noisy = labels.map((l, i) => ({ l, w: 0.5 + hash(name + c.key + i) }));
      const wsum = noisy.reduce((a, x) => a + x.w, 0);
      let acc = 0;
      const children = noisy.map((x, i) => {
        const amt = i === noisy.length - 1 ? c.amount - acc : Math.round((x.w / wsum) * c.amount);
        acc += amt;
        return { key: `${c.key}-${i}`, label: x.l, color: c.color, amount: amt };
      });
      return { ...c, children };
    });

  return {
    name,
    slug: slugify(name),
    ingresos,
    gastos,
    ingresosByCat: split(ingresos, C.ingreso, "ing"),
    gastosByCat: withSub(split(gastos, C.gasto, "gas")),
    year: DATA_YEAR,
    isSample: DATA_IS_SAMPLE,
  };
}

// Categorías de ejemplo en italiano (para las provincias italianas de muestra).
const CATS_IT: CatSet = {
  gasto: [
    { key: "social", label: "Diritti sociali e famiglia", color: "#f472b6", weight: 0.18 },
    { key: "basicos", label: "Servizi pubblici di base", color: "#22d3ee", weight: 0.27 },
    { key: "preferente", label: "Istruzione, cultura e sanità", color: "#a3e635", weight: 0.21 },
    { key: "economico", label: "Sviluppo economico e trasporti", color: "#fbbf24", weight: 0.14 },
    { key: "general", label: "Amministrazione e debito", color: "#818cf8", weight: 0.2 },
  ],
  ingreso: [
    { key: "directos", label: "Imposte (IMU, IRPEF…)", color: "#34d399", weight: 0.3 },
    { key: "indirectos", label: "Imposte indirette", color: "#2dd4bf", weight: 0.06 },
    { key: "tasas", label: "Tasse e tariffe", color: "#38bdf8", weight: 0.16 },
    { key: "transfer", label: "Trasferimenti dallo Stato", color: "#a78bfa", weight: 0.4 },
    { key: "patrim", label: "Entrate patrimoniali", color: "#fb923c", weight: 0.08 },
  ],
  sub: {
    social: ["Servizi sociali", "Politiche per il lavoro", "Altre prestazioni"],
    basicos: ["Sicurezza e mobilità", "Urbanistica e abitazioni", "Pulizia e illuminazione", "Ambiente"],
    preferente: ["Istruzione", "Cultura", "Sport", "Sanità"],
    economico: ["Commercio e turismo", "Trasporti", "Infrastrutture"],
    general: ["Organi di governo", "Amministrazione", "Debito e interessi"],
  },
};

type RealCity = {
  name: string;
  provincia: string;
  slug: string;
  ingresos: number;
  gastos: number;
  ingresosByCat: CategoryDatum[];
  gastosByCat: CategoryDatum[];
  gastosByEconomic?: CategoryDatum[];
  year: number;
  basis?: string;
  source?: { name: string; url: string };
  poblacion?: number;
};

// Abitanti ISTAT (POSAS, demo.istat.it) al 1° gennaio dell'anno dei conti, come per gli altri
// comuni italiani. Stanno qui perché milano.json e bologna.json li riscrive l'ETL.
const POP_IT: Record<string, number> = { milano: 1_371_499, bologna: 390_841 };

function buildCountry(provinces: string[], cats: CatSet, reals: RealCity[], extras: RealCity[] = []) {
  const names = [...provinces].sort((a, b) => a.localeCompare(b, "es"));
  const regions: Record<string, RegionData> = Object.fromEntries(names.map((n) => [n, buildRegion(n, cats)]));
  for (const c of reals) {
    regions[c.provincia] = {
      name: c.name,
      slug: c.slug,
      ingresos: c.ingresos,
      gastos: c.gastos,
      ingresosByCat: c.ingresosByCat,
      gastosByCat: c.gastosByCat,
      gastosByEconomic: c.gastosByEconomic,
      year: c.year,
      isSample: false,
      source: c.source,
      basis: c.basis,
      isCity: true,
    };
  }
  // Ciudades grandes NO capital: se enganchan por SLUG (no por provincia), así
  // NO chocan con la capital en el mapa (que sigue siendo provincial) pero SÍ
  // tienen su ficha /es/{slug}, entran en el ranking y en el sitemap.
  for (const c of extras) {
    regions[c.slug] = {
      name: c.name,
      slug: c.slug,
      ingresos: c.ingresos,
      gastos: c.gastos,
      ingresosByCat: c.ingresosByCat,
      gastosByCat: c.gastosByCat,
      gastosByEconomic: c.gastosByEconomic,
      year: c.year,
      isSample: false,
      source: c.source,
      basis: c.basis,
      isCity: true,
      provincia: c.provincia,
      poblacion: c.poblacion,
    };
  }
  // Adjunta datos oficiales extra (deuda viva, retribución del alcalde) por slug del nombre.
  for (const r of Object.values(regions)) {
    const ex = CITY_EXTRAS[slugify(r.name)];
    if (ex) {
      if (ex.debt) r.debt = ex.debt;
      if (ex.mayorSalary) r.mayorSalary = ex.mayorSalary;
    }
    // Población oficial (INE, padrón 2025) para valores "por habitante" en España.
    // No pisa la de Italia (SIOPE), que ya viene puesta en los extras.
    if (!r.poblacion && !r.isSample) r.poblacion = ES_POP[r.slug] ?? POP_IT[r.slug];
    // Nome del sindaco in carica (registro ufficiale del Ministerio).
    const al = (ALCALDES_ES.alcaldes as Record<string, { nombre: string; desde?: string | null }>)[r.slug];
    if (al) r.alcalde = { nombre: NOMBRE_CORRECTO[r.slug] ?? al.nombre, desde: al.desde ?? null, source: ALCALDES_ES.fuente };
  }
  return {
    regions,
    list: Object.values(regions).sort((a, b) => b.gastos - a.gastos),
    // TODAS las ciudades con datos reales: capitales (clave = provincia) y ciudades
    // extra (clave = slug), una sola vez por slug. Antes solo iban las capitales y
    // la portada, /italia/ y los totales contaban 2 comuni en vez de ~200.
    realNames: (() => {
      const seen = new Set<string>();
      const keys: string[] = [];
      for (const [key, c] of [...reals.map((c) => [c.provincia, c] as const), ...extras.map((c) => [c.slug, c] as const)]) {
        if (seen.has(c.slug)) continue;
        seen.add(c.slug);
        keys.push(key);
      }
      return keys;
    })(),
  };
}

export type CountryCode = "es" | "it";
export type Country = {
  code: CountryCode;
  mapKind: "spain" | "italy";
  defaultRegion: string;
  regions: Record<string, RegionData>;
  list: RegionData[];
  realNames: string[];
};

const ES = buildCountry(provinceNames.es, CATS_ES, [
  barcelonaReal as RealCity,
  valenciaReal as RealCity,
  vitoriaReal as RealCity,
  sevillaReal as RealCity,
  malagaReal as RealCity,
  ...(gobiertoCities as RealCity[]),
], extraCitiesEs as RealCity[]);
// Comuni italiani (oltre Milano/Bologna) dai dati di cassa SIOPE (RGS-MEF): 2025 dove c'è, se no 2024.
const IT_SIOPE_SRC = { name: "SIOPE · Ragioneria Generale dello Stato (MEF)", url: "https://bdap-opendata.rgs.mef.gov.it" };
const itExtras = (itExtraCities as unknown as RealCity[]).map((c) => ({
  ...c,
  provincia: c.name,
  source: IT_SIOPE_SRC,
  basis: `Dati di cassa SIOPE ${c.year} (pagamenti e incassi), Ragioneria Generale dello Stato`,
})) as RealCity[];
const IT = buildCountry(provinceNames.it, CATS_IT, [milanoReal as RealCity, bolognaReal as RealCity], itExtras);

export const COUNTRIES: Record<CountryCode, Country> = {
  es: { code: "es", mapKind: "spain", defaultRegion: "Barcelona", ...ES },
  it: { code: "it", mapKind: "italy", defaultRegion: "Milano", ...IT },
};

// Compatibilidad (la portada usa España).
export const REGIONS = ES.regions;
export const REGION_LIST = ES.list;
export const REAL_REGION_NAMES = ES.realNames;
export const TOTALS = {
  ingresos: ES.list.reduce((a, r) => a + r.ingresos, 0),
  gastos: ES.list.reduce((a, r) => a + r.gastos, 0),
  count: ES.list.length,
};
