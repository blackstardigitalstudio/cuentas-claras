import type { MetadataRoute } from "next";
import { COUNTRIES, type CountryCode } from "@/lib/data";
import { CLUBS, CLUB_COMPARE_SLUGS, CLUB_PAGE_SLUGS } from "@/data/futbol";
import { MATCH_PAIRS } from "@/data/partite";
import { CMP_ES, CMP_IT } from "@/data/compare-lists";
import { TAGLIE_IT, TAGLIE_ES } from "@/data/fasce-sindaci";

export const dynamic = "force-static";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.cuentas-clara.com";

// ─── lastmod: la fecha en que la página cambió DE VERDAD ────────────────────
// Antes todas las URLs llevaban la fecha del build (cada 2 h): Google aprende
// que nuestro lastmod miente y deja de hacerle caso. Ahora:
// - portada, escándalos y scandali → fecha del build (cambian con las noticias);
// - el resto → fecha fija del último cambio real de su página o de sus datos.
// NO se usa la fecha de los ficheros (en CI el checkout pone a todos la de hoy)
// ni git a la hora del build.
//
// Cómo se sacaron (14/12/2026): `git log -1 --format=%cs -- <carpeta o fichero>`.
// En las parejas ES↔IT que comparten el mismo *Client.tsx vale la más reciente
// de las dos. "2026-12-14" = página cuyo contenido se ha tocado en la tanda de
// mejoras de diciembre (aún sin commit al escribir esto).
// ⚠️ Cuando cambies una página o sus datos, cambia aquí su fecha.
// Sin fecha segura → sin lastmod (mejor nada que una fecha falsa).
const HOY_LOTE = "2026-12-14";

const DATA = {
  // Fichas de ciudad ES/IT: plantilla [pais]/[ciudad] tocada en la tanda de
  // diciembre (antes: city-extras.ts y rankings-es.json, 2026-11-12).
  ciudades: HOY_LOTE,
  // Comparaciones "A vs B": datos de ciudad (city-extras.ts, rankings-es.json).
  comparaciones: "2026-12-28",
  // Sueldo del alcalde por tamaño (ES): sueldo-alcalde/ y fasce-sindaci.ts.
  tramosEs: "2026-12-26",
  // Stipendio del sindaco per fascia (IT): FasciaClient.tsx toccato a dicembre.
  fasceIt: "2027-01-02",
  // Partidos y clubes (/futbol/<par>/, /calcio/<par>/): ParClient.tsx tocado a diciembre.
  futbolPares: HOY_LOTE,
} as const;

