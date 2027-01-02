import { metaDomanda, VistaDomanda } from "@/lib/domanda";
import { ES } from "./dati";

// Versión española (gemela: /quanto-guadagna-un-presidente-di-regione/). Testi, cifre e fonti in ./dati.ts.
export const metadata = metaDomanda(ES);

export default function CuantoCobraUnPresidenteAutonomicoPage() {
  return <VistaDomanda d={ES} />;
}
