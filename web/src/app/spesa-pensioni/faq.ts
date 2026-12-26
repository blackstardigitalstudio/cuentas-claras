// Fuente única de las FAQ: la página las pinta y el JSON-LD las repite palabra por palabra.
import { OCSE_PAG_2025 } from "./fonti";

export type Faq = { q: string; a: string; link?: string };

export const FAQ_IT: Faq[] = [
  { q: "Quanto spende l'Italia ogni anno per le pensioni?", a: "372.450 milioni di euro nel 2025, cioè quasi 372 miliardi e mezzo, il 2,3% in più del 2024. È la voce di spesa pubblica più grande che c'è: più del doppio della sanità. Fonte: INPS." },
  { q: "Quanti sono i pensionati in Italia?", a: "16,4 milioni di persone a fine 2025, dato INPS. Prendono in tutto 23,2 milioni di pensioni: in media 1,4 a testa, perché c'è chi ne ha più di una." },
  { q: "Che percentuale del PIL spendiamo per le pensioni?", a: "Intorno al 16% del PIL secondo l'OCSE (Pensions at a Glance 2025): tra i Paesi OCSE è una delle quote più alte, seconda solo alla Grecia. Pesano l'età media alta e il numero di pensionati rispetto a chi lavora.", link: OCSE_PAG_2025 },
  { q: "Chi paga le pensioni?", a: "Chi lavora oggi. I contributi che ti tolgono dalla busta paga non finiscono in un salvadanaio con il tuo nome: pagano le pensioni di chi è già in pensione adesso. La tua la pagherà chi lavorerà quando toccherà a te." },
  { q: "Quanto si prende di pensione in media?", a: "Nel 2025 un pensionato italiano ha preso in media 26.031 € l'anno se uomo e 19.553 € se donna, dato INPS: gli uomini prendono il 33% in più. In Spagna la pensione media di vecchiaia è 1.580,6 € al mese a novembre 2026, dato Seguridad Social." },
];

export const FAQ_ES: Faq[] = [
  { q: "¿Cuánto gasta España en pensiones al año?", a: "182.526 millones de euros en 2025 en pensiones contributivas (jubilación, incapacidad, viudedad, orfandad y favor de familiares), un 5,7% más que en 2024, dato de la Seguridad Social. No incluye las clases pasivas de los funcionarios, que paga el Estado aparte." },
  { q: "¿Cuánto cuestan las pensiones al mes en España?", a: "14.573,9 millones de euros en noviembre de 2026, la paga normal de un mes, dato de la Seguridad Social. En noviembre se suma además la paga extra: otros 14.241 millones." },
  { q: "¿Cuántos pensionistas hay en España?", a: "9,6 millones de personas en noviembre de 2026, dato de la Seguridad Social. Cobran casi 10,6 millones de pensiones, porque hay quien cobra más de una. Solo la nómina de noviembre fueron 14.573,9 millones, más otros 14.241 millones de paga extra." },
  { q: "¿Quién paga las pensiones?", a: "Los que trabajan hoy. Las cotizaciones que te descuentan de la nómina no van a una hucha con tu nombre: pagan las pensiones de los que ya están jubilados. La tuya la pagarán los que trabajen cuando te toque." },
  { q: "¿Cuánto se gasta en pensiones comparado con la sanidad?", a: "Mucho más. En España las pensiones contributivas costaron 182.526 M€ en 2025 frente a los 101.739 M€ de la sanidad pública en 2024 (último dato): 1,8 veces. En Italia la diferencia es aún mayor, 2,5 veces." },
  { q: "¿Cuánto es la pensión media?", a: "1.580,6 € al mes la de jubilación en noviembre de 2026, dato de la Seguridad Social, un 4,6% más que hace un año. Si cuentas todas las pensiones (también viudedad e incapacidad), la media baja a 1.379,1 €." },
];
