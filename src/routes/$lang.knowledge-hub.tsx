import { createFileRoute } from "@tanstack/react-router";
import { CONTENT } from "@/lib/iapa-content";
import { PAGES } from "@/lib/iapa-pages";
import { childLabel } from "@/lib/iapa-nav";
import { KeyDocuments } from "@/components/iapa/key-documents";
import { PulseIssuesGrid } from "@/components/iapa/pulse-issues";
import { PageHero, SectionHead, asLang, pageHead } from "@/components/iapa/site";

export const Route = createFileRoute("/$lang/knowledge-hub")({
  head: ({ params }) => pageHead(params.lang, "knowledge-hub"),
  component: Hub,
});

function Hub() {
  const lang = asLang(Route.useParams().lang);
  const h = CONTENT[lang].hub;
  const p = PAGES[lang].hub;
  return (
    <>
      <PageHero eyebrow={h.eyebrow} title={h.title} lead={p.lead} img="morocco" />
      <section id="newsletters" className="py-16 md:py-24">
        <div className="container-page">
          <SectionHead eyebrow={h.title} title={childLabel("knowledge-hub", "newsletters", lang)} lead={h.lead} />
          <PulseIssuesGrid lang={lang} />
        </div>
      </section>
      <section id="key-documents" className="bg-card py-16 md:py-24">
        <div className="container-page">
          <SectionHead title={childLabel("knowledge-hub", "key-documents", lang)} />
          <KeyDocuments lang={lang} showHeading={false} />
        </div>
      </section>
    </>
  );
}
