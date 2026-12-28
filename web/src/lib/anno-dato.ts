// Di che anno (e di che tipo) sono i conti di una città, in due parole da mettere
// accanto alla cifra. Le città NON hanno tutte lo stesso anno: si legge sempre dalla
// scheda, mai da un anno unico scritto nella pagina.
import type { RegionData } from "./data";

/** Un comune italiano di cui abbiamo la previsione, non i soldi già spesi (oggi: Bologna). */
export const esPrevisione = (r: RegionData) => !!r.basis?.startsWith("Bilancio di previsione");
/** Una città spagnola con i soldi spesi davvero, non il preventivo (oggi: Barcelona, Vitoria). */
const esEjecucion = (r: RegionData) => !!r.basis?.startsWith("Ejecución");

export function annoDato(r: RegionData, locale: "es" | "it"): string {
  if (locale === "it") return `${esPrevisione(r) ? "previsione" : "dato"} ${r.year}`;
  return `${esEjecucion(r) ? "gasto real" : "presupuesto"} ${r.year}`;
}

/** Milano e Bologna: la loro fonte conta anche i «servizi per conto terzi», SIOPE no.
 *  Quota della spesa (0-1); 0 per tutti gli altri. */
export const quotaTerzi = (r: RegionData) => (r.gastosByCat.find((c) => c.label.startsWith("Servizi per conto terzi"))?.amount ?? 0) / r.gastos;
/** Quanto pesano quei soldi, detto a voce. Vuota se la città non ne ha. */
export function fraseTerzi(rs: RegionData[]): string {
  const con = rs.filter((r) => quotaTerzi(r) > 0);
  if (!con.length) return "";
  const quote = con.map((r) => {
    const p = Math.round(quotaTerzi(r) * 100);
    return `${p === 8 || p === 11 || (p >= 80 && p < 90) ? "l'" : "il "}${p}% della spesa a ${r.name}`;
  });
  return `La fonte di ${con.map((r) => r.name).join(" e di ")} conta anche i soldi che il comune incassa e gira ad altri: circa ${quote.join(" e ")}.`;
}
