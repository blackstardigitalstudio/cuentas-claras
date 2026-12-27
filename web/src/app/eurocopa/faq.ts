// Fuente única de las FAQ: la página las pinta y el JSON-LD las repite palabra por palabra.
// Cifras: reparto oficial UEFA de la Euro 2024.
export type Faq = { q: string; a: string };

export const FAQ_IT: Faq[] = [
  { q: "Quanto guadagna chi vince gli Europei?", a: "Fino a 28,25 milioni di euro: 9,25 per partecipare, più le vittorie (1 mln l'una), gli ottavi (1,5), i quarti (2,5), la semifinale (4) e 8 milioni per aver vinto la finale. È quanto ha preso la Spagna a Euro 2024. Cifre ufficiali UEFA." },
  { q: "Qual è il montepremi totale degli Europei?", a: "331 milioni di euro, ripartiti tra le 24 nazionali (Euro 2024), come a Euro 2020." },
  { q: "Quanto si prende solo per partecipare agli Europei?", a: "9,25 milioni di euro a nazionale. Poi si aggiungono 1 milione per ogni vittoria nei gironi e 500.000 € per ogni pareggio." },
  { q: "Quando sono i prossimi Europei?", a: "Euro 2028, nel Regno Unito e in Irlanda. La UEFA non ha ancora comunicato i premi." },
];

export const FAQ_ES: Faq[] = [
  { q: "¿Cuánto ganó España al ganar la Eurocopa 2024?", a: "Hasta 28,25 millones de euros: 9,25 por participar, más las victorias (1 mln cada una), los octavos (1,5), los cuartos (2,5), la semifinal (4) y 8 millones por ganar la final. Cifras oficiales UEFA." },
  { q: "¿Cuál es el premio total de la Eurocopa?", a: "331 millones de euros, repartidos entre las 24 selecciones (Euro 2024), lo mismo que en la Euro 2020." },
  { q: "¿Cuánto se cobra solo por participar en la Eurocopa?", a: "9,25 millones de euros por selección. Luego se suman 1 millón por cada victoria en la fase de grupos y 500.000 € por cada empate." },
  { q: "¿Cuándo es la próxima Eurocopa?", a: "La Euro 2028, en Reino Unido e Irlanda. La UEFA todavía no ha comunicado los premios." },
];
