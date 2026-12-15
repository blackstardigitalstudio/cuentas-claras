// Corpo della coppia «Cómo trabajamos» (/metodologia/) ↔ «Come lavoriamo»
// (/come-lavoriamo/). Server component, come /quien-lo-hace/ e /chi-lo-fa/:
// tutto il testo esce già nell'HTML statico, nella lingua della pagina.
//
// Il calendario degli aggiornamenti descrive quello che fa DAVVERO il sito
// (verificato su .github/workflows/deploy.yml il 15/12/2026): il cron ogni 2 ore
// rifà solo le NOTIZIE; bilanci, sindaci, debito e stipendi si aggiornano a mano
// quando la fonte ufficiale pubblica il dato nuovo. Se cambia il workflow,
// si cambia anche questo testo.

import Link from "next/link";
import { LocaleProvider } from "@/i18n/LocaleProvider";
import SiteNav from "@/components/SiteNav";
import { fontiPerTema } from "./fonti-per-tema";

export const REVISIONE = "2026-12-15"; // data dell'ultima revisione del contenuto (ISO)
export const CONTATTO = "matteo@blackstardigitalstudio.com"; // lo stesso di /quien-lo-hace/ e /chi-lo-fa/

const card = "glass p-5 sm:p-6 mt-4";
const pill =
  "px-5 py-2.5 rounded-full font-medium border border-[var(--panel-border)] hover:border-cyan transition inline-block";

