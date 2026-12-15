// Training-page thumbnails supplied by IAPA; each opens the matching Media photo collection.
import { assetUrl } from "./asset-url";
import type { Lang } from "./iapa-content";
import { getMediaGallery } from "./iapa-media-gallery";
import jury from "@/assets/training/international-jury-agribusiness-projects.webp.asset.json";
import kenya from "@/assets/training/strategic-workshop-kenya.webp.asset.json";
import joburg from "@/assets/training/master-trainers-conference-johannesburg.webp.asset.json";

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
    slug: "international-jury-agribusiness-projects",
    src: assetUrl(jury.url),
    photos: photosFor("international-jury-agribusiness-projects"),
    caption: { en: "International jury for agribusiness project ideas", fr: "Jury international des idées de projets agro-industriels" },
  },
];
