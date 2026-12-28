// Genera src/data/gioco.json: le poche cifre che servono al «Duello delle monete»
// (/juego-dinero-publico/ e /gioco-soldi-pubblici/). Così il gioco e il suo invito
// in home non si portano dietro tutto lib/data.
// Gira da solo in prebuild/predev. A mano: `npx tsx scripts/gioco-dati.ts`.
//
// ⚠️ INTEGRITÀ: un duello è onesto solo se le due cifre vengono dalla STESSA fonte e
// dallo STESSO anno. Per questo ogni campo si riempie solo se rispetta il filtro:
// - ES gasto: preventivo 2025 (Gobierto/Hacienda). Fuori chi ha un altro anno o fonte.
// - ES deuda: deuda viva al 31/12/2025 (Hacienda), tutti i comuni.
// - ES sueldo: ISPA 2024, solo «Dedicación exclusiva» (chi non è a tempo pieno
//   prende poco per un altro motivo: il confronto ingannerebbe).
// - IT gasto e inversión: cassa SIOPE, solo chi ha il 2025. Fuori Milano e Bologna (altra fonte).
// - IT sueldo: indennità di legge (DM 30/05/2022).
import fs from "node:fs";
import path from "node:path";
import { COUNTRIES, type CountryCode, type RegionData } from "../src/lib/data";
import type { CittaGioco } from "../src/lib/gioco";

// Sotto questa soglia i nomi dicono poco a chi gioca.
const MIN_ABITANTI: Record<CountryCode, number> = { es: 50_000, it: 40_000 };

function riga(p: CountryCode, r: RegionData): CittaGioco | null {
  const pop = r.poblacion;
  if (r.isSample || !pop || pop < MIN_ABITANTI[p]) return null;
  const c: CittaGioco = { s: r.slug, n: r.name, p: pop };
  if (p === "es") {
    if (r.year === 2025 && r.source?.name.startsWith("Gobierto")) c.gasto = Math.round(r.gastos / pop);
    // Meno di 1 € a testa ma non zero: si salta, «0 €» sarebbe falso.
    if (r.debt?.year === 2025 && (r.debt.amount === 0 || r.debt.amount >= pop)) c.deuda = Math.round(r.debt.amount / pop);
    // Alcalde cambiado durante 2024 = cobró solo unos meses. Sotto i 35.000 € a tempo
    // pieno (Rubí, Santiago, Mollet) la cifra ISPA non copre l'anno o non è chiara: fuori.
    const cambio = r.alcalde?.desde?.endsWith("/2024");
    if (r.mayorSalary?.dedicacion === "Dedicación exclusiva" && !cambio && r.mayorSalary.amount >= 35_000) c.sueldo = Math.round(r.mayorSalary.amount);
  } else {
    // Per alcuni comuni l'ultimo anno SIOPE è il 2024 (Napoli, Torino, Firenze…): fuori.
    if (r.year === 2025 && r.source?.name.startsWith("SIOPE")) {
      c.gasto = Math.round(r.gastos / pop);
      const inv = r.gastosByCat.find((x) => x.label === "Investimenti");
      if (inv) c.inversion = Math.round(inv.amount / pop);
    }
    if (r.mayorSalary?.source.name.includes("DM 30/05/2022")) c.sueldo = Math.round(r.mayorSalary.amount);
  }
  return c;
}

const lista = (p: CountryCode) => {
  const visti = new Set<string>();
  return Object.values(COUNTRIES[p].regions)
    .map((r) => riga(p, r))
    .filter((c): c is CittaGioco => !!c && !visti.has(c.s) && !!visti.add(c.s))
    .sort((a, b) => b.p - a.p || a.s.localeCompare(b.s));
};

const out = { es: lista("es"), it: lista("it") };
for (const p of ["es", "it"] as const) {
  if (out[p].length < 60) throw new Error(`gioco-dati: solo ${out[p].length} città per ${p}: i dati hanno cambiato forma?`);
}
const file = path.join(__dirname, "..", "src", "data", "gioco.json");
fs.writeFileSync(file, JSON.stringify(out) + "\n", "utf8");
const n = (p: "es" | "it", k: keyof CittaGioco) => out[p].filter((c) => c[k] != null).length;
console.log(
  `gioco: ES ${out.es.length} (gasto ${n("es", "gasto")}, deuda ${n("es", "deuda")}, sueldo ${n("es", "sueldo")}) · ` +
    `IT ${out.it.length} (gasto ${n("it", "gasto")}, inversion ${n("it", "inversion")}, sueldo ${n("it", "sueldo")}) · ` +
    `${(fs.statSync(file).size / 1024).toFixed(1)} KB`,
);
