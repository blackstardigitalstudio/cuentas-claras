import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { COUNTRIES, type RegionData } from "@/lib/data";
import { formatEuro, formatCompact } from "@/lib/format";
import { annoDato, esPrevisione, fraseTerzi } from "@/lib/anno-dato";
import { CMP_IT as TOP } from "@/data/compare-lists";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.cuentas-clara.com";

function findBySlug(slug: string): RegionData | null {
  const matches = Object.values(COUNTRIES.it.regions).filter((r) => r.slug === slug);
  return matches.find((r) => !r.isSample) || matches[0] || null;
}

export function generateStaticParams() {
  const out: { coppia: string }[] = [];
  for (let i = 0; i < TOP.length; i++) for (let j = i + 1; j < TOP.length; j++) out.push({ coppia: `${TOP[i]}-vs-${TOP[j]}` });
  return out;
}

function parse(coppia: string): { a: RegionData; b: RegionData } | null {
  const idx = coppia.indexOf("-vs-");
  if (idx < 0) return null;
  const a = findBySlug(coppia.slice(0, idx));
  const b = findBySlug(coppia.slice(idx + 4));
  return a && b ? { a, b } : null;
}

type Props = { params: Promise<{ coppia: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { coppia } = await params;
  const p = parse(coppia);
  if (!p) return {};
  const t = `${p.a.name} vs ${p.b.name}: bilancio, spesa e stipendio del sindaco`;
  return {
    // La coda "(confronto con dati ufficiali)" portava il titolo a ~86 caratteri:
    // Google la tagliava comunque. Togliendola il risultato in pagina resta identico.
    title: t,
    description: `Confronta ${p.a.name} e ${p.b.name}: entrate, spese, spesa per abitante e stipendio del sindaco, con dati ufficiali. ${p.a.name} spende ${formatCompact(p.a.gastos, "it")} (${annoDato(p.a, "it")}) e ${p.b.name} ${formatCompact(p.b.gastos, "it")} (${annoDato(p.b, "it")}).`,
    alternates: { canonical: `${SITE}/confronta/${coppia}/` },
    openGraph: { title: t, description: `Entrate, spese, spesa per abitante e stipendio del sindaco a confronto.`, type: "article", locale: "it_IT" },
  };
}

const perCap = (r: RegionData, v?: number) => (r.poblacion && v ? Math.round(v / r.poblacion) : null);

export default async function ConfrontaPage({ params }: Props) {
  const { coppia } = await params;
  const p = parse(coppia);
  if (!p) notFound();
  const { a, b } = p;

  // L'anno dei conti cambia da città a città: va scritto sotto ogni cifra che ne dipende.
  const an = annoDato(a, "it"), bn = annoDato(b, "it");
  const terzi = fraseTerzi([a, b]);
  const previsione = [a, b].find(esPrevisione);
  const rows: { label: string; av: string; bv: string; an?: string; bn?: string }[] = [
    { label: "Spese (quanto spende)", av: formatEuro(a.gastos), bv: formatEuro(b.gastos), an, bn },
    { label: "Entrate (quanto incassa)", av: formatEuro(a.ingresos), bv: formatEuro(b.ingresos), an, bn },
  ];
  if (a.poblacion || b.poblacion) rows.push({ label: "Abitanti", av: a.poblacion ? a.poblacion.toLocaleString("it") : "—", bv: b.poblacion ? b.poblacion.toLocaleString("it") : "—", an: a.poblacion ? `al 1/1/${a.year}` : undefined, bn: b.poblacion ? `al 1/1/${b.year}` : undefined });
  const apcG = perCap(a, a.gastos), bpcG = perCap(b, b.gastos);
  if (apcG || bpcG) rows.push({ label: "Spesa per abitante", av: apcG ? formatEuro(apcG) : "—", bv: bpcG ? formatEuro(bpcG) : "—", an: apcG ? an : undefined, bn: bpcG ? bn : undefined });
  if (a.debt || b.debt) rows.push({ label: "Debito", av: a.debt ? formatEuro(a.debt.amount) : "—", bv: b.debt ? formatEuro(b.debt.amount) : "—", an: a.debt && `dato ${a.debt.year}`, bn: b.debt && `dato ${b.debt.year}` });
  if (a.mayorSalary || b.mayorSalary) rows.push({ label: "Stipendio del sindaco (all'anno, per legge)", av: a.mayorSalary ? formatEuro(a.mayorSalary.amount) : "—", bv: b.mayorSalary ? formatEuro(b.mayorSalary.amount) : "—" });

  // Un solo array: quello che si vede in pagina è quello che legge il JSON-LD.
  const [alto, basso] = a.gastos >= b.gastos ? [a, b] : [b, a];
  const faqs = [
    { q: `Chi spende di più, ${a.name} o ${b.name}?`, a: `${alto.name} spende di più: ${formatEuro(alto.gastos)} (${annoDato(alto, "it")}) contro ${formatEuro(basso.gastos)} (${annoDato(basso, "it")}).` },
  ];
  const faqLd = {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  const breadcrumbLd = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Cuentas Claras", item: `${SITE}/` }, { "@type": "ListItem", position: 2, name: `${a.name} vs ${b.name}`, item: `${SITE}/confronta/${coppia}/` }] };

  return (
    <main className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <nav className="text-sm text-muted mb-6">
        <Link href="/" className="hover:text-fg neon-text font-semibold">Cuentas Claras</Link>{" "}
        <span className="opacity-50">/ {a.name} vs {b.name}</span>
      </nav>

      <header>
        <p className="text-xs uppercase tracking-widest text-cyan/80">🇮🇹 Confronto · dati ufficiali</p>
        <h1 className="text-2xl md:text-4xl font-bold mt-1">
          <span className="neon-text">{a.name}</span> vs <span className="neon-text">{b.name}</span>
        </h1>
        <p className="text-sm text-muted mt-2">Entrate, spese, spesa per abitante e stipendio del sindaco, uno accanto all&apos;altro. In parole semplici: chi incassa e spende di più.</p>
      </header>

      <div className="glass mt-6 overflow-hidden">
        {/* Telefono: la voce sta sopra e le due città si dividono lo schermo (con tre colonne la seconda usciva). */}
        <div className="grid grid-cols-2 sm:grid-cols-[1.4fr_1fr_1fr] text-sm">
          <div className="hidden sm:block px-3 py-2.5" />
          <div className="px-3 py-2.5 font-semibold text-center sm:border-l border-[var(--panel-border)]">{a.name}</div>
          <div className="px-3 py-2.5 font-semibold text-center border-l border-[var(--panel-border)]">{b.name}</div>
          {rows.map((r) => (
            <div key={r.label} className="contents">
              <div className="col-span-2 sm:col-span-1 px-3 pt-2.5 sm:pb-2.5 text-center sm:text-left text-muted border-t border-[var(--panel-border)]">{r.label}</div>
              <div className="px-3 py-2.5 tabular text-center sm:border-t sm:border-l border-[var(--panel-border)]">{r.av}{r.an && <span className="block font-sans text-xs text-muted">{r.an}</span>}</div>
              <div className="px-3 py-2.5 tabular text-center sm:border-t border-l border-[var(--panel-border)]">{r.bv}{r.bn && <span className="block font-sans text-xs text-muted">{r.bn}</span>}</div>
            </div>
          ))}
        </div>
      </div>

      {(an !== bn || terzi) && (
        <p className="text-sm text-muted mt-3">
          {an !== bn && <><strong className="text-fg">Occhio all&apos;anno.</strong> I conti delle due città non sono dello stesso anno: il confronto vale a grandi linee. </>}
          {previsione && `Per ${previsione.name} è una previsione, non quanto ha già speso. `}
          {terzi}
        </p>
      )}

      <div className="mt-6 flex flex-wrap gap-3">
        <Link href={`/it/${a.slug}/`} className="px-4 py-2 rounded-full text-sm font-medium border border-[var(--panel-border)] hover:border-cyan transition">Scheda di {a.name}</Link>
        <Link href={`/it/${b.slug}/`} className="px-4 py-2 rounded-full text-sm font-medium border border-[var(--panel-border)] hover:border-cyan transition">Scheda di {b.name}</Link>
        <Link href="/confronta/" className="px-4 py-2 rounded-full text-sm font-medium text-[#05070f] bg-gradient-to-r from-cyan to-violet hover:brightness-110 transition">Confronta un&apos;altra città →</Link>
      </div>

      <section className="mt-10">
        <h2 className="text-lg font-semibold mb-3">Domande frequenti</h2>
        <div className="space-y-2.5">
          {faqs.map((f) => (
            <details key={f.q} className="glass p-4" open>
              <summary className="font-medium cursor-pointer marker:text-cyan">{f.q}</summary>
              <p className="text-sm text-muted mt-2">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <p className="text-[11px] text-muted mt-8">Dati ufficiali (SIOPE · Ragioneria dello Stato, o dati aperti del comune per Milano e Bologna; stipendio sindaco per legge; popolazione ISTAT). Ogni cifra rimanda alla fonte nella scheda della città.</p>
      <footer className="mt-16 pt-8 border-t border-[var(--panel-border)] text-sm text-muted">
        <p><span className="neon-text font-semibold">Cuentas Claras</span> · Made in Italy 🇮🇹</p>
      </footer>
    </main>
  );
}
