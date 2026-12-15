// Rigenera il blocco `var CC_DATA = {...};` dei widget incorporabili
// (public/widget/index.html e public/widget/crea/index.html) dalla stessa fonte
// delle schede città: COUNTRIES di src/lib/data (bilanci, popolazione, sindaco,
// debito da CITY_EXTRAS → Hacienda, «Deuda viva de las EELL»).
//
// Formato di ogni voce: "pais/slug": [nome, anno bilancio, spesa €, spesa per
// abitante €, stipendio sindaco €/anno, debito €, anno del debito]
// (null dove il dato non c'è). Il widget mostra il debito solo se ≥ 100.000 €.
//
// Spagna: entrano solo i comuni con il debito al 31/12/2025 (debt.year === 2025);
// quelli senza il dato 2025 si tolgono dal widget e si stampano qui sotto.
// Italia: invariata (debito solo dove c'è un dato ufficiale nella scheda).
//
// Uso: `npm run widget:dati` (da web/). Tocca solo la riga di CC_DATA.
import fs from "node:fs";
import path from "node:path";
import { COUNTRIES, type CountryCode } from "../src/lib/data";

const ANNO_DEBITO_ES = 2025;
const FILES = ["public/widget/index.html", "public/widget/crea/index.html"].map((f) =>
  path.join(__dirname, "..", f)
);

type Row = [string, number, number, number | null, number | null, number | null, number | null];

const data: Record<string, Row> = {};
const tolti: string[] = [];
for (const p of ["es", "it"] as CountryCode[]) {
  for (const r of Object.values(COUNTRIES[p].regions)) {
    if (r.isSample) continue;
    if (p === "es" && r.debt?.year !== ANNO_DEBITO_ES) {
      tolti.push(`${r.name} (debito ${r.debt?.year ?? "assente"})`);
      continue;
    }
    data[`${p}/${r.slug}`] = [
      r.name,
      r.year,
      Math.round(r.gastos),
      r.poblacion ? Math.round(r.gastos / r.poblacion) : null,
      r.mayorSalary?.amount ?? null,
      r.debt?.amount ?? null,
      r.debt?.year ?? null,
    ];
  }
}

// Controllo di sicurezza: Madrid deve avere il debito ufficiale al 31/12/2025.
const madrid = data["es/madrid"];
if (!madrid || madrid[5] !== 1560729607 || madrid[6] !== ANNO_DEBITO_ES) {
  console.error("widget-dati: Madrid non torna", madrid);
  process.exit(1);
}

const riga = `var CC_DATA = ${JSON.stringify(data)};`;
const RE = /^var CC_DATA = \{.*\};$/m;
for (const f of FILES) {
  const html = fs.readFileSync(f, "utf8");
  if ((html.match(new RegExp(RE.source, "gm")) ?? []).length !== 1) {
    console.error(`widget-dati: in ${f} non trovo una (e una sola) riga CC_DATA`);
    process.exit(1);
  }
  fs.writeFileSync(f, html.replace(RE, () => riga), "utf8");
}

const n = (pref: string) => Object.keys(data).filter((k) => k.startsWith(pref)).length;
console.log(`widget-dati: ${n("es/")} comuni ES (debito ${ANNO_DEBITO_ES}) + ${n("it/")} comuni IT → ${FILES.length} file`);
if (tolti.length) console.log(`Tolti (senza debito ${ANNO_DEBITO_ES}): ${tolti.length}\n - ${tolti.join("\n - ")}`);
else console.log(`Tolti (senza debito ${ANNO_DEBITO_ES}): nessuno`);