export default function MetodoContent({ locale }: { locale: "es" | "it" }) {
  const it = locale === "it";
  const t = (es: string, itx: string) => (it ? itx : es);
  const gruppi = fontiPerTema();

  return (
    <LocaleProvider force={locale}>
      <SiteNav />

      <header className="mt-10">
        <h1 className="text-3xl md:text-4xl font-semibold leading-tight">
          {t("¿De dónde salen los números de Cuentas Claras?", "Da dove vengono i numeri di Cuentas Claras?")}
        </h1>
        <p className="mt-4 text-lg text-fg/85">
          {t(
            "Ves una cifra aquí y te preguntas: ¿y esto quién lo dice? Aquí te lo contamos. De dónde sale cada número, cada cuánto lo actualizamos y qué hacemos si nos equivocamos.",
            "Vedi una cifra qui e ti chiedi: e questo chi lo dice? Qui te lo raccontiamo. Da dove viene ogni numero, ogni quanto lo aggiorniamo e cosa facciamo se sbagliamo.",
          )}
        </p>
        <p className="mt-3 text-sm text-muted">
          {t("Página revisada el 15 de diciembre de 2026.", "Pagina rivista il 15 dicembre 2026.")}
        </p>
      </header>

      <section className={`${card} mt-8`}>
        <h2 className="text-xl font-semibold">{t("Quién está detrás", "Chi c'è dietro")}</h2>
        <p className="mt-3 text-fg/85">
          {t(
            "Lo hace Matteo Stella, un desarrollador web italiano que vive en Las Palmas. Es un proyecto personal e independiente.",
            "Lo fa Matteo Stella, uno sviluppatore web italiano che vive a Las Palmas. È un progetto personale e indipendente.",
          )}{" "}
          <Link href={t("/quien-lo-hace/", "/chi-lo-fa/")} className="underline hover:text-fg">
            {t("Más sobre quién lo hace", "Di più su chi lo fa")}
          </Link>
        </p>
      </section>

      <section className={card}>
        <h2 className="text-xl font-semibold">
          {t("La regla: si no se puede comprobar, no se publica", "La regola: se non si può controllare, non si pubblica")}
        </h2>
        <ul className="mt-3 space-y-2 text-fg/85 list-disc pl-5">
          <li>
            {t(
              "Cada cifra sale de una fuente oficial: un ministerio, el BOE, el Congreso, la Seguridad Social, el MEF, el Istat. Al lado tiene el enlace, para que la mires tú.",
              "Ogni cifra viene da una fonte ufficiale: un ministero, il BOE, la Camera, la Seguridad Social, il MEF, l'Istat. Accanto c'è il link, così la controlli tu.",
            )}
          </li>
          <li>
            {t(
              "Si un dato no se puede comprobar, no sale. Te decimos que falta y por qué. Por ejemplo: nadie publica cuánto cuestan en total unas elecciones, ni en España ni en Italia. Por eso solo te damos las partes oficiales.",
              "Se un dato non si può controllare, non esce. Ti diciamo che manca e perché. Per esempio: nessuno pubblica quanto costano in tutto le elezioni, né in Spagna né in Italia. Per questo ti diamo solo i pezzi ufficiali.",
            )}
          </li>
          <li>
            {t(
              "En el presupuesto de cada ciudad miramos que ingresos y gastos cuadren. Si no cuadran, ese presupuesto no se publica.",
              "Nel bilancio di ogni città guardiamo che entrate e spese tornino. Se non tornano, quel bilancio non si pubblica.",
            )}
          </li>
          <li>
            {t(
              "Los sueldos de los futbolistas no son oficiales. Si los citamos, pone «estimación» y quién la hizo.",
              "Gli stipendi dei calciatori non sono ufficiali. Se li citiamo, c'è scritto «stima» e chi l'ha fatta.",
            )}
          </li>
        </ul>
      </section>

      <section className={card}>
        <h2 className="text-xl font-semibold">{t("Cada cuánto actualizamos", "Ogni quanto aggiorniamo")}</h2>
        <ul className="mt-3 space-y-2 text-fg/85 list-disc pl-5">
          <li>
            <strong className="text-fg">{t("Noticias: solas, cada 2 horas.", "Notizie: da sole, ogni 2 ore.")}</strong>{" "}
            {t(
              "Un proceso automático recoge los titulares de Google News y vuelve a publicar la web. Cada noticia lleva al artículo del medio que la escribió.",
              "Un processo automatico raccoglie i titoli da Google News e ripubblica il sito. Ogni notizia porta all'articolo del giornale che l'ha scritta.",
            )}
          </li>
          <li>
            <strong className="text-fg">{t("Todo lo demás: a mano.", "Tutto il resto: a mano.")}</strong>{" "}
            {t(
              "Presupuestos de las ciudades, alcaldes, deuda, sueldos, pensiones: los cambiamos cuando la fuente oficial saca el dato nuevo, y lo volvemos a leer en el original antes de publicarlo.",
              "Bilanci delle città, sindaci, debito, stipendi, pensioni: li cambiamo quando la fonte ufficiale pubblica il dato nuovo, e lo rileggiamo sull'originale prima di metterlo online.",
            )}
          </li>
          <li>
            {t(
              "No es tiempo real. Los presupuestos salen una vez al año. Una subida de sueldo llega con el BOE. Por eso cada página dice de cuándo es su dato principal.",
              "Non è tempo reale. I bilanci escono una volta all'anno. Un aumento di stipendio arriva con la legge che lo decide. Per questo ogni pagina dice di quando è il suo dato principale.",
            )}
          </li>
          <li>
            {t(
              "Si el dato nuevo aún no ha salido, lo decimos y te enseñamos solo lo que ya es seguro. Nada de adivinar la cifra antes de tiempo.",
              "Se il dato nuovo non è ancora uscito, lo diciamo e ti mostriamo solo quello che è già certo. Niente cifre indovinate in anticipo.",
            )}
          </li>
        </ul>
      </section>

      <section className={card}>
        <h2 className="text-xl font-semibold">
          {t("Cuando la cuenta es nuestra, lo pone", "Quando il calcolo è nostro, c'è scritto")}
        </h2>
        <p className="mt-3 text-fg/85">
          {t(
            "A veces hacemos una cuenta: el sueldo neto a partir del bruto, el gasto por habitante, el porcentaje del PIB. La fuente pone los números; la cuenta la hacemos nosotros. Por eso al lado pone «cálculo nuestro». Y si la cifra es una previsión de otro, como el PIB que estima la OTAN, pone «estimación».",
            "A volte facciamo un conto: il netto partendo dal lordo, la spesa per abitante, la percentuale del PIL. La fonte mette i numeri; il conto lo facciamo noi. Per questo accanto c'è scritto «calcolo nostro». E se la cifra è una previsione di altri, come il PIL stimato dalla NATO, c'è scritto «stima».",
          )}
        </p>
      </section>

      <section className={card}>
        <h2 className="text-xl font-semibold">{t("No tomamos partido", "Non stiamo con nessuno")}</h2>
        <p className="mt-3 text-fg/85">
          {t(
            "Te damos el número y de dónde sale. No te decimos si está bien o mal, ni a quién votar. Por eso tampoco guardamos el partido de cada alcalde: quien busca un sueldo busca a la persona, no su color.",
            "Ti diamo il numero e da dove viene. Non ti diciamo se è giusto o sbagliato, né chi votare. Per questo non salviamo nemmeno il partito di ogni sindaco: chi cerca uno stipendio cerca la persona, non il colore.",
          )}
        </p>
      </section>

      <section id="errores" className={card}>
        <h2 className="text-xl font-semibold">{t("¿Has visto un error?", "Hai visto un errore?")}</h2>
        <p className="mt-3 text-fg/85">
          {t("Escríbenos a ", "Scrivici a ")}
          <a href={`mailto:${CONTATTO}`} className="underline hover:text-fg">
            {CONTATTO}
          </a>
          {t(
            ". Pon el enlace de la página y, si puedes, la fuente que dice otra cosa. Lo miramos y, si tienes razón, lo corregimos.",
            ". Metti il link della pagina e, se puoi, la fonte che dice un'altra cosa. Lo guardiamo e, se hai ragione, lo correggiamo.",
          )}
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold">{t("Las fuentes, por tema", "Le fonti, per tema")}</h2>
        <p className="mt-2 text-fg/85">
          {t(
            "Estas son las fuentes oficiales que usamos más a menudo. Cada página enlaza además la suya, al lado de la cifra.",
            "Queste sono le fonti ufficiali che usiamo più spesso. Ogni pagina linka anche la sua, accanto alla cifra.",
          )}
        </p>
        <div className="mt-4 space-y-4">
          {gruppi.map((g) => (
            <section key={g.id} className="glass p-5 sm:p-6">
              <h3 className="text-lg font-semibold">{t(g.es, g.it)}</h3>
              <ul className="mt-3 space-y-2 text-sm">
                {g.fonti.map((f) => (
                  <li key={f.url}>
                    <a href={f.url} target="_blank" rel="noopener" className="underline text-fg/85 hover:text-fg break-words">
                      {f.name}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </section>

      <nav className="mt-10 flex flex-wrap gap-3">
        <Link href={t("/", "/italia/")} className={pill}>
          {t("← Volver a los datos", "← Torna ai dati")}
        </Link>
        {it ? (
          <Link href="/metodologia/" hrefLang="es" className={pill}>
            🇪🇸 En español
          </Link>
        ) : (
          <Link href="/come-lavoriamo/" hrefLang="it" className={pill}>
            🇮🇹 In italiano
          </Link>
        )}
      </nav>

      <footer className="mt-16 pt-8 border-t border-[var(--panel-border)] text-sm text-muted">
        <p>
          <span className="neon-text font-semibold">Cuentas Claras</span> · {t("Hecho en Italia", "Made in Italy")} 🇮🇹
        </p>
      </footer>
    </LocaleProvider>
  );
}
