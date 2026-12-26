// Fuente única de las FAQ: la página las pinta y el JSON-LD las repite palabra por palabra.
import { formatEuro } from "@/lib/format";
import ranks from "@/data/rankings-es.json";

export type Faq = { q: string; a: string };

export function buildFaqs(it: boolean): Faq[] {
  const top = ranks.topSalaries;
  const nf = (n: number) => n.toLocaleString(it ? "it" : "es");
  return it
    ? [
        { q: "Qual è il sindaco più pagato di Spagna?", a: `Il sindaco di ${top[0].name}, con ${formatEuro(top[0].amount)} lordi all'anno (${ranks.year}), seguito da ${top[1].name} (${formatEuro(top[1].amount)}) e ${top[2].name} (${formatEuro(top[2].amount)}).` },
        { q: "Quanto guadagna in media un sindaco in Spagna?", a: `In media ${formatEuro(ranks.salaryAvg)} lordi all'anno, tra i ${nf(ranks.salaryReporting)} comuni che comunicano i dati. Ma la media dice poco: tra un paesino e una grande città c'è un abisso.` },
        { q: "Quanto guadagna un sindaco al mese?", a: `Circa ${formatEuro(Math.round(ranks.salaryAvg / 12))} lordi al mese in media (i ${formatEuro(ranks.salaryAvg)} annui divisi per 12). Quello di Madrid, il più pagato, arriva a circa ${formatEuro(Math.round(ranks.topSalaries[0].amount / 12))} al mese.` },
        { q: "Quanto guadagna il sindaco di un paesino?", a: `Spesso niente. Su ${nf(ranks.salaryReporting)} comuni che dichiarano, ${nf(ranks.salaryZero)} sindaci prendono 0 € — uno su tre. Nei paesi piccoli il sindaco di solito continua il suo lavoro di sempre e, al massimo, gli pagano le sedute del consiglio.` },
        { q: "Tutti i sindaci prendono uno stipendio?", a: `No. ${nf(ranks.salaryZero)} sindaci dichiarano una retribuzione di 0 € e ${nf(ranks.salarySinDedic)} operano senza incarico esclusivo (prendono solo il gettone di presenza o nulla), soprattutto nei comuni piccoli.` },
        { q: "Da cosa dipende quanto guadagna un sindaco?", a: "Dalla dimensione del comune e dalla «dedizione»: chi si dedica solo al comune (esclusiva) prende uno stipendio fisso; chi no, prende poco o nulla. I tetti li fissa la legge in base agli abitanti." },
        { q: `Quanto guadagna il sindaco di ${top[0].name}?`, a: `${formatEuro(top[0].amount)} lordi all'anno (${ranks.year}), circa ${formatEuro(Math.round(top[0].amount / 12))} al mese se li dividi per 12. È il sindaco più pagato di Spagna.` },
        { q: "Da dove arrivano questi dati?", a: `Dall'ISPA (Información Salarial de los Puestos de la Administración) del Ministero delle Finanze spagnolo, esercizio ${ranks.year}. È informazione ufficiale e verificabile.` },
      ]
    : [
        { q: "¿Cuál es el alcalde que más cobra de España?", a: `El alcalde de ${top[0].name}, con ${formatEuro(top[0].amount)} brutos al año (${ranks.year}), seguido de ${top[1].name} (${formatEuro(top[1].amount)}) y ${top[2].name} (${formatEuro(top[2].amount)}).` },
        { q: "¿Cuánto cobra un alcalde de media en España?", a: `De media, ${formatEuro(ranks.salaryAvg)} brutos al año entre los ${nf(ranks.salaryReporting)} ayuntamientos que dan sus datos. Pero la media dice poco: entre un pueblo pequeño y una gran ciudad hay un abismo.` },
        { q: "¿Cuánto cobra un alcalde al mes?", a: `Unos ${formatEuro(Math.round(ranks.salaryAvg / 12))} brutos al mes de media (los ${formatEuro(ranks.salaryAvg)} anuales repartidos entre 12). El de Madrid, el que más cobra, se va a unos ${formatEuro(Math.round(ranks.topSalaries[0].amount / 12))} al mes.` },
        { q: "¿Cuánto cobra el alcalde de un pueblo pequeño?", a: `Muchas veces, nada. De los ${nf(ranks.salaryReporting)} ayuntamientos que declaran, ${nf(ranks.salaryZero)} alcaldes cobran 0 € — uno de cada tres. En los pueblos pequeños el alcalde suele seguir con su trabajo de siempre y, como mucho, le pagan por ir a los plenos.` },
        { q: "¿Todos los alcaldes cobran un sueldo?", a: `No. ${nf(ranks.salaryZero)} alcaldes cobran 0 €, y ${nf(ranks.salarySinDedic)} no se dedican solo al ayuntamiento: siguen con su trabajo y cobran únicamente por ir a los plenos, o nada. Pasa sobre todo en los pueblos pequeños.` },
        { q: "¿De qué depende cuánto cobra un alcalde?", a: "Del tamaño del municipio y de su «dedicación»: quien se dedica solo al ayuntamiento (exclusiva) cobra un sueldo fijo; quien no, cobra poco o nada. Los topes los fija la ley según la población." },
        { q: `¿Cuánto cobra el alcalde de ${top[0].name}?`, a: `${formatEuro(top[0].amount)} brutos al año (${ranks.year}), unos ${formatEuro(Math.round(top[0].amount / 12))} al mes si lo repartes en 12. Es el alcalde que más cobra de España.` },
        { q: "¿De dónde salen estos datos?", a: `Del ISPA (Información Salarial de los Puestos de la Administración) del Ministerio de Hacienda y Función Pública, ejercicio ${ranks.year}. Es información oficial y verificable.` },
      ];
}
