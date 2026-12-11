import { createFileRoute } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import { childLabel } from "@/lib/iapa-nav";
import { CONTACT, CONTENT } from "@/lib/iapa-content";
import { PAGES } from "@/lib/iapa-pages";
import { AboutIapaSections } from "@/components/iapa/about-sections";
import { PageHero, Photo, SectionHead, asLang, pageHead } from "@/components/iapa/site";
import { PartnersContent } from "@/components/iapa/partner-logos";
import { ProfileGrid } from "@/components/iapa/profile-grid";
import { STRUCTURE_CHARTS } from "@/components/iapa/media";
import { childContent } from "@/lib/iapa-child-content";

export const Route = createFileRoute("/$lang/who-we-are")({
  head: ({ params }) => pageHead(params.lang, "who-we-are"),
  component: WhoWeAre,
});

function WhoWeAre() {
  const lang = asLang(Route.useParams().lang);
  const t = CONTENT[lang].who;
  const p = PAGES[lang].who;
  const p2 = PAGES[lang];
  const a = p2.arch;
  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.title} lead={p.lead} img="who-we-are" />

      <AboutIapaSections lang={lang} showSectionHeading />

      <section id="managing-board" className="bg-secondary py-16 md:py-24">
        <div className="container-page">
          <SectionHead eyebrow={p.govTitle} title={childLabel("who-we-are", "managing-board", lang)} lead={p.govText} />
          <div className="mt-10">
            <h3 className="text-2xl font-extrabold">{p.opsStructureTitle}</h3>
            <p className="mt-2 text-muted-foreground">{p.opsStructureLead}</p>
            <figure className="mt-5 overflow-hidden rounded-lg border bg-card p-3 shadow-soft sm:p-5">
              <img src={STRUCTURE_CHARTS.operational} alt={`${p.opsStructureTitle} — ${p.opsStructureLead}`} loading="lazy" className="block h-auto w-full rounded-lg" />
            </figure>
          </div>
          <div className="mt-14">
            <h3 className="text-2xl font-extrabold">{p.orgStructureTitle}</h3>
            <p className="mt-2 text-muted-foreground">{p.orgStructureLead}</p>
            <figure className="mt-5 overflow-hidden rounded-lg border bg-card p-3 shadow-soft sm:p-5">
              <img src={STRUCTURE_CHARTS.organizational} alt={`${p.orgStructureTitle} — ${p.orgStructureLead}`} loading="lazy" className="block h-auto w-full rounded-lg" />
            </figure>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            <Photo k="ghana" lang={lang} ratio="aspect-[16/9]" />
            <Photo k="evaluation" lang={lang} ratio="aspect-[16/9]" />
          </div>
        </div>
      </section>

      <section id="leadership" className="py-16 md:py-24">
        <div className="container-page">
          <SectionHead title={childLabel("who-we-are", "leadership", lang)} lead={a.leadershipText} />
          <ProfileGrid lang={lang} items={childContent("who-we-are", "leadership", lang).samples ?? []} />
        </div>
      </section>

      <section id="iapa-team" className="bg-card py-16 md:py-24">
        <div className="container-page">
          <SectionHead title={childLabel("who-we-are", "iapa-team", lang)} lead={childContent("who-we-are", "iapa-team", lang).lead} />
          <ProfileGrid lang={lang} items={childContent("who-we-are", "iapa-team", lang).samples ?? []} />
        </div>
      </section>

      <section id="partners" className="py-16 md:py-24">
        <div className="container-page">
          <SectionHead title={childLabel("who-we-are", "partners", lang)} />
          <div className="mt-8"><PartnersContent lang={lang} /></div>
        </div>
      </section>

      <section id="offices" className="bg-card py-16 md:py-24">
        <div className="container-page">
          <SectionHead title={childLabel("who-we-are", "offices", lang)} />
          <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-start">
            <div className="curve-card bg-primary p-6 text-primary-foreground lg:sticky lg:top-32">
              <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider"><MapPin className="h-4 w-4" aria-hidden />{p.hq}</p>
              <p className="mt-2 text-xl font-extrabold">{CONTACT.address}</p>
            </div>
            <div>
              <h3 className="text-xl font-extrabold">{t.regionsTitle}</h3>
              <ul className="mt-3 divide-y">
                {t.regions.map(([r, c], i) => (
                  <li key={r} className="flex gap-4 py-3">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-sun text-sm font-bold text-accent-foreground">{i + 1}</span>
                    <div className="min-w-0"><p className="font-bold">{r}</p><p className="text-sm text-muted-foreground">{c}</p></div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
