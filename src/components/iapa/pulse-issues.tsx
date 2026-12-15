import { BookOpen, Download } from "lucide-react";
import { CONTENT, type Lang } from "@/lib/iapa-content";
import { PULSE } from "@/components/iapa/media";
import { EmblemBackdrop } from "@/components/iapa/site";
import { assetUrl } from "@/lib/asset-url";
import logoEn from "@/assets/logo-en.png.asset.json";
import logoFr from "@/assets/logo-fr.png.asset.json";

function PulseIssueCover({ lang, label }: { lang: Lang; label: string }) {
  return (
    <div
      aria-hidden="true"
      className="relative flex aspect-[3/4] w-36 flex-col items-center justify-between overflow-hidden rounded-lg border border-primary/15 bg-gradient-to-br from-cream via-savanna/75 to-sun/60 p-3.5 text-center shadow-soft sm:w-full"
    >
      <div className="pointer-events-none absolute -left-8 -top-8 h-24 w-24 rounded-full bg-card/70 blur-xl" />
      <EmblemBackdrop className="absolute -bottom-6 -right-5 h-28 w-28 text-primary opacity-[0.09]" />
      <div className="relative flex flex-col items-center gap-1 pt-0.5">
        <span className="text-[9px] font-extrabold uppercase tracking-[0.18em] text-primary">
          IAPA Pulse
        </span>
        <span className="h-0.5 w-6 rounded-full bg-banner-accent/80" />
      </div>
      <div className="relative flex flex-1 items-center justify-center px-1">
        <img
          src={assetUrl((lang === "en" ? logoEn : logoFr).url)}
          alt=""
          loading="lazy"
          className="h-auto w-full max-w-[6.75rem] object-contain drop-shadow-xs"
        />
      </div>
      <span className="relative inline-block max-w-full rounded-full border border-primary/15 bg-card/80 px-2.5 py-1 text-[8.5px] font-bold uppercase leading-tight tracking-wider text-forest/85 backdrop-blur-xs">
        {label}
      </span>
    </div>
  );
}

export function PulseIssuesGrid({ lang }: { lang: Lang }) {
  const h = CONTENT[lang].hub;
  return (
    <ul className="mt-8 grid gap-6 md:grid-cols-2">
      {h.issues.map((is, i) => {
        const pdf = PULSE[is.key];
        return (
          <li key={is.key} className="curve-card flex flex-col overflow-hidden bg-card">
            <div className={`h-2 ${i === 0 ? "bg-arid" : "bg-primary"}`} />
            <div className="grid flex-1 gap-6 p-7 sm:grid-cols-[9rem_1fr]">
              <PulseIssueCover lang={lang} label={is.label} />
              <div className="flex flex-col">
                <p className="eyebrow">{is.label}</p>
                <h3 className="mt-2 text-2xl font-extrabold">{is.title}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{is.text}</p>
                {pdf && (
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a href={pdf} target="_blank" rel="noopener" className="inline-flex w-fit items-center gap-2 rounded-full border-2 border-primary px-5 py-2.5 font-bold text-primary hover:bg-primary hover:text-primary-foreground">
                      <BookOpen className="h-5 w-5" aria-hidden /> {h.read}<span className="sr-only"> — IAPA Pulse {is.label}</span>
                    </a>
                    <a href={pdf} target="_blank" rel="noopener noreferrer" className="inline-flex w-fit items-center gap-2 rounded-full bg-primary px-5 py-2.5 font-bold text-primary-foreground hover:brightness-110">
                      <Download className="h-5 w-5" aria-hidden /> {h.download}<span className="sr-only"> — IAPA Pulse {is.label}</span>
                    </a>
                  </div>
                )}
                <p className="mt-2 text-xs text-muted-foreground">{h.size}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}