// Fuente única: la ficha pinta estas piezas y el JSON-LD es su composición exacta,
// en el mismo orden y con las mismas palabras.
import bulos from "@/data/bulos.json";

export type Bulo = {
  lang: string; claim: string; verdict: string; reality: string; topic: string;
  source: { name: string; url: string }; date: string;
};
export const ITEMS = bulos as Bulo[];

export function piezas(b: Bulo) {
  const es = b.lang === "es";
  return {
    dice: es ? "Se dice: " : "Si dice: ",
    claim: `“${b.claim}”`,
    realidad: es ? "La realidad: " : "La realtà: ",
    verificado: es ? "Verificado por " : "Verificato da ",
  };
}

export type Faq = { q: string; a: string };

export const FAQS: Faq[] = ITEMS.map((b) => {
  const p = piezas(b);
  return {
    q: `${p.dice}${p.claim}`,
    a: `${b.verdict}. ${p.realidad}${b.reality} ${p.verificado}${b.source.name}.`,
  };
});
