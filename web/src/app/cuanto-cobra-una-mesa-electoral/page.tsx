import { metaDomanda, VistaDomanda } from "@/lib/domanda";
import { ES } from "./dati";

// Versión española (gemela: /quanto-prende-uno-scrutatore/). Testi, cifre e fonti in ./dati.ts.
export const metadata = metaDomanda(ES);

export default function CuantoCobraUnaMesaElectoralPage() {
  return <VistaDomanda d={ES} />;
}
