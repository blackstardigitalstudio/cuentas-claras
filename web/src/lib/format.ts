const eur = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});

const num = new Intl.NumberFormat("es-ES", { maximumFractionDigits: 0 });
const num1 = new Intl.NumberFormat("es-ES", { maximumFractionDigits: 1 });

/** Importe completo en euros: "1.234.567 €" */
export function formatEuro(n: number): string {
  return eur.format(n);
}

/** Compacto y legible: "5.926 M€", "812 M€", "47 M€".
 *  En italiano "mil M€" no se entiende: allí es "5,9 mld €", "812 mln €", "47 mila €". */
export function formatCompact(n: number, locale?: string, opts?: { precise?: boolean }): string {
  const it = locale === "it";
  if (Math.abs(n) >= 1_000_000_000) return it ? `${num1.format(n / 1_000_000_000)} mld €` : `${num1.format(n / 1_000_000_000)} mil M€`;
  // `precise`: sotto i 10 M tiene un decimale (2.550.000 → «2,6 M€», non «3 M€»),
  // cioè sempre almeno 2 cifre significative. Si arrotonda sugli interi (n/100.000)
  // per evitare l'errore dei decimali binari (2,55 → 2,5). Il default resta
  // com'è: lo usano i title di centinaia di pagine.
  if (opts?.precise && Math.abs(n) >= 1_000_000 && Math.abs(n) < 10_000_000) {
    return `${num1.format(Math.round(n / 100_000) / 10)} ${it ? "mln €" : "M€"}`;
  }
  if (Math.abs(n) >= 1_000_000) return `${num.format(Math.round(n / 1_000_000))} ${it ? "mln €" : "M€"}`;
  if (Math.abs(n) >= 1_000) return `${num.format(Math.round(n / 1_000))} ${it ? "mila €" : "mil €"}`;
  return eur.format(n);
}

/** Porcentaje: "27 %" */
export function formatPct(fraction: number): string {
  return `${num.format(Math.round(fraction * 100))} %`;
}
