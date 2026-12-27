// Fonte unica delle FAQ: la pagina le mostra e il JSON-LD le ripete parola per parola.
import { ACCISA, IVA, eur2, pct, scomponi } from "./calcolo";

export type Faq = { q: string; a: string };

const esempio = scomponi(1.8);

export const FAQ_IT: Faq[] = [
  { q: "Quanto guadagna lo Stato su un litro di benzina?", a: `Su un litro pagato 1,80 € lo Stato incassa circa ${eur2(esempio.tasse)}: 0,6729 € di accisa più ${eur2(esempio.iva)} di IVA. È circa il ${pct(esempio.quota)} del prezzo. Più sale il prezzo, più sale l'IVA (che è in percentuale), mentre l'accisa resta fissa.` },
  { q: "Quali sono le tasse che si pagano sulla benzina?", a: "Due: l'accisa, una tassa fissa per ogni litro (0,6729 € dal 2026), e l'IVA al 22%. L'IVA si applica sul prezzo comprensivo di accisa: è di fatto una tassa calcolata anche sopra un'altra tassa." },
  { q: "Quanto costerebbe un litro di benzina senza le accise?", a: `Un litro pagato 1,80 € costerebbe circa ${eur2(1.8 - ACCISA * (1 + IVA))}: togliendo l'accisa si risparmia sia l'accisa stessa sia l'IVA calcolata su di essa.` },
  { q: "Perché l'IVA si paga anche sull'accisa?", a: "Perché l'IVA si calcola sul prezzo finale, e in quel prezzo l'accisa è già dentro. Non è un errore, è proprio il meccanismo. Il lato buono: quando tagliano l'accisa, alla pompa risparmi un po' più di quanto hanno tagliato, perché scende anche l'IVA che ci stava sopra." },
  { q: "Le accise cambiano?", a: "Sì, e anche spesso. Dal 1° gennaio 2026 benzina e gasolio hanno la stessa accisa, 0,6729 € al litro. Ma il Governo può cambiarla con un decreto, a volte per pochi giorni. Qui trovi la cifra di legge: guarda sempre la data." },
  { q: "Dove finiscono i soldi delle accise?", a: "Nel calderone del bilancio dello Stato, come tutte le altre tasse. Non c'è un salvadanaio a parte: servono a pagare sanità, scuola, pensioni e gli interessi sul debito." },
];
