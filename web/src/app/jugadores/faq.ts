// Fuente única de las FAQ: la página las pinta y el JSON-LD las repite palabra por palabra.
// Los sueldos son estimaciones de prensa (no oficiales): siempre etiquetados como tal.
export type Faq = { q: string; a: string };

export const FAQ_IT: Faq[] = [
  { q: "Qual è il trasferimento più caro della storia?", a: "Neymar, dal Barcellona al PSG nel 2017, per 222 milioni di euro: il PSG pagò la sua clausola di rescissione. Al secondo posto Mbappé (180 mln, dal Monaco al PSG nel 2018)." },
  { q: "Quanto guadagna Mbappé / Vinícius / Lamine Yamal?", a: "Non esiste una cifra ufficiale (nessun club pubblica gli stipendi). Le stime di stampa parlano di ~31 mln €/anno per Mbappé, ~32 mln per Vinícius e ~16,7 mln per Lamine Yamal. Sono stime, non dati ufficiali." },
  { q: "Cos'è una clausola di rescissione?", a: "È l'importo scritto nel contratto che un club dovrebbe pagare per portare via il giocatore contro la volontà del suo club. In LaLiga le grandi stelle hanno la clausola massima: 1.000 milioni di euro." },
  { q: "Perché non pubblicate gli stipendi come dati certi?", a: "Perché non sono ufficiali. La nostra regola è pubblicare solo dati verificabili; gli stipendi li diamo come stime, sempre etichettate e con la fonte." },
];

export const FAQ_ES: Faq[] = [
  { q: "¿Cuál es el fichaje más caro de la historia?", a: "Neymar, del Barcelona al PSG en 2017, por 222 millones de euros: el PSG pagó su cláusula de rescisión. En segundo lugar, Mbappé (180 mln, del Mónaco al PSG en 2018)." },
  { q: "¿Cuánto gana Mbappé / Vinícius / Lamine Yamal?", a: "No hay una cifra oficial (ningún club publica los sueldos). Las estimaciones de prensa hablan de ~31 mln €/año para Mbappé, ~32 mln para Vinícius y ~16,7 mln para Lamine Yamal. Son estimaciones, no datos oficiales." },
  { q: "¿Qué es una cláusula de rescisión?", a: "Es el importe escrito en el contrato que un club tendría que pagar para llevarse al jugador contra la voluntad de su club. En LaLiga las grandes estrellas tienen la cláusula máxima: 1.000 millones de euros." },
  { q: "¿Por qué no publicáis los sueldos como datos ciertos?", a: "Porque no son oficiales. Nuestra regla es publicar solo datos verificables; los sueldos los damos como estimaciones, siempre etiquetadas y con su fuente." },
];
