import { Link } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Award,
  Building2,
  Compass,
  Globe,
  Globe2,
  Handshake,
  MapPin,
  Sprout,
  Target,
  TrendingUp,
  UserPlus,
  Users,
} from "lucide-react";
import { CONTENT, type Lang } from "@/lib/iapa-content";
import { CountUp } from "@/components/iapa/motion";
import { Arc, EmblemBackdrop, SectionHead } from "@/components/iapa/site";

const UI = {
  en: {
    jumpLabel: "On this page",
    sharedNote: "Results of the agribusiness approaches implemented by IAPA members under the ABF-GIZ programme.",
    satisfactionLabel: "Beneficiary satisfaction",
    targetTag: "Target",
    horizonBadge: "2026 → 2030 Horizon",
    mapEyebrow: "Continental footprint",
    mapTeaser: "Focal points in 20+ countries across 5 African regions",
    mapCta: "Explore the impact map",
    ctaEyebrow: "2030 Ambition",
    ctaTitle: "Help us reach our 2030 targets",
    partnerCta: "Partner with us",
  },
  fr: {
    jumpLabel: "Sur cette page",
    sharedNote: "Résultats des approches entrepreneuriales agricoles mises en œuvre par les membres de l'IAPA dans le cadre du programme ABF-GIZ.",
    satisfactionLabel: "Satisfaction des bénéficiaires",
    targetTag: "Objectif",
    horizonBadge: "Horizon 2026 → 2030",
    mapEyebrow: "Présence continentale",
    mapTeaser: "Des points focaux dans plus de 20 pays à travers 5 régions africaines",
    mapCta: "Explorer la carte d'impact",
    ctaEyebrow: "Ambition 2030",
    ctaTitle: "Aidez-nous à atteindre nos objectifs 2030",
    partnerCta: "Devenir partenaire",
  },
} as const;

const OWN_ICONS = [Globe2, Compass, Award, Users] as const;
const SHARED_ICONS = [Sprout, Building2, TrendingUp, Handshake] as const;
const TARGET_ICONS = [Handshake, Award, Building2, UserPlus, Globe, Sprout] as const;

