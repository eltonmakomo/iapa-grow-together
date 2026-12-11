import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { getMediaGallery } from "@/lib/iapa-media-gallery";
import { asLang } from "@/components/iapa/site";

// The file name must not start with "$lang.media", or the Media page becomes this
// route's parent and its body would render instead of the gallery.
export const Route = createFileRoute("/$lang/media-gallery/$galleryId")({
  beforeLoad: ({ params }) => {
    if (!getMediaGallery(params.galleryId)) throw notFound();
  },
  head: ({ params }) => {
    const lang = asLang(params.lang);
    const gallery = getMediaGallery(params.galleryId);
    if (!gallery) return { meta: [{ title: "IAPA" }, { name: "robots", content: "noindex" }] };
    const title = `${gallery[lang].title} — IAPA`;
    const summary = lang === "fr"
      ? "Une photographie de la collection « L’IAPA en images »."
      : "One photograph from the IAPA in pictures collection.";
    return {
      meta: [
        { title },
        { name: "description", content: summary },
        { property: "og:title", content: title },
        { property: "og:description", content: summary },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        { property: "og:image", content: gallery.photo },
        { name: "twitter:image", content: gallery.photo },
      ],
    };
  },
  component: MediaGalleryPage,
});

function MediaGalleryPage() {
  const { lang: rawLang, galleryId } = Route.useParams();
  const lang = asLang(rawLang);
  const gallery = getMediaGallery(galleryId)!;
  const copy = gallery[lang];
  const ui = lang === "fr"
    ? { back: "Retour à la page Média", eyebrow: "L’IAPA en images" }
    : { back: "Back to Media", eyebrow: "IAPA in pictures" };

  return (
    <section className="pb-16 md:pb-24" style={{ paddingTop: 168 }}>
      <div className="container-page max-w-5xl">
        <Link to="/$lang/media" params={{ lang }} className="inline-flex items-center gap-2 font-bold text-primary hover:underline">
          <ArrowLeft className="h-4 w-4" aria-hidden /> {ui.back}
        </Link>
        <p className="eyebrow mt-8">{ui.eyebrow}</p>
        <h1 className="section-title mt-3">{copy.title}</h1>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {gallery.photos.map((src, i) => (
            <li key={src} className={i === 0 ? "sm:col-span-2" : ""}>
              <figure className="curve-card overflow-hidden bg-muted">
                <img src={src} alt={`${copy.title} — ${i + 1}/${gallery.photos.length}`} loading={i < 2 ? "eager" : "lazy"} className={i === 0 ? "h-auto w-full" : "aspect-[4/3] w-full object-cover"} />
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
