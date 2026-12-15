import { useState, type KeyboardEvent, type ReactElement } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import type { Lang } from "@/lib/iapa-content";
import { TRAINING_GALLERY_TITLE } from "@/lib/iapa-photos";
import { TRAINING_PHOTOS, type TrainingPhoto } from "@/lib/iapa-training-photos";

const UI = {
  en: {
    open: "Open slideshow",
    view: "View photos",
    description: "Photo slideshow",
    previous: "Previous photo",
    next: "Next photo",
    close: "Close slideshow",
    count: (current: number, total: number) => `Photo ${current} of ${total}`,
  },
  fr: {
    open: "Ouvrir le diaporama",
    view: "Voir les photos",
    description: "Diaporama photo",
    previous: "Photo précédente",
    next: "Photo suivante",
    close: "Fermer le diaporama",
    count: (current: number, total: number) => `Photo ${current} sur ${total}`,
  },
} as const;

export function PhotoSlideshow({ item, lang, trigger }: { item: TrainingPhoto; lang: Lang; trigger?: ReactElement }) {
  const ui = UI[lang];
  const [index, setIndex] = useState(0);
  const caption = item.caption[lang];
  const total = item.photos.length;
  const currentSrc = item.photos[index] ?? item.src;

  const move = (direction: number) => {
    setIndex((current) => (current + direction + total) % total);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      move(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      move(1);
    }
  };

  return (
    <Dialog onOpenChange={(open) => { if (open) setIndex(0); }}>
      <DialogTrigger asChild>
        {trigger ?? <button
          type="button"
          className="group relative block h-64 w-full cursor-pointer overflow-hidden rounded-lg text-left shadow-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          aria-label={`${ui.open}: ${caption}`}
        >
          <img
            src={item.src}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.02]"
          />
          <span className="pointer-events-none absolute right-4 top-4 grid size-10 place-items-center rounded-full bg-background text-primary shadow-md motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" aria-hidden="true">
            <ArrowUpRight className="size-5" />
          </span>
          <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-linear-to-t from-banner-night/90 via-banner-night/45 to-transparent px-4 pb-4 pt-12 text-primary-foreground">
            <span className="text-sm font-semibold">{caption}</span>
            <span className="shrink-0 text-xs font-bold underline decoration-primary-foreground/50 underline-offset-4">{ui.view}</span>
          </span>
        </button>}
      </DialogTrigger>
      <DialogContent
        closeLabel={ui.close}
        className="flex max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-4xl flex-col gap-0 overflow-hidden rounded-2xl border-border/60 p-0 shadow-2xl [&>button]:grid [&>button]:size-8 [&>button]:place-items-center [&>button]:rounded-full [&>button]:bg-secondary [&>button]:text-secondary-foreground"
        onKeyDown={handleKeyDown}
      >
        <DialogHeader className="shrink-0 px-5 py-5 pr-16 text-left sm:px-7">
          <DialogDescription className="text-xs font-bold uppercase tracking-widest text-primary">{ui.description}</DialogDescription>
          <DialogTitle className="text-lg font-extrabold leading-snug sm:text-xl">{caption}</DialogTitle>
        </DialogHeader>
        <div className="flex h-[min(38dvh,20rem)] min-h-0 shrink items-center justify-center border-y border-border/60 bg-muted/50 p-3 sm:h-[min(56dvh,32rem)] sm:p-6">
          <img
            key={currentSrc}
            src={currentSrc}
            alt={`${caption} — ${ui.count(index + 1, total)}`}
            className="max-h-full max-w-full rounded-lg object-contain shadow-soft"
          />
        </div>
        <div className="flex shrink-0 items-center justify-between gap-3 bg-background px-4 py-4 text-foreground sm:px-7">
          <button
            type="button"
            onClick={() => move(-1)}
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-2.5 text-sm font-semibold transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:px-4"
            aria-label={ui.previous}
          >
            <ChevronLeft className="h-5 w-5" aria-hidden />
            <span className="hidden sm:inline">{ui.previous}</span>
          </button>
          <p className="rounded-full bg-secondary px-3 py-1.5 text-center text-xs font-semibold text-secondary-foreground" aria-live="polite" aria-atomic="true">
            {ui.count(index + 1, total)}
          </p>
          <button
            type="button"
            onClick={() => move(1)}
            className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:px-4"
            aria-label={ui.next}
          >
            <span className="hidden sm:inline">{ui.next}</span>
            <ChevronRight className="h-5 w-5" aria-hidden />
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function TrainingGallery({ lang }: { lang: Lang }) {
  return (
    <div>
      <h2 className="section-title mb-8">{TRAINING_GALLERY_TITLE[lang]}</h2>
      <ul className="grid gap-4 md:grid-cols-3">
        {TRAINING_PHOTOS.map((item) => (
          <li key={item.slug}>
            <PhotoSlideshow item={item} lang={lang} />
          </li>
        ))}
      </ul>
    </div>
  );
}
