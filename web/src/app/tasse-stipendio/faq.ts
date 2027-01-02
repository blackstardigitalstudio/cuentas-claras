// Fuente única de las FAQ: la página las pinta y el JSON-LD las repite palabra por palabra.
// Cifre: OCSE, Taxing Wages 2026 (dati 2025). Scaglioni IRPEF 2027: L. 242/2026, art. 1 c. 29 (Gazzetta n. 302 del 30/12/2026).
export type Faq = { q: string; a: string };

export const FAQ_IT: Faq[] = [
  { q: "Quante tasse ti tolgono dallo stipendio?", a: "Molte più di quelle che vedi. Sommando IRPEF e contributi (i tuoi e quelli dell'azienda), in Italia lo Stato incassa il 45,8% del costo totale del tuo lavoro: siamo il quinto Paese OCSE, contro una media del 35,1%. Fonte: OCSE, Taxing Wages 2026 (dati 2025)." },
  { q: "Che percentuale di tasse si paga sullo stipendio?", a: "Dipende da cosa conti. Sul lordo in busta paga ti tolgono i contributi (circa il 9%) e poi l'IRPEF (23%, 33% o 43% a scaglioni). Ma sul costo totale del lavoro, contando anche la parte pagata dall'azienda, si arriva al 45,8%." },
  { q: "Quanto è il netto di 1.500 euro lordi?", a: "Non esiste una risposta valida per tutti, e diffida di chi te la dà secca: il netto cambia secondo detrazioni, figli a carico e addizionali regionali e comunali, che variano da comune a comune. Per una stima precisa serve un calcolo sulla tua situazione." },
  { q: "Perché in busta paga non vedo tutto?", a: "Perché una parte grossa la paga l'azienda prima ancora di arrivare al tuo lordo, e in busta paga non compare. In Spagna, dove l'OCSE dà il dettaglio, è il 23,4% del costo del lavoro: più di IRPF (13,1%) e contributi del lavoratore (5%) messi insieme." },
  { q: "Come funzionano gli scaglioni IRPEF?", a: "A scaglioni, non tutto insieme: nel 2027 si paga il 23% fino a 28.000 €, il 33% da 28.001 a 55.000 € e il 43% oltre. Se guadagni 30.000 € non paghi il 33% su tutto: paghi il 23% sui primi 28.000 e il 33% solo sui 2.000 rimanenti." },
  { q: "Chi ci guadagna con il taglio IRPEF 2027?", a: "Chi paga le tasse su più di 50.000 € l'anno. Il 33% arriva fino a 55.000 € invece di 50.000: si risparmiano al massimo 500 € l'anno (calcolo nostro). Sotto i 50.000 € non cambia niente. Vale solo per il 2027. Fonte: legge 242/2026, art. 1, comma 29." },
];

export const FAQ_ES: Faq[] = [
  { q: "¿Cuánto se queda el Estado de mi sueldo?", a: "El 41,4% de lo que le cuestas a tu empresa, sumando IRPF y cotizaciones (las tuyas y las suyas). La media de la OCDE es el 35,1%. Fuente: OCDE, Taxing Wages 2026 (datos 2025)." },
  { q: "¿Por qué en mi nómina no lo veo todo?", a: "Porque la parte más grande la paga la empresa antes de llegar a tu bruto: el 23,4% del coste laboral. Tú ves el IRPF (13,1%) y tus cotizaciones (5%), pero no esa parte. Datos OCDE de 2025 (Taxing Wages 2026)." },
  { q: "¿Cuánto me van a quitar de 1.500 € brutos?", a: "No hay una respuesta válida para todos, y desconfía de quien te la dé cerrada: el neto cambia según deducciones, hijos y el tramo autonómico de tu comunidad. Para una cifra exacta hace falta calcularlo sobre tu caso." },
  { q: "¿España está por encima o por debajo de la media?", a: "Por encima: 41,4% frente al 35,1% de media en la OCDE. Aun así, por debajo de Italia (45,8%), Austria (47,1%), Francia (47,2%), Alemania (49,3%) y Bélgica (52,5%)." },
  { q: "¿Adónde va ese dinero?", a: "Al bote común del Estado: pensiones (la mayor partida), sanidad, educación, y los intereses de la deuda. Las cotizaciones sociales financian sobre todo las pensiones de quienes ya están jubilados." },
];
