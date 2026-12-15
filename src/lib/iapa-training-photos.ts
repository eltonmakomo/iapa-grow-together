// Training-page photos supplied by IAPA; captions come from the supplied file names.
import { assetUrl } from "./asset-url";
import type { Lang } from "./iapa-content";
import jury from "@/assets/training/international-jury-agribusiness-projects.webp.asset.json";
import kenya from "@/assets/training/strategic-workshop-kenya.webp.asset.json";
import joburg from "@/assets/training/master-trainers-conference-johannesburg.webp.asset.json";

export const TRAINING_PHOTOS: { src: string; caption: Record<Lang, string> }[] = [
  { src: assetUrl(joburg.url), caption: { en: "Master Trainers Conference, Johannesburg", fr: "Conférence des maîtres formateurs, Johannesburg" } },
  { src: assetUrl(kenya.url), caption: { en: "Strategic workshop, Kenya", fr: "Atelier stratégique, Kenya" } },
  { src: assetUrl(jury.url), caption: { en: "International jury for agribusiness project ideas", fr: "Jury international des idées de projets agro-industriels" } },
];
