// ETL — nomi ufficiali dei sindaci italiani in carica.
//
// PERCHÉ ESISTE: la Search Console mostra ricerche a zero clic sul nome e sullo
// stipendio dei sindaci italiani («stipendio sindaco roma/genova»). Le schede
// città dicevano «il sindaco» senza mai dire chi è. In Spagna lo facciamo già
// (etl-alcaldes.mjs); questo è lo stesso lavoro per l'Italia.
//
// FONTE UFFICIALE: Ministero dell'Interno, Anagrafe degli amministratori locali
// e regionali (art. 76 TUEL), open data «Amministratori locali in carica».
//   pagina: https://dait.interno.gov.it/elezioni/open-data/amministratori-locali-in-carica
//   file:   ammcom.csv (amministratori comunali, tutta Italia)
// Il file non ha la provincia per esteso, solo la sigla (RM, GE…). Le nostre
// città hanno il nome della provincia: la sigla la prendiamo dall'elenco
// ufficiale dei comuni ISTAT (colonna «Sigla automobilistica»).
//
// SCELTA DELIBERATA: salviamo SOLO nome, cognome e sesso (serve per scrivere
// «il sindaco» o «la sindaca»). Niente data di nascita, professione, titolo di
// studio, lista o partito: sono dati personali che non servono a rispondere alle
// ricerche, e il partito porterebbe il sito sul terreno politico.
//
// Match: nome del comune normalizzato (minuscole, senza accenti, apostrofi e
// trattini) + sigla della provincia. Niente codice ISTAT: il codice del file del
// Viminale è un codice suo, non quello ISTAT.
//
// Uso:  cd web && npm run etl:sindaci-it   (= node ../data/etl-sindaci-it.mjs)
// Esce con errore se aggancia meno del 90% delle città italiane reali.

import fs from "node:fs";
import os from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const WEB = join(__dirname, "..", "web");
const REAL = join(WEB, "src", "data", "real");
const SALIDA = join(WEB, "src", "data", "sindaci-it.json");

const PAGINA = "https://dait.interno.gov.it/elezioni/open-data/amministratori-locali-in-carica";
const CSV_FALLBACK = "https://dait.interno.gov.it/documenti/ammcom.csv";
const ISTAT = "https://www.istat.it/storage/codici-unita-amministrative/Elenco-comuni-italiani.csv";
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36";

// «Forlì», «FORLI'», «Reggio nell'Emilia», «Corigliano-Rossano» / «Corigliano
// Rossano» → chiave confrontabile: solo lettere e cifre, senza accenti, apostrofi,
// trattini né spazi (le fonti li scrivono ognuna a modo suo).
const norm = (s) =>
  String(s || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "");

// Nomi bilingui («Bolzano/Bozen», «Aosta/Aoste»): valgono tutte e due le metà.
const varianti = (s) => {
  const out = new Set([norm(s)]);
  if (String(s).includes("/")) for (const p of String(s).split("/")) out.add(norm(p));
  return [...out].filter(Boolean);
};

// Il file scrive tutto in MAIUSCOLO: «SILVIA» → «Silvia», «DE LUCA» → «De Luca»,
// «D'ALESSANDRO» → «D'Alessandro». Nei cognomi italiani le particelle vanno maiuscole.
const maiuscole = (s) =>
  String(s || "")
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .map((p) => p.replace(/(^|[-'’])(\p{L})/gu, (_, sep, c) => sep + c.toUpperCase()))
    .join(" ");

// Il server a volte manda UTF-8, a volte Latin-1: proviamo UTF-8 in modo rigido
// e ripieghiamo su windows-1252 se non è valido.
function decodifica(buf) {
  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(buf);
  } catch {
    return new TextDecoder("windows-1252").decode(buf);
  }
}

// CSV con virgolette (anche con a capo dentro i campi, come l'intestazione ISTAT).
function parseCsv(text, sep) {
  const rows = [];
  let row = [];
  let field = "";
  let q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"') {
        if (text[i + 1] === '"') { field += '"'; i++; } else q = false;
      } else field += c;
    } else if (c === '"') q = true;
    else if (c === sep) { row.push(field); field = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field); rows.push(row); row = []; field = "";
    } else field += c;
  }
  if (field || row.length) { row.push(field); rows.push(row); }
  return rows;
}

