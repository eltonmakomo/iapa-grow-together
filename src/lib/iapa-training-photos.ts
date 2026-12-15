// Training-page thumbnails supplied by IAPA, with explicit slideshow collections.
import { assetUrl } from "./asset-url";
import type { Lang } from "./iapa-content";
import { getMediaGallery } from "./iapa-media-gallery";
import workshopCover from "@/assets/training/iapa-workshop-2026/acb00411.jpg.asset.json";
import workshop2 from "@/assets/training/iapa-workshop-2026/acb00354.jpg.asset.json";
import workshop3 from "@/assets/training/iapa-workshop-2026/acb00604.jpg.asset.json";
import workshop4 from "@/assets/training/iapa-workshop-2026/dsc00156.jpg.asset.json";
import workshop5 from "@/assets/training/iapa-workshop-2026/dsc00011.jpg.asset.json";
import workshop6 from "@/assets/training/iapa-workshop-2026/acb00676.jpg.asset.json";
import workshop7 from "@/assets/training/iapa-workshop-2026/acb00719.jpg.asset.json";
import workshop8 from "@/assets/training/iapa-workshop-2026/dsc00037.jpg.asset.json";
import kenya from "@/assets/training/strategic-workshop-kenya.webp.asset.json";
import joburg from "@/assets/training/master-trainers-conference-johannesburg.webp.asset.json";
import fbsExercise from "@/assets/training/fbs/practical-exercise.png.asset.json";
import fbsFacilitator from "@/assets/training/fbs/facilitator.png.asset.json";

export type TrainingPhoto = {
  slug: string;
  src: string;
  photos: readonly string[];
  caption: Record<Lang, string>;
};

const photosFor = (slug: string) => {
  const gallery = getMediaGallery(slug);
  if (!gallery) throw new Error(`Unknown training gallery: ${slug}`);
  return gallery.photos;
};

export const TRAINING_PHOTOS: readonly TrainingPhoto[] = [
  {
    slug: "master-trainers-conference-johannesburg",
    src: assetUrl(joburg.url),
    photos: photosFor("master-trainers-conference-johannesburg"),
    caption: { en: "Master Trainers Conference, Johannesburg", fr: "Conférence des maîtres formateurs, Johannesburg" },
  },
  {
    slug: "strategic-workshop-kenya",
    src: assetUrl(kenya.url),
    photos: photosFor("strategic-workshop-kenya"),
    caption: { en: "Strategic workshop, Kenya", fr: "Atelier stratégique, Kenya" },
  },
  {
    slug: "iapa-training-workshop-2026",
    src: assetUrl(workshopCover.url),
    photos: [workshopCover, workshop2, workshop3, workshop4, workshop5, workshop6, workshop7, workshop8].map((photo) => assetUrl(photo.url)),
    caption: { en: "IAPA Training Workshop 2026", fr: "Atelier de formation IAPA 2026" },
  },
  {
    slug: "fbs-training",
    src: assetUrl(fbsExercise.url),
    photos: [fbsExercise, fbsFacilitator].map((photo) => assetUrl(photo.url)),
    caption: { en: "FBS Training", fr: "Formation FBS" },
  },
];
