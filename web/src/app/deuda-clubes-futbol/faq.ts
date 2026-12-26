// Fuente única de las FAQ: la página las pinta y el JSON-LD las repite palabra por palabra.
import { formatEuro } from "@/lib/format";
import { CLUB_DEBT } from "@/data/futbol";

const RM = CLUB_DEBT.find((c) => c.club === "Real Madrid")!;
const BARSA = CLUB_DEBT.find((c) => c.club === "FC Barcelona")!;

export type Faq = { q: string; a: string };

export const buildFaqs = (it: boolean): Faq[] => it
  ? [
    { q: "Quanti debiti ha il Real Madrid?", a: `${formatEuro(RM.amount)} di debito finanziario netto al ${RM.year}, secondo i conti pubblicati dal club stesso. Ma quella cifra non conta lo stadio: per il Bernabéu restano da pagare altri ${formatEuro(RM.aparte!.amount)}, che il club scrive a parte.` },
    { q: "Quanti debiti ha il Barcellona?", a: `${formatEuro(BARSA.amount)} di debito lordo (${BARSA.year}), dalle sue cuentas anuales. È una misura diversa da quella del Madrid: il lordo non toglie i soldi in cassa.` },
    { q: "Qual è la differenza fra debito lordo e debito netto?", a: "Il lordo è tutto quello che il club deve. Il netto è quello che deve meno i soldi che ha in banca. Un club può avere un lordo enorme e un netto piccolo, se ha molta liquidità: per questo confrontare due club usando misure diverse non ha senso." },
    { q: "Quale club di Serie A ha più debiti?", a: `Tra quelli che pubblicano il dato, la Juventus con ${formatEuro(302800000)} di indebitamento finanziario netto (2024/25), davanti a Inter (${formatEuro(248400000)}) e Roma (${formatEuro(153400000)}).` },
    { q: "C'è un club senza debiti?", a: `Il Napoli: non ha debito netto ma una posizione finanziaria netta positiva di ${formatEuro(137000000)}. In pratica ha più soldi in cassa di quanti ne debba.` },
    ]
  : [
    { q: "¿Cuánta deuda tiene el Real Madrid?", a: `${formatEuro(RM.amount)} de deuda financiera neta a ${RM.year}, según las cuentas publicadas por el propio club. Pero esa cifra no cuenta el estadio: por el Bernabéu le quedan por pagar otros ${formatEuro(RM.aparte!.amount)}, que el club apunta aparte.` },
    { q: "¿Cuánta deuda tiene el Barça?", a: `${formatEuro(BARSA.amount)} de deuda bruta (${BARSA.year}), según sus cuentas anuales. Es una medida distinta a la del Madrid: la bruta no descuenta el dinero en caja.` },
    { q: "¿Qué diferencia hay entre deuda bruta y deuda neta?", a: "La bruta es todo lo que el club debe. La neta es lo que debe menos el dinero que tiene en el banco. Un club puede tener una bruta enorme y una neta pequeña si tiene mucha caja: por eso comparar dos clubes con medidas distintas no dice nada." },
    { q: "¿Qué club italiano debe más?", a: `De los que publican el dato, la Juventus con ${formatEuro(302800000)} de deuda financiera neta (2024/25), por delante del Inter (${formatEuro(248400000)}) y la Roma (${formatEuro(153400000)}).` },
    { q: "¿Hay algún club sin deuda?", a: `El Nápoles: no tiene deuda neta sino una posición financiera neta positiva de ${formatEuro(137000000)}. Es decir, tiene más dinero en caja del que debe.` },
    ];