async function scarica(url, dest) {
  const res = await fetch(url, { headers: { "User-Agent": UA } });
  if (!res.ok) throw new Error(`download fallito ${url}: HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(dest, buf);
  return buf;
}

async function urlCsv() {
  // L'indirizzo esatto del file lo prendiamo dalla pagina ufficiale: se il
  // ministero lo sposta, lo seguiamo. Se la pagina non risponde, quello noto.
  try {
    const res = await fetch(PAGINA, { headers: { "User-Agent": UA } });
    if (res.ok) {
      const html = await res.text();
      const m = html.match(/href="([^"]*ammcom\.csv)"/i);
      if (m) return new URL(m[1], PAGINA).href;
    }
  } catch { /* si usa il fallback */ }
  return CSV_FALLBACK;
}

async function main() {
  const tmp = fs.mkdtempSync(join(os.tmpdir(), "sindaci-it-"));
  try {
    const csvUrl = await urlCsv();
    console.log(`[sindaci-it] scarico ${csvUrl}…`);
    const bufAmm = await scarica(csvUrl, join(tmp, "ammcom.csv"));
    console.log(`[sindaci-it] ricevuti ${Math.round(bufAmm.length / 1024)} KB`);
    console.log(`[sindaci-it] scarico l'elenco comuni ISTAT (per le sigle di provincia)…`);
    const bufIstat = await scarica(ISTAT, join(tmp, "istat.csv"));

    // --- Viminale: due righe di intestazione libera, poi l'header vero.
    const amm = parseCsv(decodifica(bufAmm), ";");
    const agg = amm.slice(0, 5).flat().join(" ").match(/aggiornato al\s+(\d{2}\/\d{2}\/\d{4})/i);
    const aggiornato = agg ? agg[1] : null;
    const hIdx = amm.findIndex((r) => r.includes("denominazione_comune") && r.includes("descrizione_carica"));
    if (hIdx < 0) throw new Error("intestazione di ammcom.csv non trovata: il formato è cambiato");
    const H = amm[hIdx];
    const col = (n) => {
      const i = H.indexOf(n);
      if (i < 0) throw new Error(`colonna «${n}» assente in ammcom.csv`);
      return i;
    };
    const C = {
      comune: col("denominazione_comune"),
      sigla: col("sigla_provincia"),
      cognome: col("cognome"),
      nome: col("nome"),
      sesso: col("sesso"),
      carica: col("descrizione_carica"),
    };
    const sindaci = new Map(); // "nome|SIGLA" -> record
    for (const r of amm.slice(hIdx + 1)) {
      if (!r || r.length < H.length - 1) continue;
      if (String(r[C.carica]).trim() !== "Sindaco") continue;
      const sigla = String(r[C.sigla]).trim().toUpperCase();
      const rec = {
        nome: maiuscole(r[C.nome]),
        cognome: maiuscole(r[C.cognome]),
        sesso: String(r[C.sesso]).trim().toUpperCase() === "F" ? "F" : "M",
      };
      for (const v of varianti(r[C.comune])) sindaci.set(`${v}|${sigla}`, rec);
    }
    console.log(`[sindaci-it] sindaci nel file: ${sindaci.size} (chiavi)${aggiornato ? `, aggiornato al ${aggiornato}` : ""}`);

    // --- ISTAT: nome comune + nome provincia/città metropolitana -> sigla.
    const ist = parseCsv(decodifica(bufIstat), ";");
    const IH = ist[0].map((x) => x.replace(/\s+/g, " ").trim());
    const iNome = IH.findIndex((x) => /^Denominazione in italiano$/i.test(x));
    const iProv = IH.findIndex((x) => /^Denominazione dell'Unità territoriale sovracomunale/i.test(x));
    const iSigla = IH.findIndex((x) => /^Sigla automobilistica$/i.test(x));
    if (iNome < 0 || iSigla < 0) throw new Error("colonne ISTAT non trovate: il formato è cambiato");
    const siglePerComune = new Map(); // nome comune -> [{prov, sigla}]
    for (const r of ist.slice(1)) {
      if (!r[iNome]) continue;
      for (const v of varianti(r[iNome])) {
        if (!siglePerComune.has(v)) siglePerComune.set(v, []);
        siglePerComune.get(v).push({ prov: norm(r[iProv]), sigla: String(r[iSigla]).trim().toUpperCase() });
      }
    }

    // --- Le nostre città italiane reali (non di esempio).
    const leggi = (f) => JSON.parse(fs.readFileSync(join(REAL, f), "utf8"));
    const citta = [leggi("milano.json"), leggi("bologna.json"), ...leggi("it-extra-cities.json")];
    const viste = new Set();
    const out = {};
    const mancanti = [];
    for (const c of citta) {
      if (!c?.slug || viste.has(c.slug)) continue;
      viste.add(c.slug);
      const nomi = varianti(c.name);
      const prov = c.provincia ? varianti(c.provincia) : [];
      let trovato = null;
      for (const n of nomi) {
        const cand = siglePerComune.get(n) || [];
        // Se lo stesso nome esiste in più province, decide la provincia.
        const scelti = cand.length > 1 && prov.length
          ? cand.filter((x) => prov.some((p) => x.prov === p || x.prov.includes(p) || p.includes(x.prov)))
          : cand;
        for (const s of scelti) {
          const rec = sindaci.get(`${n}|${s.sigla}`);
          if (rec) { trovato = rec; break; }
        }
        if (trovato) break;
      }
      if (trovato) out[c.slug] = trovato;
      else mancanti.push(c.slug);
    }

    const totale = viste.size;
    const presi = Object.keys(out).length;
    const ordinati = Object.fromEntries(Object.keys(out).sort().map((k) => [k, out[k]]));
    fs.writeFileSync(
      SALIDA,
      JSON.stringify({ aggiornato, fonte: PAGINA, sindaci: ordinati }, null, 1) + "\n",
      "utf8",
    );
    console.log(`[sindaci-it] ${presi}/${totale} città agganciate -> ${SALIDA}`);
    // Un comune senza sindaco può essere commissariato: è normale, ma lo diciamo.
    if (mancanti.length) console.log(`[sindaci-it] senza sindaco (${mancanti.length}): ${mancanti.join(", ")}`);
    for (const s of ["roma", "genova"]) if (out[s]) console.log(`[sindaci-it] controllo ${s}: ${out[s].nome} ${out[s].cognome} (${out[s].sesso})`);

    if (presi < totale * 0.9) {
      console.error("[sindaci-it] ERRORE: agganciato meno del 90% delle città. Controlla il formato del file del Viminale.");
      process.exitCode = 1;
    }
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}

main().catch((e) => { console.error("[sindaci-it]", e.message); process.exit(1); });
