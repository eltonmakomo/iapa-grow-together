import { createFileRoute } from "@tanstack/react-router";
import { CONTENT } from "@/lib/iapa-content";
import { childLabel } from "@/lib/iapa-nav";
import { PAGES } from "@/lib/iapa-pages";
import { childContent } from "@/lib/iapa-child-content";
import { AfricaImpactMap } from "@/components/iapa/africa-map";
import { OfferGroup, memberOffers, partnerOffers } from "@/components/iapa/offer-cards";
import { FormDialog } from "@/components/iapa/forms";
import { PageHero, ResultsSummary, SectionHead, asLang, pageHead } from "@/components/iapa/site";

export const Route = createFileRoute("/$lang/our-work")({
  head: ({ params }) => pageHead(params.lang, "our-work"),
  component: OurWork,
});

function OurWork() {
  const lang = asLang(Route.useParams().lang);
  const w = CONTENT[lang].work;
  const p = PAGES[lang].work;
  const a = PAGES[lang].arch;
  return (
    <>
      <PageHero eyebrow={w.eyebrow} title={w.title} lead={p.lead} img="cameroon" />
      <section id="what-we-offer" className="bg-card py-16 md:py-24">
        <div className="container-page">
          <SectionHead title={w.valueTitle} lead={p.lead} />
          <div className="mt-10 space-y-12">
            <OfferGroup lang={lang} label={w.partnersLabel} lead={w.partnerValue} items={partnerOffers} colsCls="sm:grid-cols-2 lg:grid-cols-4" />
            <OfferGroup lang={lang} label={w.membersLabel} lead={w.memberValue} items={memberOffers} colsCls="sm:grid-cols-2 lg:grid-cols-3" />
          </div>
        </div>
      </section>
      <section id="impact-map" className="py-16 md:py-24">
        <div className="container-page">
          <SectionHead eyebrow={p.mapTitle} title={childLabel("our-work", "impact-map", lang)} lead={p.mapNote} />
          <AfricaImpactMap lang={lang} />
        </div>
      </section>

      <section id="iapa-in-numbers" className="bg-card py-16 md:py-24">
        <div className="container-page">
          <SectionHead eyebrow={w.resultsTitle} title={childLabel("our-work", "iapa-in-numbers", lang)} lead={w.resultsNote} />
          <div className="mt-8"><ResultsSummary lang={lang} /></div>
        </div>
      </section>

      <section id="testimonials" className="bg-card py-16 md:py-24">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHead title={childLabel("our-work", "testimonials", lang)} lead={childContent("our-work", "testimonials", lang).lead} />
            <FormDialog
              lang={lang}
              formType="testimonial"
              triggerLabel={a.shareCta}
              title={a.shareCta}
              description={a.testimonialsText}
              triggerClassName="inline-flex rounded-full bg-primary px-6 py-3 font-extrabold text-primary-foreground hover:brightness-110"
            />
          </div>
          <p className="mt-8 rounded-lg bg-secondary p-6 text-muted-foreground">{a.testimonialsText}</p>
        </div>
      </section>
    </>
  );
}
