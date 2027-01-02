import { metaDomanda, VistaDomanda } from "@/lib/domanda";
import { IT } from "../cuantos-funcionarios-hay-en-espana/dati";

// Versione italiana (gemella: /cuantos-funcionarios-hay-en-espana/). Testi, cifre e fonti in ../cuantos-funcionarios-hay-en-espana/dati.ts.
export const metadata = metaDomanda(IT);

export default function QuantiDipendentiPubbliciInItaliaPage() {
  return <VistaDomanda d={IT} />;
}
