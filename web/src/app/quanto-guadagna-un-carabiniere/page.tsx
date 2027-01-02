import { metaDomanda, VistaDomanda } from "@/lib/domanda";
import { IT } from "../sueldo-policia-guardia-civil/dati";

// Versione italiana (gemella: /sueldo-policia-guardia-civil/). Testi, cifre e fonti in ../sueldo-policia-guardia-civil/dati.ts.
export const metadata = metaDomanda(IT);

export default function QuantoGuadagnaUnCarabinierePage() {
  return <VistaDomanda d={IT} />;
}
