import { ArrowUpRight } from "lucide-react";
import { PhotoSlideshow } from "./training-gallery";
import { getMediaGallery } from "@/lib/iapa-media-gallery";
import { ACTION_UI, type Lang } from "@/lib/iapa-content";
import { ACTION_PHOTOS } from "@/lib/iapa-action";

const defaultSpan = (i: number) =>
  i === 0 ? "col-span-2 row-span-2" : i === 3 ? "col-span-2" : i === 5 ? "md:col-span-3" : "";

export function ActionGallery({
  lang,
  title,
  id,
  headingId,
  photos = ACTION_PHOTOS,
  descriptions,
  positions,
  scales,
  preservePhotos = false,
  spans,
  gallerySlugs,
}: {
  lang: Lang;
  title: string;
  id: string;
  headingId: string;
  photos?: readonly string[];
  descriptions?: readonly string[];
  positions?: readonly string[];
  scales?: readonly number[];
  preservePhotos?: boolean;
  spans?: readonly string[];
  gallerySlugs?: readonly string[];
}) {
  return (
    <section id={id} className="py-16 md:py-24" aria-labelledby={headingId}>
      <div className="container-page">
        <h2 id={headingId} className="section-title mb-8">{title}</h2>
        <ul className="grid auto-rows-[14rem] grid-cols-2 gap-4 md:auto-rows-[16rem] md:grid-cols-4">
          {photos.map((src, i) => {
            const alt = descriptions?.[i] ?? `${ACTION_UI[lang].photo} ${i + 1}`;
            const figure = (
              <figure className="curve-card relative h-full overflow-hidden bg-muted">
                <img
                  src={src}
                  alt={alt}
                  loading="lazy"
                  style={{ ...(positions?.[i] ? { objectPosition: positions[i] } : !preservePhotos && i === 5 ? { objectPosition: "50% 34%" } : {}), ...(scales?.[i] ? { scale: scales[i] } : {}) }}
                  className={preservePhotos ? "h-full w-full object-contain" : `h-full w-full object-cover ${i === 5 ? "" : "object-top"}`}
                />
                {gallerySlugs?.[i] ? (
                  <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/80 via-black/50 to-transparent px-4 pb-3 pt-10 text-sm font-semibold leading-snug text-white">
                    {alt}
                  </figcaption>
                ) : null}
              </figure>
            );
            const slug = gallerySlugs?.[i];
            const gallery = slug ? getMediaGallery(slug) : undefined;
            return (
              <li key={src} className={spans?.[i] ?? defaultSpan(i)}>
                {gallery ? (
                  <PhotoSlideshow
                    lang={lang}
                    item={{ slug: gallery.slug, src, photos: gallery.photos, caption: { en: gallery.en.title, fr: gallery.fr.title } }}
                    trigger={
                      <button
                        type="button"
                        aria-label={`${lang === "en" ? "Open slideshow" : "Ouvrir le diaporama"}: ${alt}`}
                        className="group relative block h-full w-full cursor-pointer text-left transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                      >
                        {figure}
                        <span className="pointer-events-none absolute right-4 top-4 grid size-10 place-items-center rounded-full bg-background text-primary shadow-md motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" aria-hidden="true">
                          <ArrowUpRight className="size-5" />
                        </span>
                      </button>
                    }
                  />
                ) : figure}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
