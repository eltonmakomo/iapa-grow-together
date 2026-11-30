import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { CONTACT, CONTENT } from "@/lib/iapa-content";
import { PAGES } from "@/lib/iapa-pages";
import { InquiryForm } from "@/components/iapa/forms";
import { bannerSpec } from "@/components/iapa/media";
import { PageHero, SectionHead, asLang } from "@/components/iapa/site";

export const Route = createFileRoute("/$lang/contact")({
  head: ({ params }) => {
    const lang = asLang(params.lang);
    const c = PAGES[lang].contact;
    const hero = bannerSpec("policyDialogue").src;
    return {
      meta: [
        { title: c.metaTitle },
        { name: "description", content: c.metaDescription },
        { property: "og:title", content: c.metaTitle },
        { property: "og:description", content: c.metaDescription },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        { property: "og:image", content: hero },
        { name: "twitter:image", content: hero },
      ],
    };
  },
  component: ContactPage,
});

function ContactPage() {
  const lang = asLang(Route.useParams().lang);
  const j = CONTENT[lang].join;
  const p = PAGES[lang];
  const c = p.contact;

  return (
    <>
      <PageHero eyebrow={p.footer.contact} title={c.title} lead={c.lead} img="policyDialogue" />

      <section className="py-16 md:py-24">
        <div className="container-page grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-start">
          <div className="lg:sticky lg:top-32">
            <SectionHead title={j.contactTitle} lead={c.formLead} />
            <div className="curve-card mt-6 bg-card p-7">
              <InquiryForm lang={lang} formType="contact" />
            </div>
          </div>

          <div className="grid gap-6 lg:sticky lg:top-32">
            <div className="curve-card bg-card p-7">
              <h2 className="text-xl font-extrabold">{c.detailsTitle}</h2>
              <dl className="mt-5 grid gap-6 sm:grid-cols-2">
                <div>
                  <dt className="flex items-center gap-2 text-sm font-bold text-primary">
                    <Mail className="h-4 w-4" aria-hidden />
                    {j.email}
                  </dt>
                  <dd className="mt-1 text-sm [overflow-wrap:anywhere]">
                    <a className="font-semibold underline underline-offset-4" href={`mailto:${CONTACT.email}`}>
                      {CONTACT.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="flex items-center gap-2 text-sm font-bold text-primary">
                    <Phone className="h-4 w-4" aria-hidden />
                    {j.phone}
                  </dt>
                  <dd className="mt-1 space-y-1">
                    {CONTACT.phones.map((ph, i) => (
                      <a key={ph} className="block font-semibold underline underline-offset-4" href={`tel:${CONTACT.phoneHrefs[i]}`}>
                        {ph}
                      </a>
                    ))}
                  </dd>
                </div>
                <div>
                  <dt className="flex items-center gap-2 text-sm font-bold text-primary">
                    <MessageCircle className="h-4 w-4" aria-hidden />
                    {j.whatsapp}
                  </dt>
                  <dd className="mt-1 space-y-1">
                    {CONTACT.phones.map((ph, i) => (
                      <a
                        key={ph}
                        className="block font-semibold underline underline-offset-4"
                        href={`https://wa.me/${CONTACT.whatsapp[i]}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {ph}
                      </a>
                    ))}
                  </dd>
                </div>
                <div>
                  <dt className="flex items-center gap-2 text-sm font-bold text-primary">
                    <MapPin className="h-4 w-4" aria-hidden />
                    {j.hq}
                  </dt>
                  <dd className="mt-1 font-semibold">{CONTACT.address}</dd>
                </div>
              </dl>
            </div>

            <div className="curve-card bg-primary p-7 text-primary-foreground">
              <h2 className="text-xl font-extrabold">{c.joinCtaTitle}</h2>
              <p className="mt-2 leading-relaxed opacity-90">{c.joinCtaText}</p>
              <Link
                to="/$lang/join-us"
                params={{ lang }}
                className="group mt-5 inline-flex items-center gap-2 rounded-full border-2 border-forest-foreground px-5 py-2.5 font-bold text-forest-foreground"
              >
                {c.joinCtaButton}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