export function IapaInNumbersLanding({ lang }: { lang: Lang }) {
  const w = CONTENT[lang].work;
  const regions = CONTENT[lang].who.regions;
  const ui = UI[lang];

  const jumpLinks = [
    { id: "iapa-today", num: "01", label: w.own.label },
    { id: "shared-results", num: "02", label: w.shared.label },
    { id: "targets-2030", num: "03", label: w.targets.label },
  ];

  return (
    <>
      <nav aria-label={ui.jumpLabel} className="border-b bg-card">
        <div className="container-page flex flex-wrap items-center justify-between gap-4 py-4">
          <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-muted-foreground">
            {ui.jumpLabel}
          </span>
          <div className="flex flex-wrap gap-2">
            {jumpLinks.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="group inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-1.5 text-sm font-semibold text-foreground transition hover:border-primary hover:bg-secondary hover:text-primary"
              >
                <span className="text-xs font-extrabold text-primary">{item.num}</span>
                <span>{item.label}</span>
                <ArrowDown className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-y-0.5" aria-hidden />
              </a>
            ))}
          </div>
        </div>
      </nav>

      <section id="iapa-today" className="py-16 md:py-24">
        <div className="container-page">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHead eyebrow={w.own.tag} title={w.own.label} />
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-savanna px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-secondary-foreground">
              01 · {w.own.tag}
            </span>
          </div>

          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {w.ownStats.map(([n, d], i) => {
              const Icon = OWN_ICONS[i] ?? Globe2;
              return (
                <li
                  key={d}
                  className="curve-card relative flex flex-col justify-between overflow-hidden border border-primary/15 bg-card p-6 transition hover:-translate-y-1 hover:border-primary/40"
                >
                  <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary via-savanna to-sun" />
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="grid h-11 w-11 place-items-center rounded-2xl bg-secondary text-primary">
                        <Icon className="h-5 w-5" aria-hidden />
                      </span>
                      <span className="text-xs font-extrabold tracking-widest text-muted-foreground/70">
                        0{i + 1}
                      </span>
                    </div>
                    <p className="mt-6 text-4xl font-extrabold tracking-tight text-primary md:text-5xl">
                      <CountUp value={n ?? ""} />
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{d}</p>
                  </div>
                  <span className="mt-6 inline-block w-fit rounded-full bg-secondary px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-secondary-foreground">
                    {w.own.tag}
                  </span>
                </li>
              );
            })}
          </ul>

          <div className="mt-8 rounded-lg border bg-card/70 p-5 md:p-6">
            <div className="flex flex-wrap gap-2.5">
              {regions.map(([region, countries], idx) => (
                <div
                  key={region}
                  className="flex min-w-[12rem] flex-1 items-start gap-3 rounded-xl border border-border/70 bg-background px-4 py-3"
                >
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-sun text-xs font-extrabold text-accent-foreground">
                    {idx + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-extrabold leading-snug text-foreground">{region}</p>
                    <p className="mt-0.5 text-xs leading-snug text-muted-foreground">{countries}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="shared-results" className="relative overflow-hidden bg-forest text-forest-foreground">
        <Arc className="-mt-px rotate-180 text-background" />
        <EmblemBackdrop className="absolute -right-12 top-16 h-80 w-80 text-forest-foreground opacity-[0.05]" />
        <div className="container-page relative py-14 md:py-20">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHead light eyebrow={w.shared.tag} title={w.shared.label} />
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-forest-foreground/25 bg-forest-foreground/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-sun">
              02 · {w.shared.tag}
            </span>
          </div>

          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {w.sharedStats.map(([n, d], i) => {
              const Icon = SHARED_ICONS[i] ?? Sprout;
              const isPct = (n ?? "").includes("85");
              return (
                <li
                  key={d}
                  className="curve-card flex flex-col justify-between border border-forest-foreground/15 bg-forest-foreground/[0.07] p-6 backdrop-blur-sm transition hover:-translate-y-1 hover:border-banner-sun/50"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="grid h-11 w-11 place-items-center rounded-2xl bg-forest-foreground/12 text-sun">
                        <Icon className="h-5 w-5" aria-hidden />
                      </span>
                      <span className="text-xs font-extrabold tracking-widest text-forest-foreground/50">
                        0{i + 1}
                      </span>
                    </div>
                    <p className="mt-6 text-4xl font-extrabold tracking-tight text-banner-sun md:text-5xl">
                      <CountUp value={n ?? ""} />
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-forest-foreground/90">{d}</p>
                    {isPct && (
                      <div className="mt-4" aria-label={`${ui.satisfactionLabel}: 85%`}>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-forest-foreground/15">
                          <div className="h-full w-[85%] rounded-full bg-banner-sun" />
                        </div>
                      </div>
                    )}
                  </div>
                  <span className="mt-6 inline-block w-fit rounded-full bg-forest-foreground/12 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-sun">
                    {w.shared.tag}
                  </span>
                </li>
              );
            })}
          </ul>

          <p className="mt-8 max-w-3xl border-l-2 border-banner-sun pl-4 text-sm leading-relaxed text-forest-foreground/85">
            {ui.sharedNote}
          </p>
        </div>
        <Arc className="-mb-px text-background" />
      </section>

      <section id="targets-2030" className="py-16 md:py-24">
        <div className="container-page">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHead eyebrow={w.targets.tag} title={w.targets.label} />
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-arid-ink/30 bg-cream px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-arid-ink">
              <Target className="h-3.5 w-3.5" aria-hidden />
              {ui.horizonBadge}
            </span>
          </div>

          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {w.targetStats.map(([n, d], i) => {
              const Icon = TARGET_ICONS[i] ?? Target;
              return (
                <li
                  key={d}
                  className="curve-card group flex flex-col justify-between border-2 border-dashed border-arid-ink/35 bg-transparent p-6 shadow-none transition hover:border-primary/60 hover:bg-cream/60"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="grid h-10 w-10 place-items-center rounded-xl border border-arid-ink/30 text-arid-ink transition group-hover:border-primary/50 group-hover:text-primary">
                        <Icon className="h-5 w-5" aria-hidden />
                      </span>
                      <span className="rounded-full border border-arid-ink/35 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-arid-ink">
                        {ui.targetTag}
                      </span>
                    </div>
                    <p className="mt-6 text-4xl font-extrabold tracking-tight text-arid-ink md:text-5xl">
                      <CountUp value={n ?? ""} />
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{d}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="border-y bg-card py-14 md:py-16">
        <div className="container-page flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="eyebrow">{ui.mapEyebrow}</p>
            <p className="mt-2 text-xl font-extrabold leading-snug text-foreground md:text-2xl">
              {ui.mapTeaser}
            </p>
          </div>
          <Link
            to="/$lang/our-work"
            params={{ lang }}
            hash="impact-map"
            className="group inline-flex shrink-0 items-center gap-2 rounded-full border-2 border-primary bg-background px-6 py-3 font-bold text-primary"
          >
            <MapPin className="h-4 w-4" aria-hidden />
            {ui.mapCta}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container-page">
          <div className="curve-card relative flex flex-col gap-6 overflow-hidden bg-primary p-8 text-primary-foreground md:flex-row md:items-center md:justify-between md:p-12">
            <EmblemBackdrop className="absolute -bottom-14 -right-6 h-64 w-64 text-primary-foreground opacity-[0.1]" />
            <div className="relative">
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-sun">
                {ui.ctaEyebrow}
              </p>
              <h2 className="mt-2 text-3xl font-extrabold">{ui.ctaTitle}</h2>
            </div>
            <div className="relative flex flex-wrap gap-3">
              <Link
                to="/$lang/join-us"
                params={{ lang }}
                hash="partnership"
                className="group inline-flex items-center gap-2 rounded-full border-2 border-forest-foreground px-6 py-3 font-bold text-forest-foreground"
              >
                {ui.partnerCta}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </Link>
              <Link
                to="/$lang/join-us"
                params={{ lang }}
                hash="membership"
                className="group inline-flex items-center gap-2 rounded-full bg-sun px-6 py-3 font-bold text-accent-foreground"
              >
                {CONTENT[lang].hero.join}
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
