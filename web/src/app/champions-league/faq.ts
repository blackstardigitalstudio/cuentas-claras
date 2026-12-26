// Fuente única de las FAQ: la página las pinta y el JSON-LD las repite palabra por palabra.
// Cifras: circular UEFA 48/2026 (13/07/2026), temporada 2026/27.
export type Faq = { q: string; a: string };

export const FAQ_IT: Faq[] = [
  { q: "Quanto si guadagna per ogni partita vinta in Champions?", a: "2,1 milioni di euro per ogni vittoria nella fase campionato e 700.000 € per ogni pareggio. Le partite sono 8: vincerle tutte vale 16,8 milioni. Negli scontri diretti non si prende a partita, si prende a turno superato. Stagione 2026/27, circolare 48/2026 della UEFA." },
  { q: "Quanto guadagna chi vince la Champions League 2026/27?", a: "Solo per la finale, 25 milioni di euro (18,5 per giocarla + 6,5 per vincerla). Ma sommando la partecipazione (18,62 mln), le vittorie (2,1 mln l'una) e tutti i turni precedenti, un club vincitore può superare i 100 milioni di euro. A questi si aggiunge la parte per diritti TV e ranking europeo, che cambia da club a club. Cifre ufficiali UEFA." },
  { q: "Quanto si prende solo per giocare la Champions?", a: "18,62 milioni di euro per club (36 club nella nuova fase campionato), più 2,1 milioni per ogni vittoria e 700.000 € per ogni pareggio." },
  { q: "Quanto distribuisce la UEFA in totale?", a: "2.467 milioni di euro per la Champions e la Supercoppa europea, su un totale di 3.317 milioni tra tutte le competizioni europee (Champions, Europa League, Conference)." },
  { q: "Quanto danno per ogni turno?", a: "Ottavi 11 mln €, quarti 12,5 mln €, semifinali 15 mln €, finale 18,5 mln € e altri 6,5 mln € per chi vince." },
];

export const FAQ_ES: Faq[] = [
  { q: "¿Cuánto se gana por partido ganado en la Champions?", a: "2,1 millones de euros por cada victoria en la fase liga y 700.000 € por cada empate. Son 8 partidos: ganarlos todos vale 16,8 millones. En las eliminatorias no se cobra por partido, se cobra por pasar de ronda. Temporada 2026/27, circular 48/2026 de la UEFA." },
  { q: "¿Cuánto gana el ganador de la Champions League 2026/27?", a: "Solo por la final, 25 millones de euros (18,5 por jugarla + 6,5 por ganarla). Pero sumando la participación (18,62 mln), las victorias (2,1 mln cada una) y todas las rondas previas, un club campeón puede superar los 100 millones de euros. A eso se añade la parte por derechos de TV y ranking europeo, que cambia de un club a otro. Cifras oficiales UEFA." },
  { q: "¿Cuánto se cobra solo por jugar la Champions?", a: "18,62 millones de euros por club (36 clubes en la nueva fase liga), más 2,1 millones por cada victoria y 700.000 € por cada empate." },
  { q: "¿Cuánto reparte la UEFA en total?", a: "2.467 millones de euros para la Champions y la Supercopa de Europa, de un total de 3.317 millones entre todas las competiciones europeas (Champions, Europa League, Conference)." },
  { q: "¿Cuánto dan por cada ronda?", a: "Octavos 11 mln €, cuartos 12,5 mln €, semifinales 15 mln €, final 18,5 mln € y otros 6,5 mln € por ganarla." },
];
