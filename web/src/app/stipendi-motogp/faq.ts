// Fuente única de las FAQ: la página las pinta y el JSON-LD las repite palabra por palabra.
// Sueldos = estimaciones de prensa, siempre etiquetadas. Mínimo 2027: lo cuenta la prensa (Motorsport.com, 24/02/2026); ningún comunicado oficial lo confirma a 27/12/2026.
export type Faq = { q: string; a: string };

export const FAQ_IT: Faq[] = [
  { q: "Chi è il pilota più pagato in MotoGP?", a: "Secondo le stime della stampa specializzata, Marc Márquez (Ducati) e Fabio Quartararo (Yamaha), entrambi intorno ai 12 milioni di euro l'anno. Sono stime: i team non pubblicano gli ingaggi." },
  { q: "Quanto guadagna Bagnaia in Ducati?", a: "Le stime parlano di circa 7 milioni di euro a stagione per Francesco Bagnaia. Anche questa non è una cifra ufficiale, ma è coerente tra più fonti specializzate." },
  { q: "Qual è lo stipendio minimo in MotoGP?", a: "Oggi non risulta un minimo ufficiale. Dal 2027 dovrebbe arrivare: 500.000 € l'anno per i piloti a tempo pieno, esordienti compresi. Lo riporta la stampa (Motorsport.com, febbraio 2026), che l'ha visto nella bozza dell'accordo tra campionato e team. L'accordo è stato firmato a giugno 2026, ma i comunicati ufficiali non parlano di stipendi." },
  { q: "Perché non ci sono cifre ufficiali sugli stipendi dei piloti?", a: "Perché i contratti tra pilota e team sono privati e nessuno è obbligato a pubblicarli — al contrario dei soldi pubblici, che per legge devono essere trasparenti. Per questo etichettiamo queste cifre come stime." },
  { q: "Come guadagna un pilota oltre all'ingaggio?", a: "Con i premi legati ai risultati e con gli sponsor personali (casco, tuta, immagine). Anche queste cifre sono private." },
];

export const FAQ_ES: Faq[] = [
  { q: "¿Quién es el piloto mejor pagado de MotoGP?", a: "Según las estimaciones de la prensa especializada, Marc Márquez (Ducati) y Fabio Quartararo (Yamaha), ambos en torno a los 12 millones de euros al año. Son estimaciones: los equipos no publican los sueldos." },
  { q: "¿Cuánto gana Bagnaia en Ducati?", a: "Las estimaciones hablan de unos 7 millones de euros por temporada para Francesco Bagnaia. Tampoco es una cifra oficial, pero coincide entre varias fuentes especializadas." },
  { q: "¿Cuál es el sueldo mínimo en MotoGP?", a: "Hoy no consta un mínimo oficial. Desde 2027 debería llegar: 500.000 € al año para los pilotos a tiempo completo, novatos incluidos. Lo cuenta la prensa (Motorsport.com, febrero de 2026), que lo vio en el borrador del acuerdo entre el campeonato y los equipos. El acuerdo se firmó en junio de 2026, pero los comunicados oficiales no hablan de sueldos." },
  { q: "¿Por qué no hay cifras oficiales de los sueldos de los pilotos?", a: "Porque los contratos entre piloto y equipo son privados y nadie está obligado a publicarlos — al contrario que el dinero público, que por ley debe ser transparente. Por eso etiquetamos estas cifras como estimaciones." },
  { q: "¿Cómo gana un piloto además del sueldo?", a: "Con los premios ligados a los resultados y con los patrocinadores personales (casco, mono, imagen). Esas cifras también son privadas." },
];
