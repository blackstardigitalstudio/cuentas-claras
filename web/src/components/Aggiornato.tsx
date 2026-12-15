// Riga «Dati aggiornati al … · Fonte: …» da mettere subito sotto l'H1.
//
// PERCHÉ SERVE: chi legge (e i motori con l'IA) deve vedere a colpo d'occhio
// QUANDO è il dato e DA DOVE viene. Sui temi di soldi e pensioni una data vera
// visibile conta quanto la fonte.
//
// Regole:
// - `date` è la data del DATO (ISO, es. "2026-11-30"), mai la data di oggi:
//   niente new Date() qui dentro, così la pagina statica dice sempre il vero.
// - Nessun hook: funziona sia nelle pagine server sia dentro i componenti
//   "use client", e il testo esce già nell'HTML prerenderizzato.
// - Mesi scritti a mano (non Intl): server e browser producono la stessa
//   stringa, niente differenze di idratazione ("sep" contro "sept").

const MESI = {
  es: ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"],
  it: ["gen", "feb", "mar", "apr", "mag", "giu", "lug", "ago", "set", "ott", "nov", "dic"],
} as const;

function formatta(date: string, locale: "es" | "it") {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(date);
  if (!m) throw new Error(`Aggiornato: data non ISO "${date}" (serve AAAA-MM-GG)`);
  const [, anno, mese, giorno] = m;
  const g = Number(giorno);
  const testo = `${g} ${MESI[locale][Number(mese) - 1]} ${anno}`;
  if (locale === "es") return `a ${testo}`;
  // Italiano: «al 30», «all'8», «all'11», «al 1°».
  if (g === 8 || g === 11) return `all'${testo}`;
  if (g === 1) return `al 1° ${MESI.it[Number(mese) - 1]} ${anno}`;
  return `al ${testo}`;
}

export default function Aggiornato({
  date,
  source,
  sourceUrl,
  locale,
  className = "",
}: {
  date: string;
  source: string;
  sourceUrl?: string;
  locale: "es" | "it";
  className?: string;
}) {
  const es = locale === "es";
  const quando = formatta(date, locale);
  const [prima, ...resto] = quando.split(" ");
  return (
    <p className={`mt-3 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[13px] sm:text-xs leading-snug text-muted ${className}`}>
      <span aria-hidden className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-green" />
      <span>
        {es ? "Datos actualizados" : "Dati aggiornati"} {prima}{" "}
        <time dateTime={date.slice(0, 10)} className="font-medium text-fg/90">
          {resto.join(" ")}
        </time>
      </span>
      {/* Spazi veri attorno al punto: chi legge il testo grezzo (crawler, IA) vede una frase pulita. */}
      {" "}<span aria-hidden>·</span>{" "}
      <span>
        {es ? "Fuente" : "Fonte"}:{" "}
        {sourceUrl ? (
          <a href={sourceUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-fg">
            {source}
          </a>
        ) : (
          source
        )}
      </span>
    </p>
  );
}
