import { metaDomanda, VistaDomanda } from "@/lib/domanda";
import { IT } from "../sueldo-enfermera/dati";

// Versione italiana (gemella: /sueldo-enfermera/). Testi, cifre e fonti in ../sueldo-enfermera/dati.ts.
export const metadata = metaDomanda(IT);

export default function StipendioInfermierePage() {
  return <VistaDomanda d={IT} />;
}
