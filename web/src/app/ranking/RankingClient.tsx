"use client";

import Link from "next/link";
import { LocaleProvider, useLocale } from "@/i18n/LocaleProvider";
import SiteNav from "@/components/SiteNav";
import TituloPestana from "@/components/TituloPestana";
import HeroBanner from "@/components/HeroBanner";
import SimpleExplainer from "@/components/SimpleExplainer";
import { COUNTRIES, type CountryCode } from "@/lib/data";
import { formatCompact } from "@/lib/format";
import type { Faq } from "./faq";

type Props = { faqs: { es: Faq[]; it: Faq[] } };

function ranked(p: CountryCode) {
  return Object.values(COUNTRIES[p].regions)
    .filter((r) => !r.isSample)
    .sort((a, b) => b.gastos - a.gastos);
}

function Section({ pais, title, flag }: { pais: CountryCode; title: string; flag: string }) {
  const { locale } = useLocale();
  const rows = ranked(pais);
  if (!rows.length) return null;
  const max = rows[0].gastos;
  return (
    <section className="mt-10">
      <h2 className="text-lg md:text-xl font-semibold mb-4">
        {flag} {title} <span className="text-muted font-normal text-sm">· {rows.length}</span>
      </h2>
      <ol className="space-y-1.5">
        {rows.map((r, i) => (
          <li key={r.slug}>
            <Link href={`/${pais}/${r.slug}/`} className="glass flex items-center gap-3 px-3 py-2.5 hover:border-[rgba(34,211,238,0.45)] transition group">
              <span className="tabular text-sm text-muted w-7 shrink-0 text-right">{i + 1}</span>
              <span className="flex-1 min-w-0">
                <span className="block truncate font-medium group-hover:text-fg">{r.name}</span>
                <span className="mt-1 block h-1.5 rounded-full bg-white/5 overflow-hidden">
                  <span className="block h-full rounded-full bg-gradient-to-r from-cyan to-magenta" style={{ width: `${Math.max(4, (r.gastos / max) * 100)}%` }} />
                </span>
              </span>
              <span className="text-right shrink-0">
                <span className="tabular block text-sm font-semibold text-magenta">{formatCompact(r.gastos, locale)}</span>
                <span className="tabular block text-[11px] text-green">{formatCompact(r.ingresos, locale)}</span>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Inner({ faqs }: Props) {
  const { locale } = useLocale();
  const it = locale === "it";
  const top = [
    ...ranked("es").map((r) => ({ r, pais: "es" as const })),
    ...ranked("it").map((r) => ({ r, pais: "it" as const })),
  ].sort((a, b) => b.r.gastos - a.r.gastos)[0];

  const es = <Section key="es" pais="es" title={it ? "Spagna" : "España"} flag="🇪🇸" />;
  const italia = <Section key="it" pais="it" title="Italia" flag="🇮🇹" />;

  return (
    <main className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 pb-24">
      <SiteNav />
      <div className="mt-6">
        <HeroBanner
          priority
          as="h1"
          src="/photos/money.jpg"
          alt={it ? "Euro · soldi pubblici" : "Euro · dinero público"}
          kicker={it ? "🇪🇸🇮🇹 Spagna e Italia · dati ufficiali" : "🇪🇸🇮🇹 España e Italia · datos oficiales"}
          title={it ? "CHI SPENDE PIÙ" : "¿QUÉ CIUDAD GASTA MÁS"}
          highlight={it ? "SOLDI PUBBLICI?" : "DINERO PÚBLICO?"}
          stat={formatCompact(top.r.gastos, locale)}
          statLabel={it ? `spende di più (${top.r.name})` : `la que más gasta (${top.r.name})`}
          accent="#22d3ee"
          accent2="#f472b6"
        />
      </div>
      <header className="pt-5">
        <p className="text-sm md:text-base text-muted max-w-2xl">
          {it
            ? "Quale città spende più soldi pubblici? Spagna e Italia a confronto. Tocca una città per i dettagli."
            : "¿Qué ciudad gasta más dinero público? España e Italia comparadas. Toca una ciudad para ver el detalle."}
        </p>
      </header>

      <div className="mt-5">
        <SimpleExplainer title={it ? "In parole semplici" : "En cristiano"} by={it ? "te lo spiega Claro" : "te lo explica Claro"}>
          <p>{it
            ? "In magenta i soldi spesi, in verde quelli incassati. Chi spende di più non «spreca»: le città grandi hanno più abitanti e più servizi."
            : "En magenta lo que se gasta, en verde lo que se ingresa. Quien más gasta no «derrocha»: las ciudades grandes tienen más habitantes y servicios."}</p>
        </SimpleExplainer>
      </div>

      {it ? [italia, es] : [es, italia]}

      <section className="mt-10">
        <h2 className="text-lg font-semibold mb-3">{it ? "Domande frequenti" : "Preguntas frecuentes"}</h2>
        <div className="space-y-2.5">
          {faqs[it ? "it" : "es"].map((f, i) => (
            <details key={i} className="glass p-4" {...(i === 0 ? { open: true } : {})}>
              <summary className="font-medium cursor-pointer marker:text-cyan">{f.q}</summary>
              <p className="text-sm text-muted mt-2">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <p className="mt-10">
        <Link href="/" className="px-5 py-2.5 rounded-full font-medium text-[#05070f] bg-gradient-to-r from-cyan to-violet hover:brightness-110 transition inline-block">
          {it ? "Vedi la mappa interattiva →" : "Ver el mapa interactivo →"}
        </Link>
      </p>

      <footer className="mt-16 pt-8 border-t border-[var(--panel-border)] text-sm text-muted">
        <p><span className="neon-text font-semibold">Cuentas Claras</span> · Made in Italy 🇮🇹</p>
      </footer>
    </main>
  );
}

export default function RankingClient({ faqs, titulo }: Props & { titulo: { es: string; it: string } }) {
  return (
    <LocaleProvider>
      <TituloPestana {...titulo} />
      <Inner faqs={faqs} />
    </LocaleProvider>
  );
}
