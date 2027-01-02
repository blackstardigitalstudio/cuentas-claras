// Fuente única de las FAQ: la página las pinta y el JSON-LD las repite palabra por palabra.
export type Faq = { q: string; a: string };

export const FAQ_IT: Faq[] = [
  { q: "Quanto guadagna un medico?", a: "In Italia un medico del SSN parte da circa 60.000 € lordi l'anno, sale a 80.000+ con l'anzianità e i primari arrivano a ~110.000 €. In Spagna la media nella sanità pubblica è circa 54.000 €. Varia molto secondo regione e anzianità." },
  { q: "Quanto guadagna un infermiere?", a: "In Italia 28.049 € lordi l'anno con il contratto in vigore, tredicesima compresa e senza turni. In Spagna dipende dalla comunità: 30.421 € a Madrid e 38.919 € in Murcia, nel 2026, sempre senza turni." },
  { q: "Quanto guadagna un insegnante?", a: "In Italia, nel 2027, da 28.246 € lordi l'anno a inizio carriera alla primaria fino a 47.226 € a fine carriera alle superiori, tredicesima compresa. In Spagna cambia da una comunità all'altra." },
  { q: "Quanto guadagna un medico al mese?", a: "Un medico ospedaliero del SSN parte da circa 5.000 € lordi al mese (60.000 € l'anno) e cresce con l'anzianità. Il netto dipende dalla situazione fiscale di ciascuno: non esiste una cifra unica." },
  { q: "Qual è il tipo di medico più pagato?", a: "I primari (direttori di struttura complessa), che arrivano intorno ai 110.000 € lordi l'anno. Pesano molto anche la specializzazione, l'anzianità e le indennità per turni e reperibilità." },
  { q: "Da dove escono questi stipendi?", a: "Dalle tue tasse: medici, prof, infermieri e poliziotti sono dipendenti pubblici. Le cifre qui sono tipiche (medie), non fisse. Fonti: INE (ES), CCNL e contratti pubblici (IT)." },
];

export const FAQ_ES: Faq[] = [
  { q: "¿Cuánto gana un médico?", a: "En España la media en la sanidad pública es de unos 54.000 € brutos al año (de 35.000 a más de 100.000 según la antigüedad). En Italia un médico del SSN empieza sobre 60.000 € y los jefes llegan a ~110.000 €. Varía mucho por comunidad/región y antigüedad." },
  { q: "¿Cuánto gana un enfermero?", a: "Depende de la comunidad. En 2026, sin contar turnos ni antigüedad: 30.421 € brutos al año en Madrid y 38.919 € en Murcia. En Italia, 28.049 € con el contrato en vigor." },
  { q: "¿Cuánto gana un profesor?", a: "En Madrid, un profesor de instituto empieza con 2.914,79 € brutos al mes en 2026, más dos pagas extra. Cada comunidad paga distinto. En Italia, de 28.246 € al año al empezar en primaria a 47.226 € al final de la carrera en el instituto." },
  { q: "¿De dónde salen estos sueldos?", a: "De tus impuestos: médicos, profesores, enfermeros y policías son empleados públicos. Las cifras de aquí son típicas (medias), no fijas. Fuentes: INE (ES), CCNL y contratos públicos (IT)." },
];
