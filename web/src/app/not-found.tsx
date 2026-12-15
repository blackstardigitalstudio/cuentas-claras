import type { Metadata } from "next";
import Link from "next/link";
import SiteSearch from "@/components/SiteSearch";
import { LocaleProvider } from "@/i18n/LocaleProvider";

// Sin «· Cuentas Claras»: lo añade el template del layout. Sin robots: Next ya
// pone noindex en la página 404.
export const metadata: Metadata = {
  title: "Página no encontrada · Pagina non trovata",
};

const pill = "inline-flex items-center min-h-[44px] px-4 rounded-full text-sm border border-[var(--panel-border)] text-muted hover:text-fg hover:border-cyan transition";

export default function NotFound() {
  return (
    <main className="flex-1 w-full max-w-2xl mx-auto px-6 py-20 text-center">
      <p className="text-6xl font-bold neon-text">404</p>
      <h1 className="text-2xl font-semibold mt-4">Página no encontrada · Pagina non trovata</h1>
      <p className="text-muted mt-2">
        Esta página no existe. Busca tu ciudad aquí abajo. · Questa pagina non esiste. Cerca la tua città qui sotto.
      </p>

      <div className="mt-8">
        <LocaleProvider>
          <SiteSearch />
        </LocaleProvider>
      </div>

      <p className="text-sm text-muted mt-8">¿Buscabas el sueldo del alcalde? · Cercavi lo stipendio del sindaco?</p>
      <div className="mt-3 flex flex-wrap justify-center gap-2">
        <Link href="/sueldos-alcaldes/" className={pill}>Sueldo del alcalde según habitantes</Link>
        <Link href="/stipendi-sindaci/" className={pill}>Stipendio del sindaco per abitanti</Link>
      </div>

      <Link
        href="/"
        className="inline-flex items-center min-h-[44px] mt-10 px-6 rounded-full font-medium text-[#05070f] bg-gradient-to-r from-cyan to-violet hover:brightness-110 transition"
      >
        Volver al inicio · Torna alla home
      </Link>
    </main>
  );
}
