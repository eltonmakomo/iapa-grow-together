import { useState, type KeyboardEvent, type ReactElement } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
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
          className="group relative block h-64 w-full overflow-hidden rounded-lg text-left shadow-soft"
          aria-label={`${ui.open}: ${caption}`}
        >
          <img
            src={item.src}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.02]"
          />
          <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-linear-to-t from-banner-night/90 via-banner-night/45 to-transparent px-4 pb-4 pt-12 text-primary-foreground">
            <span className="text-sm font-semibold">{caption}</span>
            <span className="shrink-0 text-xs font-bold underline decoration-primary-foreground/50 underline-offset-4">{ui.view}</span>
          </span>
        </button>}
      </DialogTrigger>
      <DialogContent
        closeLabel={ui.close}
        className="flex h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-6xl flex-col gap-0 overflow-hidden rounded-lg p-0"
        onKeyDown={handleKeyDown}
      >
        <DialogHeader className="shrink-0 border-b px-5 py-4 pr-14 text-left sm:px-6">
          <DialogTitle className="text-xl font-extrabold leading-snug">{caption}</DialogTitle>
          <DialogDescription>{ui.description}</DialogDescription>
        </DialogHeader>
        <div className="min-h-0 flex-1 bg-forest p-3 sm:p-5">
          <img
            key={currentSrc}
            src={currentSrc}
            alt={`${caption} — ${ui.count(index + 1, total)}`}
            className="h-full w-full object-contain"
          />
        </div>
        <div className="flex shrink-0 items-center justify-between gap-3 border-t bg-card px-4 py-3 text-card-foreground sm:px-6">
          <button
            type="button"
            onClick={() => move(-1)}
            className="inline-flex items-center gap-1.5 rounded-full border px-3 py-2 text-sm font-bold transition-colors hover:bg-secondary sm:px-4"
            aria-label={ui.previous}
          >
            <ChevronLeft className="h-5 w-5" aria-hidden />
            <span className="hidden sm:inline">{ui.previous}</span>
          </button>
          <p className="text-center text-sm font-semibold" aria-live="polite" aria-atomic="true">
            {ui.count(index + 1, total)}
          </p>
          <button
            type="button"
            onClick={() => move(1)}
            className="inline-flex items-center gap-1.5 rounded-full border px-3 py-2 text-sm font-bold transition-colors hover:bg-secondary sm:px-4"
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
