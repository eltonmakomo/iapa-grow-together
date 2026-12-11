import { ACTION_UI, type Lang } from "@/lib/iapa-content";
import { ACTION_PHOTOS } from "@/lib/iapa-action";

export function ActionGallery({ lang, title, id, headingId, photos = ACTION_PHOTOS, descriptions, positions, scales, preservePhotos = false }: { lang: Lang; title: string; id: string; headingId: string; photos?: readonly string[]; descriptions?: readonly string[]; positions?: readonly string[]; scales?: readonly number[]; preservePhotos?: boolean }) {
  return (
    <section id={id} className="py-16 md:py-24" aria-labelledby={headingId}>
      <div className="container-page">
        <h2 id={headingId} className="section-title mb-8">{title}</h2>
        <ul className="grid auto-rows-[14rem] grid-cols-2 gap-4 md:auto-rows-[16rem] md:grid-cols-4">
          {photos.map((src, i) => (
            <li key={src} className={i === 0 ? "col-span-2 row-span-2" : i === 3 ? "col-span-2" : i === 5 ? "md:col-span-3" : ""}>
              <figure className="curve-card h-full overflow-hidden bg-muted">
                <img
                  src={src}
                  alt={descriptions?.[i] ?? `${ACTION_UI[lang].photo} ${i + 1}`}
                  loading="lazy"
                  style={{ ...(positions?.[i] ? { objectPosition: positions[i] } : !preservePhotos && i === 5 ? { objectPosition: "50% 34%" } : {}), ...(scales?.[i] ? { scale: scales[i] } : {}) }}
                  className={preservePhotos ? "h-full w-full object-contain" : `h-full w-full object-cover ${i === 5 ? "" : "object-top"}`}
                />
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}