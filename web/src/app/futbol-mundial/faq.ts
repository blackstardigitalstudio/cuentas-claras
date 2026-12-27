// Fuente única de las FAQ: la página las pinta y el JSON-LD las repite palabra por palabra.
import { formatCompact } from "@/lib/format";
import { LEAGUES, LEAGUE_SOURCE, CLUB_REVENUE, REVENUE_SEASON } from "@/data/futbol";

export type Faq = { q: string; a: string };

const leagues = [...LEAGUES].sort((a, b) => b.revenue - a.revenue);
const richestLeague = leagues[0];
const worstNet = [...LEAGUES].sort((a, b) => a.net - b.net)[0];
const clubs = [...CLUB_REVENUE].sort((a, b) => b.amount - a.amount);

export function buildFaqs(it: boolean): Faq[] {
  const locale = it ? "it" : "es";
  return it
    ? [
        { q: "Qual è il campionato di calcio più ricco del mondo?", a: `La ${richestLeague.league}, con ${formatCompact(richestLeague.revenue, locale)} di ricavi totali, davanti alla ${leagues[1].league} (${formatCompact(leagues[1].revenue, locale)}). Fonte: ${LEAGUE_SOURCE.name}.` },
        { q: "Quale club incassa di più al mondo?", a: `Il ${clubs[0].club}, con ${formatCompact(clubs[0].amount, locale)} di ricavi (${REVENUE_SEASON}, Deloitte): l'unico club al mondo sopra il miliardo di euro.` },
        { q: "«Ricavi» è come il «valore» della squadra?", a: "No. I ricavi sono i soldi che entrano in un anno (biglietti, TV, sponsor). Il «valore» è una stima di mercato diversa, che qui non usiamo: mostriamo solo dati ufficiali di bilancio." },
        { q: "Le leghe guadagnano o perdono?", a: `Non sempre guadagnano: molte spendono quasi tutto in stipendi. Tra le quattro di questa pagina, quella che perde di più è la ${worstNet.league} (${formatCompact(Math.abs(worstNet.net), locale)} di perdita).` },
      ]
    : [
        { q: "¿Qué liga de fútbol es la más rica del mundo?", a: `La ${richestLeague.league}, con ${formatCompact(richestLeague.revenue, locale)} de ingresos totales, por delante de la ${leagues[1].league} (${formatCompact(leagues[1].revenue, locale)}). Fuente: ${LEAGUE_SOURCE.name}.` },
        { q: "¿Qué club ingresa más en el mundo?", a: `El ${clubs[0].club}, con ${formatCompact(clubs[0].amount, locale)} de ingresos (${REVENUE_SEASON}, Deloitte): el único club del mundo por encima de los 1.000 M€.` },
        { q: "¿«Ingresos» es lo mismo que el «valor» del club?", a: "No. Los ingresos son el dinero que entra en un año (entradas, TV, patrocinios). El «valor» es una estimación de mercado distinta, que aquí no usamos: solo mostramos datos oficiales de las cuentas." },
        { q: "¿Las ligas ganan o pierden dinero?", a: `No siempre ganan: muchas gastan casi todo en salarios. De las cuatro de esta página, la que más pierde es la ${worstNet.league} (${formatCompact(Math.abs(worstNet.net), locale)} de pérdidas).` },
      ];
}
