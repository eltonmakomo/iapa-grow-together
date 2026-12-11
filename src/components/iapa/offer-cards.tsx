import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, BadgeCheck, BookOpen, CalendarDays, Compass, GraduationCap, Handshake, Megaphone } from "lucide-react";
import { type Lang } from "@/lib/iapa-content";
import { PAGES } from "@/lib/iapa-pages";
import { WHAT_WE_DO_DETAILS } from "@/lib/iapa-details";

const offerIcons = {
  "strategic-advisory": Compass,
  "curriculum-adaptation": BookOpen,
  "training-at-scale": GraduationCap,
  "events-conferences": CalendarDays,
  "certification-capacity": BadgeCheck,
  "coaching-mentorship": Handshake,
  "visibility-opportunities": Megaphone,
};

const offerHoverTones = {
  "strategic-advisory": "",
  "curriculum-adaptation": "offer-savanna",
  "training-at-scale": "offer-arid",
  "events-conferences": "offer-semiarid",
  "certification-capacity": "offer-arid",
  "coaching-mentorship": "",
  "visibility-opportunities": "offer-semiarid",
} as const;

type OfferItem = (typeof WHAT_WE_DO_DETAILS)[number];

/** The four partner-side and three member-side offers shown on Home. */
export const partnerOffers = WHAT_WE_DO_DETAILS.filter((d) => d.audience === "partner");
export const memberOffers = WHAT_WE_DO_DETAILS.filter((d) => d.audience === "member");

export function OfferCardGrid({ lang, items, colsCls }: { lang: Lang; items: OfferItem[]; colsCls: string }) {
  const p = PAGES[lang];
  return (
    <ul className={`mt-4 grid gap-4 ${colsCls}`}>
      {items.map((item) => {
        const Icon = offerIcons[item.slug as keyof typeof offerIcons] ?? Compass;
        const tone = offerHoverTones[item.slug as keyof typeof offerHoverTones] ?? "";
        return (
          <li key={item.slug}>
            <Link
              to="/$lang/what-we-do/$slug"
              params={{ lang, slug: item.slug }}
              className={`offer-card ${tone} group flex h-full flex-col rounded-lg border border-primary/20 bg-background p-6 text-primary`}
            >
              <div className="mb-6 flex items-start justify-between gap-4">
                <Icon className="h-9 w-9 shrink-0" strokeWidth={1.5} aria-hidden />
                <ArrowUpRight className="h-5 w-5 shrink-0" strokeWidth={1.5} aria-hidden />
              </div>
              <h4 className="text-lg font-extrabold leading-snug">{item[lang].title}</h4>
              <p className="offer-description mt-2.5 flex-1 text-sm leading-relaxed text-muted-foreground">{item[lang].lead}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold">
                {p.readMore} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/** A labelled group of offer cards, with an optional value-proposition line. */
export function OfferGroup({ lang, label, lead, items, colsCls }: { lang: Lang; label: string; lead?: string; items: OfferItem[]; colsCls: string }) {
  return (
    <div>
      <h3 className="eyebrow">{label}</h3>
      {lead && <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-muted-foreground">{lead}</p>}
      <OfferCardGrid lang={lang} items={items} colsCls={colsCls} />
    </div>
  );
}
