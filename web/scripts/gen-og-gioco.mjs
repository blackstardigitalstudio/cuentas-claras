// Immagini social del «Duello delle monete»: public/og-duelo.png e public/og-duello.png.
// In locale, a mano: `node scripts/gen-og-gioco.mjs`. Nessun nome di città né cifra:
// l'immagine resta vera anche quando i dati cambiano.
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { Resvg } from "@resvg/resvg-js";

const pub = join(dirname(fileURLToPath(import.meta.url)), "..", "public");
const R = 25;
const moneta = (x, y, a) => `<g transform="translate(${x} ${y}) rotate(${a})"><circle r="${R}" fill="#8a5a0b"/><circle r="${R * 0.94}" fill="url(#o)"/><circle r="${R * 0.72}" fill="#f2b02a" stroke="#d08a10"/><text y="${R * 0.37}" text-anchor="middle" font-family="Arial" font-weight="700" font-size="${R * 1.05}" fill="#8a5a0b">€</text></g>`;
// Mucchio a file sfalsate, come si posano davvero.
function pila(cx, file) {
  let s = "";
  file.forEach((n, f) => {
    for (let i = 0; i < n; i++) s += moneta(cx + (i - (n - 1) / 2) * R * 2.02, 604 - R - f * R * 1.76, (i * 47 + f * 83) % 70 - 35);
  });
  return s;
}
function immagine(file, riga1, riga2, sotto) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <defs><linearGradient id="o" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0b3"/><stop offset=".4" stop-color="#fbbf24"/><stop offset="1" stop-color="#c77f0a"/></linearGradient>
  <linearGradient id="b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a0e1c"/><stop offset="1" stop-color="#151d38"/></linearGradient></defs>
  <rect width="1200" height="630" fill="url(#b)"/>
  <text x="64" y="112" font-family="Arial" font-weight="700" font-size="66" fill="#e8edff">${riga1}</text>
  <text x="64" y="186" font-family="Arial" font-weight="700" font-size="66" fill="#fbbf24">${riga2}</text>
  <text x="64" y="240" font-family="Arial" font-size="31" fill="#a9b5dc">${sotto}</text>
  ${pila(330, [9, 8, 5, 2])}${pila(870, [10, 9, 8, 7, 6, 4, 3, 1])}
  <rect x="0" y="604" width="1200" height="26" fill="#0a0e1c"/></svg>`;
  const png = new Resvg(svg, { font: { loadSystemFonts: true, defaultFontFamily: "Arial" } }).render().asPng();
  writeFileSync(join(pub, file), png);
  console.log(file, Math.round(png.length / 1024), "KB");
}
immagine("og-duelo.png", "¿Qué ciudad", "gasta más?", "Cinco duelos al día con dinero público de verdad");
immagine("og-duello.png", "Quale città", "spende di più?", "Cinque duelli al giorno con soldi pubblici veri");
