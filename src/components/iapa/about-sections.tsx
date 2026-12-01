import { CONTENT, type Lang } from "@/lib/iapa-content";
import { childLabel } from "@/lib/iapa-nav";
import { PAGES } from "@/lib/iapa-pages";
import { Photo, SectionHead } from "@/components/iapa/site";

/** Shared About IAPA sections rendered on both /who-we-are and /who-we-are/about so both pages stay identical. */
export function AboutIapaSections({ lang, showSectionHeading = false }: { lang: Lang; showSectionHeading?: boolean }) {
  const t = CONTENT[lang].who;
  const p = PAGES[lang].who;
  const p2 = PAGES[lang];

  return (
    <>
      <section id="about" className="py-16 md:py-24">
        {showSectionHeading && (
          <div className="container-page">
            <SectionHead eyebrow={p2.nav["who-we-are"]} title={childLabel("who-we-are", "about", lang)} />
          </div>
        )}
        <div className={`container-page grid gap-12 lg:grid-cols-2 lg:items-start ${showSectionHeading ? "mt-10" : ""}`}>
          <div className="lg:sticky lg:top-32">
            <SectionHead title={p.whyTitle} />
            {[...p.why, ...t.body].map((text) => (
              <p key={text} className="mt-5 text-lg leading-relaxed text-muted-foreground">{text}</p>
            ))}
          </div>
          <div className="grid gap-4 lg:sticky lg:top-32">
            {[[t.vision, t.visionText], [t.mission, t.missionText], [p.motto, CONTENT[lang].footer.motto]].map(([h, d]) => (
              <div key={h} className="rounded-lg border-l-4 border-sun bg-card p-6 shadow-soft">
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-primary">{h}</h3>
                <p className="mt-2 text-lg leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-card py-16 md:py-24">
        <div className="container-page">
          <SectionHead eyebrow={t.pillarsEyebrow} title={t.pillarsTitle} />
          <ol className="mt-8 grid gap-5 md:grid-cols-3">
            {t.pillars.map(([h, d], i) => (
              <li key={h} className="curve-card relative overflow-hidden bg-background p-7">
                <span className="relative text-5xl font-extrabold text-primary">{i + 1}</span>
                <h3 className="relative mt-3 text-xl font-extrabold">{h}</h3>
                <p className="relative mt-3 leading-relaxed text-muted-foreground">{d}</p>
              </li>
            ))}
          </ol>
          <h3 className="mt-14 text-2xl font-extrabold">{t.valuesTitle}</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {t.values.map((v) => (
              <li key={v} className="rounded-full border border-border px-4 py-1.5 font-semibold">{v}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-page">
          <SectionHead title={p.timelineTitle} />
          <div className="mt-8 grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-start">
            <ol className="border-l-4 border-border pl-6 md:pl-10 lg:sticky lg:top-32">
              {p.timeline.map(([d, x]) => (
                <li key={d} className="relative pb-8 last:pb-0">
                  <span aria-hidden className="absolute -left-[2.05rem] top-1 h-5 w-5 rounded-full border-4 border-background bg-primary md:-left-[3.05rem]" />
                  <p className="eyebrow">{d}</p>
                  <p className="mt-1 text-lg font-semibold">{x}</p>
                </li>
              ))}
            </ol>
            <div className="grid gap-4 lg:sticky lg:top-32">
              <Photo k="kenya" lang={lang} ratio="aspect-[16/10]" />
              <Photo k="signing" lang={lang} ratio="aspect-[16/10]" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