// Páginas temáticas: { ruta: fecha }. Si una ruta no está aquí, va sin lastmod.
const PAGINAS: Record<string, string> = {
  "/italia/": HOY_LOTE,
  "/ranking/": "2026-12-27", // usa rankings-es.json
  "/sueldos-alcaldes/": "2026-12-26",
  "/stipendi-sindaci/": "2026-12-15",
  "/sueldos-politicos/": "2027-01-02",
  "/stipendi-politici/": "2027-01-02",
  // Una página por cargo, las elecciones y los partidos (15/12/2026). Las de
  // partidos entran con el «sí» de Matteo del 15/12/2026 (AGENTS.md §2-bis).
  "/subvenciones-partidos-politicos/": "2026-12-15",
  "/due-per-mille-partiti/": "2026-12-15",
  // Preguntas de 2027 (2/01/2027): autonomías, expresidente, mesa electoral, policía.
  "/cuanto-cobra-un-presidente-autonomico/": "2027-01-02",
  "/cuanto-cobra-un-expresidente/": "2027-01-02",
  "/cuanto-cobra-una-mesa-electoral/": "2027-01-02",
  "/sueldo-policia-guardia-civil/": "2027-01-02",
  "/quanto-guadagna-un-presidente-di-regione/": "2027-01-02",
  "/pensione-parlamentari-vitalizi/": "2027-01-02",
  "/quanto-prende-uno-scrutatore/": "2027-01-02",
  "/quanto-guadagna-un-carabiniere/": "2027-01-02",
  "/quien-no-paga-impuesto-circulacion/": "2027-01-02",
  "/chi-non-paga-il-bollo-auto/": "2027-01-02",
  "/ingreso-minimo-vital/": "2027-01-02",
  "/assegno-di-inclusione/": "2027-01-02",
  "/sueldo-profesor/": "2027-01-02",
  "/stipendio-insegnante/": "2027-01-02",
  "/sueldo-enfermera/": "2027-01-02",
  "/stipendio-infermiere/": "2027-01-02",
  "/cuantos-funcionarios-hay-en-espana/": "2027-01-02",
  "/quanti-dipendenti-pubblici-in-italia/": "2027-01-02",
  "/cuanto-cuesta-un-preso/": "2027-01-02",
  "/quanto-costa-un-detenuto/": "2027-01-02",
  // Pensiones para ti (15/12/2026): subida 2027 y cuánto cobra un jubilado.
  "/subida-pensiones-2027/": "2027-01-02",
  "/aumento-pensioni-2027/": "2027-01-02",
  "/cuanto-cobra-un-jubilado/": "2027-01-02",
  "/quanto-prende-un-pensionato/": "2027-01-02",
  // Cómo trabajamos (método y fuentes).
  // El duelo de las monedas (28/12/2026): juego diario.
  "/juego-dinero-publico/": "2026-12-28",
  "/gioco-soldi-pubblici/": "2026-12-28",
  "/metodologia/": "2026-12-15",
  "/come-lavoriamo/": "2026-12-15",
  "/cuanto-cobra-un-senador/": "2026-12-15",
  "/quanto-guadagna-un-senatore-in-spagna/": "2026-12-15",
  "/cuanto-gana-un-diputado/": "2027-01-02",
  "/quanto-guadagna-un-deputato/": "2027-01-02",
  "/cuanto-cobra-un-ministro/": "2026-12-15",
  "/quanto-guadagna-un-ministro/": "2026-12-15",
  "/cuanto-cobra-un-partido-por-voto/": "2026-12-15",
  "/quanto-costano-le-elezioni/": "2026-12-15",
  "/cuanto-cuesta-el-carnaval/": "2027-01-02",
  "/quanto-costa-il-carnevale/": "2027-01-02",
  "/sueldos-profesiones/": "2027-01-02",
  "/stipendi-professioni/": "2027-01-02",
  "/deuda-municipios/": "2026-12-26",
  "/deuda-nacional/": "2026-12-27",
  "/debito-pubblico/": "2026-12-27",
  "/fondos-europeos/": HOY_LOTE,
  "/fondi-europei-pnrr/": HOY_LOTE,
  "/spesa-comuni/": "2026-12-28", // anno di ogni comune
  "/gasto-por-habitante/": "2026-11-12", // usa rankings-es.json
  "/en-que-se-gasta-el-dinero-publico/": "2026-10-21",
  "/dove-vanno-i-soldi-pubblici/": "2026-10-21",
  "/cuanto-cobra-un-concejal/": "2026-12-26",
  "/quanto-guadagna-un-consigliere-comunale/": "2026-12-27",
  "/records/": "2026-12-27",
  "/record-soldi-pubblici/": "2026-12-27",
  "/comparar/": "2026-10-04",
  "/confronta/": "2026-10-21",
  "/bulos/": "2026-10-21", // bulos.json
  "/bufale-soldi-pubblici/": "2026-10-21",
  "/quien-lo-hace/": "2026-12-15", // enlace a /metodologia/
  "/chi-lo-fa/": "2026-12-15",
  // /widget/crea/: sin historial en git todavía → sin lastmod.
  "/futbol/": "2026-12-27",
  "/calcio/": "2026-12-27",
  "/futbol-mundial/": "2026-12-27",
  "/calcio-mondiale/": "2026-12-27",
  "/deuda-clubes-futbol/": "2026-12-26",
  "/debito-club-calcio/": "2026-12-26",
  "/mundial-2026/": HOY_LOTE,
  "/premi-mondiali-2026/": HOY_LOTE,
  "/champions-league/": "2026-12-26",
  "/premi-champions-league/": "2026-12-26",
  "/eurocopa/": HOY_LOTE,
  "/premi-europei/": "2026-12-27",
  "/jugadores/": "2026-12-27",
  "/soldi-giocatori/": "2026-12-27",
  "/sueldos-motogp/": "2026-12-27",
  "/stipendi-motogp/": "2026-12-27",
  "/tasse-benzina/": "2026-12-27",
  "/spesa-sanita/": "2026-12-27",
  "/gasto-sanidad/": "2026-12-27",
  "/spese-militari/": "2027-01-02",
  "/gasto-militar/": "2027-01-02",
  "/spesa-pensioni/": "2026-12-27",
  "/gasto-pensiones/": "2026-12-27",
  "/tasse-stipendio/": "2027-01-02",
  "/impuestos-sueldo/": "2026-12-27",
};

