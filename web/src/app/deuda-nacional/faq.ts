// Fuente única de las FAQ: la página las pinta y el JSON-LD las repite palabra por palabra.
// Cifras y fuentes: ver los comentarios de DeudaNacionalClient.tsx.
export type Faq = { q: string; a: string };

export const FAQ_IT: Faq[] = [
  { q: "Quanto deve lo Stato italiano?", a: "A settembre 2026 il debito pubblico italiano era di 3.211,6 miliardi di euro (Banca d'Italia, dato provvisorio): circa 54.500 € per ogni abitante. A fine 2025 era di 3.097 miliardi (circa 52.500 € a testa), pari al 136,7% del PIL: il secondo più alto dell'Unione Europea dopo la Grecia (145,4%). Fonte: Istat, Banca d'Italia, Eurostat." },
  { q: "Quanto deve la Spagna?", a: "A settembre 2026 il debito pubblico spagnolo era di 1.767 miliardi di euro, il 100,3% del PIL: circa 35.400 € per abitante (Banco de España, dato provvisorio). A fine 2025 era di 1.698 miliardi, il 100,5% del PIL (Eurostat)." },
  { q: "È un male avere debito?", a: "Un po' di debito è normale. Il problema è quando è troppo: gli interessi da pagare ogni anno si mangiano una fetta del bilancio, soldi che non vanno a scuole, sanità o strade. La regola europea è non superare il 60% del PIL." },
  { q: "Chi presta questi soldi allo Stato?", a: "Investitori che comprano i titoli di Stato (BTP in Italia): banche, fondi, risparmiatori e altri Paesi. Lo Stato promette di restituire con gli interessi." },
  { q: "Quanto debito pubblico c'è per ogni italiano?", a: "Circa 54.500 € a testa a settembre 2026: si ottiene dividendo i 3.211,6 miliardi di debito per i quasi 59 milioni di abitanti. A fine 2025 erano circa 52.500 €. Non è una somma che devi pagare tu personalmente: è il debito dello Stato diviso per quanti siamo." },
  { q: "Perché l'Italia ha un debito pubblico così alto?", a: "Si è accumulato in decenni: per molti anni lo Stato ha speso più di quanto incassava e ha coperto la differenza con nuovi prestiti. A quel punto scattano gli interessi, che fanno crescere il debito anche quando i conti dell'anno migliorano." },
  { q: "Quando l'Italia finirà di pagare il debito pubblico?", a: "Uno Stato non estingue il debito come una famiglia estingue il mutuo: quando un titolo scade ne emette uno nuovo. Quello che conta non è azzerarlo, ma che cresca meno dell'economia — cioè che scenda il rapporto con il PIL (a fine 2025 era il 136,7%, contro un limite europeo del 60%)." },
];

export const FAQ_ES: Faq[] = [
  { q: "¿Cuánto debe España?", a: "En septiembre de 2026 la deuda pública española era de 1,77 billones de euros (1.767 miles de millones), el 100,3% del PIB: unos 35.400 € por habitante. Es un dato provisional del Banco de España. A cierre de 2025 era de 1.698 miles de millones, el 100,5% del PIB (Eurostat)." },
  { q: "¿Cuánto debe Italia?", a: "En septiembre de 2026 la deuda pública italiana llegó a 3,21 billones de euros, según Banca d'Italia (dato provisional): unos 54.500 € por habitante. A cierre de 2025 era de 3.097 miles de millones de euros, el 136,7% del PIB: la segunda más alta de la UE tras Grecia (145,4%). Fuente: Istat, Banca d'Italia, Eurostat." },
  { q: "¿Es malo tener deuda?", a: "Un poco de deuda es normal. El problema es cuando es demasiada: los intereses que hay que pagar cada año se comen una parte del presupuesto, dinero que no va a colegios, sanidad o carreteras. La regla europea es no pasar del 60% del PIB." },
  { q: "¿Quién presta ese dinero al Estado?", a: "Inversores que compran deuda del Estado (bonos): bancos, fondos, ahorradores y otros países. El Estado promete devolverlo con intereses." },
];
