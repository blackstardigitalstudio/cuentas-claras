// Accisa strutturale su benzina e gasolio dal 1° gennaio 2026: allineate a
// 672,90 € per 1.000 litri (L. 199/2025, art. 1, c. 129). Il Governo può
// modificarla temporaneamente per decreto, quindi la pagina spiega soprattutto
// il MECCANISMO — che non cambia mai — e mostra il conto per più prezzi.
export const ACCISA = 0.6729; // €/litro
export const IVA = 0.22;

export const eur = (n: number) => `${n.toFixed(3).replace(".", ",")} €`;
export const eur2 = (n: number) => `${n.toFixed(2).replace(".", ",")} €`;
export const pct = (n: number) => `${(n * 100).toFixed(1).replace(".", ",")}%`;

// Da un prezzo alla pompa ricava le tre componenti.
export function scomponi(prezzo: number) {
  const iva = prezzo * (IVA / (1 + IVA)); // l'IVA è già dentro il prezzo esposto
  const prodotto = prezzo - iva - ACCISA; // ciò che resta: prodotto + margini
  const tasse = iva + ACCISA;
  return { iva, prodotto, tasse, quota: tasse / prezzo };
}
