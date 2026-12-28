import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { COUNTRIES, type RegionData } from "@/lib/data";
import { formatEuro, formatCompact } from "@/lib/format";
import { annoDato } from "@/lib/anno-dato";
import { CMP_ES as TOP } from "@/data/compare-lists";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.cuentas-clara.com";

function findBySlug(slug: string): RegionData | null {
  const matches = Object.values(COUNTRIES.es.regions).filter((r) => r.slug === slug);
  return matches.find((r) => !r.isSample) || matches[0] || null;
}

export function generateStaticParams() {
  const out: { par: string }[] = [];
  for (let i = 0; i < TOP.length; i++) for (let j = i + 1; j < TOP.length; j++) out.push({ par: `${TOP[i]}-vs-${TOP[j]}` });
  return out;
}

function parse(par: string): { a: RegionData; b: RegionData } | null {
  const idx = par.indexOf("-vs-");
  if (idx < 0) return null;
  const a = findBySlug(par.slice(0, idx));
  const b = findBySlug(par.slice(idx + 4));
  return a && b ? { a, b } : null;
}

type Props = { params: Promise<{ par: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { par } = await params;
  const p = parse(par);
  if (!p) return {};
  const t = `${p.a.name} vs ${p.b.name}: presupuesto, deuda y sueldo del alcalde`;
  return {
    // La coda "(comparativa con datos oficiales)" portava il titolo a ~94 caratteri:
    // Google la tagliava comunque. Togliendola il risultato in pagina resta identico.
    title: t,
    description: `Compara ${p.a.name} y ${p.b.name}: ingresos, gastos, deuda y sueldo del alcalde, con datos oficiales. ${p.a.name} gasta ${formatCompact(p.a.gastos)} (${annoDato(p.a, "es")}) y ${p.b.name} ${formatCompact(p.b.gastos)} (${annoDato(p.b, "es")}).`,
    alternates: { canonical: `${SITE}/comparar/${par}/` },
    openGraph: { title: t, description: `Ingresos, gastos, deuda y sueldo del alcalde comparados.`, type: "article" },
  };
}

function perCapita(r: RegionData, v?: number) {
  if (!r.poblacion || !v) return null;
  return Math.round(v / r.poblacion);
}

export default async function CompararPage({ params }: Props) {
  const { par } = await params;
  const p = parse(par);
  if (!p) notFound();
  const { a, b } = p;

  // El año de las cuentas cambia de una ciudad a otra: va escrito bajo cada cifra que depende de él.
  const an = annoDato(a, "es"), bn = annoDato(b, "es");
  const ai = an.replace("gasto real", "ingreso real"), bi = bn.replace("gasto real", "ingreso real");
  const deuda = (r: RegionData) => r.debt && `a 31/12/${r.debt.year}`;
  const rows: { label: string; av: string; bv: string; an?: string; bn?: string }[] = [
    { label: "Gastos (lo que gasta)", av: formatEuro(a.gastos), bv: formatEuro(b.gastos), an, bn },
    { label: "Ingresos (lo que entra)", av: formatEuro(a.ingresos), bv: formatEuro(b.ingresos), an: ai, bn: bi },
  ];
  if (a.debt || b.debt) rows.push({ label: "Deuda (lo que aún debe)", av: a.debt ? formatEuro(a.debt.amount) : "—", bv: b.debt ? formatEuro(b.debt.amount) : "—", an: deuda(a), bn: deuda(b) });
  if (a.poblacion || b.poblacion) rows.push({ label: "Habitantes", av: a.poblacion ? a.poblacion.toLocaleString("es") : "—", bv: b.poblacion ? b.poblacion.toLocaleString("es") : "—" });
  const apcD = perCapita(a, a.debt?.amount), bpcD = perCapita(b, b.debt?.amount);
  if (apcD || bpcD) rows.push({ label: "Deuda por habitante", av: apcD ? formatEuro(apcD) : "—", bv: bpcD ? formatEuro(bpcD) : "—" });
  const apcG = perCapita(a, a.gastos), bpcG = perCapita(b, b.gastos);
  if (apcG || bpcG) rows.push({ label: "Gasto por habitante", av: apcG ? formatEuro(apcG) : "—", bv: bpcG ? formatEuro(bpcG) : "—", an: apcG ? an : undefined, bn: bpcG ? bn : undefined });
  if (a.mayorSalary || b.mayorSalary) rows.push({ label: "Sueldo del alcalde (cobrado en 2024)", av: a.mayorSalary ? formatEuro(a.mayorSalary.amount) : "—", bv: b.mayorSalary ? formatEuro(b.mayorSalary.amount) : "—" });

  // Un solo array: lo que se ve en la página es lo que lee el JSON-LD.
  const [alto, bajo] = a.gastos >= b.gastos ? [a, b] : [b, a];
  const faqs = [
    { q: `¿Quién gasta más, ${a.name} o ${b.name}?`, a: `${alto.name} gasta más: ${formatEuro(alto.gastos)} (${annoDato(alto, "es")}) frente a ${formatEuro(bajo.gastos)} (${annoDato(bajo, "es")}).` },
  ];
  if (a.debt && b.debt) faqs.push({ q: `¿Quién tiene más deuda, ${a.name} o ${b.name}?`, a: a.debt.amount === b.debt.amount ? `Las dos deben lo mismo: ${formatEuro(a.debt.amount)}.` : `${a.debt.amount > b.debt.amount ? a.name : b.name}, con ${formatEuro(Math.max(a.debt.amount, b.debt.amount))} de deuda viva, frente a ${formatEuro(Math.min(a.debt.amount, b.debt.amount))}.` });
  const faqLd = {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  const breadcrumbLd = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Cuentas Claras", item: `${SITE}/` }, { "@type": "ListItem", position: 2, name: `${a.name} vs ${b.name}`, item: `${SITE}/comparar/${par}/` }] };

  return (
    <main className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <nav className="text-sm text-muted mb-6">
        <Link href="/" className="hover:text-fg neon-text font-semibold">Cuentas Claras</Link>{" "}
        <span className="opacity-50">/ {a.name} vs {b.name}</span>
      </nav>

      <header>
        <p className="text-xs uppercase tracking-widest text-cyan/80">🇪🇸 Comparativa · datos oficiales</p>
        <h1 className="text-2xl md:text-4xl font-bold mt-1">
          <span className="neon-text">{a.name}</span> vs <span className="neon-text">{b.name}</span>
        </h1>
        <p className="text-sm text-muted mt-2">Ingresos, gastos, deuda y sueldo del alcalde, uno al lado del otro. En cristiano: quién ingresa, gasta y debe más.</p>
      </header>

      <div className="glass mt-6 overflow-hidden">
        {/* Telefono: la voce sta sopra e le due città si dividono lo schermo (con tre colonne la seconda usciva). */}
        <div className="grid grid-cols-2 sm:grid-cols-[1.4fr_1fr_1fr] text-sm">
          <div className="hidden sm:block px-3 py-2.5" />
          <div className="px-3 py-2.5 font-semibold text-center sm:border-l border-[var(--panel-border)]">{a.name}</div>
          <div className="px-3 py-2.5 font-semibold text-center border-l border-[var(--panel-border)]">{b.name}</div>
          {rows.map((r) => {
            return (
              <div key={r.label} className="contents">
                <div className="col-span-2 sm:col-span-1 px-3 pt-2.5 sm:pb-2.5 text-center sm:text-left text-muted border-t border-[var(--panel-border)]">{r.label}</div>
                <div className="px-3 py-2.5 tabular text-center sm:border-t sm:border-l border-[var(--panel-border)]">{r.av}{r.an && <span className="block font-sans text-xs text-muted">{r.an}</span>}</div>
                <div className="px-3 py-2.5 tabular text-center sm:border-t border-l border-[var(--panel-border)]">{r.bv}{r.bn && <span className="block font-sans text-xs text-muted">{r.bn}</span>}</div>
              </div>
            );
          })}
        </div>
      </div>

      {an !== bn && (
        <p className="text-sm text-muted mt-3">
          <strong className="text-fg">{a.year !== b.year ? "Ojo con el año." : "Ojo con las cuentas."}</strong>{" "}
          {a.year !== b.year && "Las cuentas de las dos ciudades no son del mismo año. "}
          {an.split(" ")[0] !== bn.split(" ")[0] && "Una cifra es lo que se gastó de verdad y la otra lo que se pensaba gastar. "}
          La comparación vale a grandes rasgos.
        </p>
      )}

      <div className="mt-6 flex flex-wrap gap-3">
        <Link href={`/es/${a.slug}/`} className="px-4 py-2 rounded-full text-sm font-medium border border-[var(--panel-border)] hover:border-cyan transition">Ficha de {a.name}</Link>
        <Link href={`/es/${b.slug}/`} className="px-4 py-2 rounded-full text-sm font-medium border border-[var(--panel-border)] hover:border-cyan transition">Ficha de {b.name}</Link>
        <Link href="/comparar/" className="px-4 py-2 rounded-full text-sm font-medium text-[#05070f] bg-gradient-to-r from-cyan to-violet hover:brightness-110 transition">Comparar otra ciudad →</Link>
      </div>

      <section className="mt-10">
        <h2 className="text-lg font-semibold mb-3">Preguntas frecuentes</h2>
        <div className="space-y-2.5">
          {faqs.map((f) => (
            <details key={f.q} className="glass p-4" open>
              <summary className="font-medium cursor-pointer marker:text-cyan">{f.q}</summary>
              <p className="text-sm text-muted mt-2">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <p className="text-[11px] text-muted mt-8">Datos oficiales (Ministerio de Hacienda, ISPA, presupuestos municipales; población INE 2025). Cada cifra enlaza a su fuente en la ficha de la ciudad.</p>
      <footer className="mt-16 pt-8 border-t border-[var(--panel-border)] text-sm text-muted">
        <p><span className="neon-text font-semibold">Cuentas Claras</span> · Hecho en Italia 🇮🇹</p>
      </footer>
    </main>
  );
}
