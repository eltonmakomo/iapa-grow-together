import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { CONTENT } from "@/lib/iapa-content";
import { PAGES } from "@/lib/iapa-pages";
import { InquiryForm } from "@/components/iapa/forms";
import { PageHero, Photo, SectionHead, asLang, pageHead } from "@/components/iapa/site";

export const Route = createFileRoute("/$lang/join-us")({
  head: ({ params }) => pageHead(params.lang, "join-us"),
  component: JoinUs,
});

function JoinUs() {
  const lang = asLang(Route.useParams().lang);
  const j = CONTENT[lang].join;
  const p = PAGES[lang].join;
  const c = PAGES[lang].contact;
  return (
    <>
      <PageHero eyebrow={j.eyebrow} title={j.title} lead={p.lead} img="join" />
      <section className="py-16 md:py-24">
        <div className="container-page grid gap-6 lg:grid-cols-2 lg:items-start">
          {([["membership", j.member, "bg-primary text-primary-foreground", true], ["partnership", j.partner, "bg-card", false]] as const).map(([id, card, cls, inverted]) => (
            <div key={id} id={id} className={`curve-card scroll-mt-24 p-7 md:p-9 lg:sticky lg:top-32 ${cls}`}>
              <h2 className="text-3xl font-extrabold">{card.title}</h2>
              <p className="mt-3 text-lg leading-relaxed opacity-90">{card.text}</p>
              <ul className="mt-5 space-y-2">{card.perks.map((x) => <li key={x} className="flex gap-2"><Check className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />{x}</li>)}</ul>
              <div className="mt-7 border-t border-current/15 pt-6">
                <InquiryForm lang={lang} formType={id} defaultSubject={card.subject} inverted={inverted} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-secondary py-16 md:py-24">
        <div className="container-page">
          <SectionHead title={p.oppTitle} />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {([["vacancies", p.vacancies], ["scholarships", p.scholarships]] as const).map(([id, [h, x]]) => <div key={id} id={id} className="curve-card bg-card p-6"><h3 className="text-xl font-extrabold">{h}</h3><p className="mt-2 text-muted-foreground">{x}</p></div>)}
            <div className="curve-card bg-card p-6 text-card-foreground"><p className="leading-relaxed">{p.oppStory}</p></div>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <Photo k="cameroon" lang={lang} ratio="aspect-[4/3]" />
            <Photo k="burkinaMaize" lang={lang} ratio="aspect-[4/3]" />
            <Photo k="civ" lang={lang} ratio="aspect-[4/3]" />
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-page grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-start">
          <div id="faq" className="scroll-mt-24 lg:sticky lg:top-32">
            <SectionHead title={p.faqTitle} />
            <div className="mt-6 divide-y rounded-lg border bg-card">
              {p.faq.map(([q, a]) => (
                <details key={q} className="group p-5">
                  <summary className="cursor-pointer list-none font-bold marker:hidden">
                    <span className="flex items-center justify-between gap-4">{q}<span aria-hidden className="text-xl text-primary transition group-open:rotate-45">+</span></span>
                  </summary>
                  <p className="mt-3 text-muted-foreground">{a}</p>
                </details>
              ))}
            </div>
          </div>
          <div className="curve-card bg-card p-7 lg:sticky lg:top-32">
            <h2 className="text-2xl font-extrabold">{j.contactTitle}</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">{c.lead}</p>
            <Link
              to="/$lang/contact"
              params={{ lang }}
              className="group mt-6 inline-flex items-center gap-2 rounded-full border-2 border-primary bg-background px-6 py-3 font-bold text-primary"
            >
              {c.title}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
