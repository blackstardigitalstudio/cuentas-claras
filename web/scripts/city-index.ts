// Genera src/data/city-index.json: l'indice minimo delle città con dati reali
// (nome, slug, paese) che serve a cityLink() per collegare un titolo alla scheda
// della sua città. Così le pagine che usano cityLink (home, scandali, gasto-militar…)
// non si portano dietro tutto lib/data (≈1,8 MB) solo per un elenco di nomi.
// Gira da solo in prebuild/predev. A mano: `npx tsx scripts/city-index.ts`.
import fs from "node:fs";
import path from "node:path";
import { COUNTRIES, type CountryCode } from "../src/lib/data";

type Entry = { name: string; slug: string; pais: CountryCode };

// Stesso filtro di prima in cityLink.ts: solo città reali (non di esempio).
const entries: Entry[] = (["es", "it"] as CountryCode[]).flatMap((p) =>
  Object.values(COUNTRIES[p].regions)
    .filter((r) => !r.isSample)
    .map((r) => ({ name: r.name, slug: r.slug, pais: p }))
);

const out = path.join(__dirname, "..", "src", "data", "city-index.json");
fs.writeFileSync(out, JSON.stringify(entries) + "\n", "utf8");
const kb = (fs.statSync(out).size / 1024).toFixed(1);
console.log(`city-index: ${entries.length} città (${kb} KB) → src/data/city-index.json`);
