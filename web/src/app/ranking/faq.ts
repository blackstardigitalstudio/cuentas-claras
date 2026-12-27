// Fuente única de las FAQ: la página las pinta y el JSON-LD las repite palabra por palabra.
// Los números salen del propio ranking: si cambia la primera ciudad, cambia la respuesta.
import { COUNTRIES, type CountryCode } from "@/lib/data";
import { formatEuro } from "@/lib/format";

export type Faq = { q: string; a: string };

const primera = (p: CountryCode) =>
  Object.values(COUNTRIES[p].regions).filter((r) => !r.isSample).sort((a, b) => b.gastos - a.gastos)[0];

export function rankingFaqs(lang: "es" | "it"): Faq[] {
  const es1 = primera("es");
  const it1 = primera("it");
  const out: Faq[] = [];
  if (lang === "it") {
    if (es1) out.push({ q: "Quale città spagnola spende più soldi pubblici?", a: `${es1.name}, con ${formatEuro(es1.gastos)} di spesa nell'ultimo bilancio pubblicato.` });
    if (it1) out.push({ q: "Quale città italiana spende di più?", a: `${it1.name}, con ${formatEuro(it1.gastos)} di spesa secondo SIOPE (Ragioneria Generale dello Stato).` });
    out.push(
      { q: "Spendere di più vuol dire spendere peggio?", a: "No. Una città grande spende di più perché ha più abitanti e più servizi. Per un confronto vero bisogna guardare la spesa per abitante, che trovi anche su questo sito." },
      { q: "Da dove arrivano queste cifre?", a: "Dai conti ufficiali di ogni comune: in Spagna i dati del Ministero delle Finanze (via Gobierto) o del comune stesso, in Italia SIOPE o il comune stesso. Ogni città ha il link alla fonte nella sua scheda." },
    );
    return out;
  }
  if (es1) out.push({ q: "¿Qué ciudad española gasta más dinero público?", a: `${es1.name}, con ${formatEuro(es1.gastos)} de gasto en su último presupuesto publicado.` });
  if (it1) out.push({ q: "¿Qué ciudad italiana gasta más?", a: `${it1.name}, con ${formatEuro(it1.gastos)} de gasto según SIOPE (Contaduría General del Estado italiano).` });
  out.push(
    { q: "¿Gastar más significa gastar peor?", a: "No. Una ciudad grande gasta más porque tiene más gente y más servicios. Para comparar de verdad hay que mirar el gasto por habitante, que también tienes en esta web." },
    { q: "¿De dónde salen estas cifras?", a: "De las cuentas oficiales de cada ayuntamiento: en España, los datos del Ministerio de Hacienda (vía Gobierto) o del propio ayuntamiento; en Italia, SIOPE o el propio municipio. Cada ciudad enlaza a su fuente en su ficha." },
  );
  return out;
}
