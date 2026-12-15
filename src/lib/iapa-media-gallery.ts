import { assetUrl } from "@/lib/asset-url";
import masterTrainersConference from "@/assets/media-gallery/master-trainers-conference-johannesburg.webp.asset.json";
import ruralDevelopmentGroup from "@/assets/media-gallery/rural-development-support-project-group-cropped.webp.asset.json";
import internationalJury from "@/assets/media-gallery/international-jury-agribusiness-projects.webp.asset.json";
import strategicWorkshopKenya from "@/assets/media-gallery/strategic-workshop-kenya.webp.asset.json";
import strategicWeekAgmGhana from "@/assets/media-gallery/strategic-week-agm-ghana.webp.asset.json";
import fbsExercise from "@/assets/training/fbs/practical-exercise.png.asset.json";
import fbsFacilitator from "@/assets/training/fbs/facilitator.png.asset.json";

type Pointer = { url: string };
const POINTERS = import.meta.glob<Pointer>("@/assets/media-gallery/*/*.webp.asset.json", { eager: true, import: "default" });
/** Every photo supplied for a gallery, in file order, from its slug-named folder. */
const galleryPhotos = (slug: string) =>
  Object.keys(POINTERS)
    .filter((key) => key.includes(`/media-gallery/${slug}/`))
    .sort()
    .map((key) => assetUrl(POINTERS[key]?.url ?? ""));

/** One entry per supplied photograph; each card on the Media page opens its own gallery. */
export type MediaGallery = {
  slug: string;
  photo: string;
  photos: readonly string[];
  en: { title: string };
  fr: { title: string };
};

export const MEDIA_GALLERIES: readonly MediaGallery[] = [
  {
    slug: "master-trainers-conference-johannesburg",
    photo: assetUrl(masterTrainersConference.url),
    photos: galleryPhotos("master-trainers-conference-johannesburg"),
    en: { title: "1st Master Trainers Conference, Johannesburg (September 2024)" },
    fr: { title: "1re Conférence des Maîtres Formateurs, Johannesburg (septembre 2024)" },
  },
  {
    slug: "rural-development-support-project-group",
    photo: assetUrl(ruralDevelopmentGroup.url),
    photos: galleryPhotos("rural-development-support-project-group"),
    en: { title: "Diverses Images" },
    fr: { title: "Diverses Images" },
  },
  {
    slug: "international-jury-agribusiness-projects",
    photo: assetUrl(internationalJury.url),
    photos: galleryPhotos("international-jury-agribusiness-projects"),
    en: { title: "IAPA on the international jury for viable agribusiness project ideas (November 2026)" },
    fr: { title: "L’IAPA au jury international de sélection d’idées de projets agribusiness viables (novembre 2026)" },
  },
  {
    slug: "strategic-workshop-kenya",
    photo: assetUrl(strategicWorkshopKenya.url),
    photos: galleryPhotos("strategic-workshop-kenya"),
    en: { title: "IAPA strategic workshop, Kenya (May 2026)" },
    fr: { title: "Atelier stratégique de l’IAPA, Kenya (mai 2026)" },
  },
  {
    slug: "strategic-week-agm-ghana",
    photo: assetUrl(strategicWeekAgmGhana.url),
    photos: galleryPhotos("strategic-week-agm-ghana"),
    en: { title: "Strategic week and AGM, Ghana (October 2025)" },
    fr: { title: "Semaine stratégique et assemblée générale ordinaire, Ghana (octobre 2025)" },
  },
  {
    slug: "fbs-training",
    photo: assetUrl(fbsFacilitator.url),
    photos: [fbsExercise, fbsFacilitator].map((photo) => assetUrl(photo.url)),
    en: { title: "FBS Training" },
    fr: { title: "Formation FBS" },
  },
];

export const getMediaGallery = (slug: string) => MEDIA_GALLERIES.find((gallery) => gallery.slug === slug);

export const MEDIA_GALLERY_PHOTOS = MEDIA_GALLERIES.map((gallery) => gallery.photo);
export const MEDIA_GALLERY_SLUGS = MEDIA_GALLERIES.map((gallery) => gallery.slug);
/** Six pictures in a four-column mosaic, with two wide tiles sharing the final row. */
export const MEDIA_GALLERY_SPANS = ["col-span-2 row-span-2", "", "", "col-span-2", "col-span-2", "col-span-2"];
/** Keep the Ghana photo focused below the ceiling. */
export const MEDIA_GALLERY_POSITIONS = ["", "", "", "", "50% 60%", ""];

export const MEDIA_GALLERY_UI = {
  en: {
    title: "IAPA in pictures",
    descriptions: MEDIA_GALLERIES.map((gallery) => gallery.en.title),
  },
  fr: {
    title: "L’IAPA en images",
    descriptions: MEDIA_GALLERIES.map((gallery) => gallery.fr.title),
  },
};
