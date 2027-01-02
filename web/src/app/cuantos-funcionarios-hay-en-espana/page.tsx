import { metaDomanda, VistaDomanda } from "@/lib/domanda";
import { ES } from "./dati";

// Versión española (gemela: /quanti-dipendenti-pubblici-in-italia/). Testi, cifre e fonti in ./dati.ts.
export const metadata = metaDomanda(ES);

export default function CuantosFuncionariosHayEnEspanaPage() {
  return <VistaDomanda d={ES} />;
}