// Las que cambian con cada refresco de noticias (cron cada 2 h).
const VIVAS = new Set(["/", "/escandalos/", "/scandali-soldi-pubblici/"]);

const d = (s: string) => new Date(`${s}T00:00:00Z`);

/** lastmod de una página temática: build si es viva, fecha fija si la sabemos, nada si no. */
function lm(path: string): { lastModified?: Date } {
  if (VIVAS.has(path)) return { lastModified: new Date() };
  const f = PAGINAS[path];
  return f ? { lastModified: d(f) } : {};
}

type Freq = NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;

export default function sitemap(): MetadataRoute.Sitemap {
  // El sitio usa trailingSlash:true → las URLs servidas terminan en "/".
  // El sitemap debe listar EXACTAMENTE esas (sin "/" haría un redirect 308 que
  // Google tiene que seguir; con "/" lo indexa directo).
  const page = (path: string, changeFrequency: Freq, priority: number, extra: Partial<MetadataRoute.Sitemap[number]> = {}) => ({
    url: `${SITE}${path}`,
    ...lm(path),
    changeFrequency,
    priority,
    ...extra,
  });
  const quienLangs = { alternates: { languages: { "es-ES": `${SITE}/quien-lo-hace/`, "it-IT": `${SITE}/chi-lo-fa/` } } };
  const metodoLangs = { alternates: { languages: { "es-ES": `${SITE}/metodologia/`, "it-IT": `${SITE}/come-lavoriamo/` } } };

  const juegoLangs = { alternates: { languages: { "es-ES": `${SITE}/juego-dinero-publico/`, "it-IT": `${SITE}/gioco-soldi-pubblici/` } } };

  const urls: MetadataRoute.Sitemap = [
    page("/", "daily", 1),
    page("/juego-dinero-publico/", "daily", 0.8, juegoLangs),
    page("/gioco-soldi-pubblici/", "daily", 0.8, juegoLangs),
    page("/italia/", "weekly", 0.9),
    page("/ranking/", "weekly", 0.9),
    page("/sueldos-alcaldes/", "weekly", 0.9),
    page("/sueldos-politicos/", "weekly", 0.85),
    page("/cuanto-cobra-un-senador/", "weekly", 0.9),
    page("/cuanto-gana-un-diputado/", "weekly", 0.85),
    page("/cuanto-cobra-un-ministro/", "weekly", 0.85),
    page("/cuanto-cobra-un-partido-por-voto/", "weekly", 0.85),
    page("/cuanto-cobra-un-presidente-autonomico/", "weekly", 0.9),
    page("/cuanto-cobra-un-expresidente/", "weekly", 0.9),
    page("/cuanto-cobra-una-mesa-electoral/", "weekly", 0.9),
    page("/sueldo-policia-guardia-civil/", "weekly", 0.9),
    page("/quien-no-paga-impuesto-circulacion/", "weekly", 0.9),
    page("/ingreso-minimo-vital/", "weekly", 0.9),
    page("/sueldo-profesor/", "weekly", 0.9),
    page("/sueldo-enfermera/", "weekly", 0.9),
    page("/cuantos-funcionarios-hay-en-espana/", "weekly", 0.9),
    page("/cuanto-cuesta-un-preso/", "weekly", 0.9),
    page("/cuanto-cuesta-el-carnaval/", "weekly", 0.9),
    page("/subvenciones-partidos-politicos/", "weekly", 0.8),
    page("/sueldos-profesiones/", "weekly", 0.85),
    page("/deuda-municipios/", "weekly", 0.9),
    page("/deuda-nacional/", "weekly", 0.85),
    page("/fondos-europeos/", "weekly", 0.85),
    page("/spesa-comuni/", "weekly", 0.9),
    page("/gasto-por-habitante/", "weekly", 0.9),
    page("/en-que-se-gasta-el-dinero-publico/", "monthly", 0.8),
    page("/dove-vanno-i-soldi-pubblici/", "monthly", 0.8),
    page("/cuanto-cobra-un-concejal/", "monthly", 0.7),
    page("/quanto-guadagna-un-consigliere-comunale/", "monthly", 0.7),
    page("/records/", "weekly", 0.8),
    page("/comparar/", "weekly", 0.8),
    page("/confronta/", "weekly", 0.8),
    page("/bulos/", "weekly", 0.8),
    page("/quien-lo-hace/", "yearly", 0.5, quienLangs),
    page("/chi-lo-fa/", "yearly", 0.5, quienLangs),
    page("/metodologia/", "monthly", 0.5, metodoLangs),
    page("/come-lavoriamo/", "monthly", 0.5, metodoLangs),
    page("/widget/crea/", "monthly", 0.6),
    page("/futbol/", "weekly", 0.8),
    page("/futbol-mundial/", "weekly", 0.8),
    page("/deuda-clubes-futbol/", "weekly", 0.85),
    page("/debito-club-calcio/", "weekly", 0.85),
    page("/mundial-2026/", "weekly", 0.8),
    page("/champions-league/", "weekly", 0.8),
    page("/eurocopa/", "weekly", 0.8),
    page("/jugadores/", "weekly", 0.8),
    page("/escandalos/", "hourly", 0.8),
    page("/sueldos-motogp/", "weekly", 0.8),
    // Una página por cada tamaño de municipio: es como busca la gente de verdad
    // ("cuánto cobra un alcalde de un pueblo de 500 habitantes").
    ...TAGLIE_ES.map((t) => ({
      url: `${SITE}/sueldo-alcalde/${t}-habitantes/`,
      lastModified: d(DATA.tramosEs),
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    // Versioni ITALIANE delle pagine tematiche (URL e metadati in italiano, così
    // Google le mostra a chi cerca in italiano). Contenuto equivalente allo
    // spagnolo, collegate tra loro con hreflang.
    page("/stipendi-politici/", "weekly", 0.85),
    page("/quanto-guadagna-un-deputato/", "weekly", 0.85),
    page("/quanto-guadagna-un-senatore-in-spagna/", "weekly", 0.85),
    page("/quanto-guadagna-un-ministro/", "weekly", 0.85),
    page("/quanto-costano-le-elezioni/", "weekly", 0.85),
    page("/quanto-guadagna-un-presidente-di-regione/", "weekly", 0.9),
    page("/pensione-parlamentari-vitalizi/", "weekly", 0.9),
    page("/quanto-prende-uno-scrutatore/", "weekly", 0.9),
    page("/quanto-guadagna-un-carabiniere/", "weekly", 0.9),
    page("/chi-non-paga-il-bollo-auto/", "weekly", 0.9),
    page("/assegno-di-inclusione/", "weekly", 0.9),
    page("/stipendio-insegnante/", "weekly", 0.9),
    page("/stipendio-infermiere/", "weekly", 0.9),
    page("/quanti-dipendenti-pubblici-in-italia/", "weekly", 0.9),
    page("/quanto-costa-un-detenuto/", "weekly", 0.9),
    page("/quanto-costa-il-carnevale/", "weekly", 0.9),
    page("/due-per-mille-partiti/", "weekly", 0.8),
    page("/stipendi-sindaci/", "weekly", 0.9),
    page("/stipendi-motogp/", "weekly", 0.8),
    // Una pagina per ogni dimensione di comune: e' cosi' che la gente cerca
    // davvero ("stipendio sindaco 10.000 abitanti"), non in modo generico.
    ...TAGLIE_IT.map((t) => ({
      url: `${SITE}/stipendio-sindaco/${t}-abitanti/`,
      lastModified: d(DATA.fasceIt),
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    page("/calcio-mondiale/", "weekly", 0.8),
    page("/bufale-soldi-pubblici/", "weekly", 0.8),
    page("/scandali-soldi-pubblici/", "hourly", 0.8),
    page("/tasse-benzina/", "weekly", 0.9),
    page("/spesa-sanita/", "weekly", 0.9),
    page("/gasto-sanidad/", "weekly", 0.9),
    page("/spese-militari/", "weekly", 0.9),
    page("/gasto-militar/", "weekly", 0.9),
    page("/spesa-pensioni/", "weekly", 0.9),
    page("/gasto-pensiones/", "weekly", 0.9),
    // Las cifras de 2027 se completan a finales de diciembre (BOE, circular INPS).
    page("/subida-pensiones-2027/", "weekly", 0.95),
    page("/aumento-pensioni-2027/", "weekly", 0.95),
    page("/cuanto-cobra-un-jubilado/", "weekly", 0.9),
    page("/quanto-prende-un-pensionato/", "weekly", 0.9),
    page("/tasse-stipendio/", "weekly", 0.9),
    page("/impuestos-sueldo/", "weekly", 0.9),
    page("/stipendi-professioni/", "weekly", 0.85),
    page("/debito-pubblico/", "weekly", 0.85),
    page("/fondi-europei-pnrr/", "weekly", 0.85),
    page("/soldi-giocatori/", "weekly", 0.8),
    page("/premi-champions-league/", "weekly", 0.8),
    page("/premi-europei/", "weekly", 0.8),
    page("/premi-mondiali-2026/", "weekly", 0.8),
    page("/calcio/", "weekly", 0.85),
    page("/record-soldi-pubblici/", "weekly", 0.8),
  ];

  // Páginas de comparación "X vs Y" (mismas listas que las rutas /comparar y /confronta).
  const cmpDate = d(DATA.comparaciones);
  const addPairs = (list: string[], base: string) => {
    for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) {
      urls.push({ url: `${SITE}/${base}/${list[i]}-vs-${list[j]}/`, lastModified: cmpDate, changeFrequency: "monthly", priority: 0.5 });
    }
  };
  addPairs(CMP_ES, "comparar");
  addPairs(CMP_IT, "confronta");

  // Comparaciones de clubes de fútbol (X vs Y).
  const futDate = d(DATA.futbolPares);
  const clubs = CLUB_COMPARE_SLUGS.filter((s) => CLUBS[s]);
  // Las parejas con partido en el calendario tienen versión ES (/futbol/) e IT (/calcio/).
  const matchLangs = (par: string) => ({ languages: { "es-ES": `${SITE}/futbol/${par}/`, "it-IT": `${SITE}/calcio/${par}/` } });
  const futbolPairs = new Set<string>();
  for (let i = 0; i < clubs.length; i++) for (let j = i + 1; j < clubs.length; j++) {
    const par = `${clubs[i]}-vs-${clubs[j]}`;
    futbolPairs.add(par);
    urls.push({ url: `${SITE}/futbol/${par}/`, lastModified: par.includes("real-madrid") ? d("2026-12-26") : futDate, changeFrequency: "monthly", priority: 0.5, ...(MATCH_PAIRS.includes(par) ? { alternates: matchLangs(par) } : {}) });
  }
  // Partidos próximos (LaLiga + Serie A): página ES + página IT.
  for (const par of MATCH_PAIRS) {
    if (!futbolPairs.has(par)) urls.push({ url: `${SITE}/futbol/${par}/`, lastModified: par.includes("real-madrid") ? d("2026-12-26") : futDate, changeFrequency: "weekly", priority: 0.6, alternates: matchLangs(par) });
    urls.push({ url: `${SITE}/calcio/${par}/`, lastModified: par.includes("real-madrid") ? d("2026-12-26") : futDate, changeFrequency: "weekly", priority: 0.6, alternates: matchLangs(par) });
  }
  // Fichas de un solo club.
  for (const s of CLUB_PAGE_SLUGS) urls.push({ url: `${SITE}/futbol/${s}/`, lastModified: s === "real-madrid" ? d("2026-12-26") : futDate, changeFrequency: "monthly", priority: 0.6 });

  const cityDate = d(DATA.ciudades);
  const seen = new Set<string>();
  for (const p of ["es", "it"] as CountryCode[]) {
    for (const r of Object.values(COUNTRIES[p].regions)) {
      // Las fichas de ejemplo van con noindex → no las incluimos en el sitemap.
      // Ojo: hay que saltarlas ANTES de marcar el slug como visto. La provincia
      // «Roma» de ejemplo y la ciudad real «roma» comparten slug: si la de
      // ejemplo llegaba primero, Roma, Napoli, Torino… se quedaban fuera.
      if (r.isSample) continue;
      const key = `${p}/${r.slug}`;
      if (seen.has(key)) continue;
      seen.add(key);
      urls.push({
        url: `${SITE}/${p}/${r.slug}/`,
        lastModified: cityDate,
        changeFrequency: "monthly",
        priority: 0.7,
      });
    }
  }
  return urls;
}
