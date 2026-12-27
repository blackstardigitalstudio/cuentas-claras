// Fuente única de las FAQ: la página las pinta y el JSON-LD las repite palabra por palabra.
import { formatEuro, formatCompact } from "@/lib/format";
import { CLUB_DEBT, CLUB_REVENUE, LALIGA_LCPD, LALIGA_LCPD_SEASON, REVENUE_SEASON } from "@/data/futbol";

export type Faq = { q: string; a: string };

const revenues = [...CLUB_REVENUE].sort((a, b) => b.amount - a.amount);
const mayor = (l: typeof CLUB_DEBT) => [...l].sort((a, b) => b.amount - a.amount)[0];
const topDebt = mayor(CLUB_DEBT.filter((d) => d.kind === "bruta"));
const topNetIt = mayor(CLUB_DEBT.filter((d) => d.kind === "neta" && d.country === "it"));

export function buildFaqs(it: boolean): Faq[] {
  const locale = it ? "it" : "es";
  return it
    ? [
      { q: "Qual è il club di LaLiga che può spendere di più per la rosa?", a: `Il Real Madrid, con un tetto salariale di ${formatEuro(LALIGA_LCPD[0].amount)} nel ${LALIGA_LCPD_SEASON}, davanti a FC Barcelona (${formatEuro(LALIGA_LCPD[1].amount)}) e Atlético de Madrid (${formatEuro(LALIGA_LCPD[2].amount)}). È il tetto fissato dalla LaLiga, non quello che spendono davvero.` },
      { q: "Cos'è il tetto salariale della LaLiga?", a: "È la spesa massima che la LaLiga autorizza a ogni club per la rosa (stipendi, ammortamenti dei cartellini, ecc.), in base a ricavi e debiti. La LaLiga lo pubblica ufficialmente ogni stagione." },
      { q: "Quale club incassa di più in Spagna e Italia?", a: `Il Real Madrid, con circa ${formatCompact(revenues[0].amount, locale)} di ricavi nel ${REVENUE_SEASON} (Deloitte), unico club al mondo sopra il miliardo. In Italia guida l'Inter (${formatCompact(CLUB_REVENUE.find((c) => c.club === "Inter")!.amount, locale)}).` },
      { q: "Quale club ha più debito?", a: `Per debito finanziario lordo, il ${topDebt.club} (${formatCompact(topDebt.amount, locale)}, il più alto tra i club che seguiamo). In Italia la ${topNetIt.club} guida il debito netto (${formatCompact(topNetIt.amount, locale)}). Dati dai bilanci 2024/25.` },
      { q: "Da dove arrivano questi dati?", a: "Solo da fonti ufficiali e verificabili: il tetto salariale dalla LaLiga; i ricavi dalla Deloitte Football Money League; il debito dai bilanci di ogni club. Niente valori di mercato né stipendi stimati." },
      ]
    : [
      { q: "¿Cuál es el club de LaLiga que más puede gastar en su plantilla?", a: `El Real Madrid, con un límite de coste de plantilla de ${formatEuro(LALIGA_LCPD[0].amount)} en ${LALIGA_LCPD_SEASON}, seguido del FC Barcelona (${formatEuro(LALIGA_LCPD[1].amount)}) y el Atlético de Madrid (${formatEuro(LALIGA_LCPD[2].amount)}). Es el tope que fija LaLiga, no lo que efectivamente gastan.` },
      { q: "¿Qué es el límite de coste de plantilla de LaLiga?", a: "Es el gasto máximo que LaLiga autoriza a cada club para su plantilla deportiva (salarios, fichajes amortizados, etc.), según sus ingresos y deudas. Lo publica LaLiga de forma oficial cada temporada." },
      { q: "¿Qué club de fútbol ingresa más en España e Italia?", a: `El Real Madrid, con unos ${formatCompact(revenues[0].amount, locale)} de ingresos en ${REVENUE_SEASON} (Deloitte), único club del mundo por encima de los 1.000 M€. En Italia lidera el Inter (${formatCompact(CLUB_REVENUE.find((c) => c.club === "Inter")!.amount, locale)}).` },
      { q: "¿Qué club tiene más deuda?", a: `Por deuda financiera bruta, el ${topDebt.club} (${formatCompact(topDebt.amount, locale)}, la mayor entre los clubes que seguimos). En Italia, la ${topNetIt.club} lidera la deuda neta (${formatCompact(topNetIt.amount, locale)}). Datos de las cuentas anuales 2024/25.` },
      { q: "¿De dónde salen estos datos?", a: "Solo de fuentes oficiales y verificables: el límite salarial lo publica LaLiga; los ingresos, la Deloitte Football Money League; la deuda, las cuentas de cada club. No usamos valores de mercado ni sueldos estimados." },
      ];
}
