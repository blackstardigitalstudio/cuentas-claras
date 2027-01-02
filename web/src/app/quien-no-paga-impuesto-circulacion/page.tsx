import { metaDomanda, VistaDomanda } from "@/lib/domanda";
import { ES } from "./dati";

// Versión española (gemela: /chi-non-paga-il-bollo-auto/). Testi, cifre e fonti in ./dati.ts.
export const metadata = metaDomanda(ES);

export default function QuienNoPagaImpuestoCirculacionPage() {
  return <VistaDomanda d={ES} />;
}
