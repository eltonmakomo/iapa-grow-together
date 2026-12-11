import { assetUrl } from "@/lib/asset-url";
import trainingMaterials from "@/assets/media-gallery/fbs-training-materials.webp.asset.json";
import outdoorTraining from "@/assets/media-gallery/fbs-outdoor-training.webp.asset.json";
import workshop from "@/assets/media-gallery/johannesburg-workshop.webp.asset.json";
import participants from "@/assets/media-gallery/johannesburg-participants.webp.asset.json";
import certificates from "@/assets/media-gallery/johannesburg-certificates.webp.asset.json";
import conferenceScenes from "@/assets/media-gallery/johannesburg-conference-scenes.webp.asset.json";

/** Only the six pictures following “Pictures to be used for media” in the supplied observations. */
export const MEDIA_GALLERY_PHOTOS = [trainingMaterials, outdoorTraining, workshop, participants, certificates, conferenceScenes].map((photo) => assetUrl(photo.url));

export const MEDIA_GALLERY_UI = {
  en: {
    title: "IAPA in pictures",
    descriptions: ["FBS training materials and participant", "FBS outdoor training demonstration", "Master Trainer Network Conference, Johannesburg: workshop session", "Master Trainer Network Conference, Johannesburg: group photograph", "Master Trainer Network Conference, Johannesburg: certificate presentation", "Master Trainer Network Conference, Johannesburg: conference scenes"],
  },
  fr: {
    title: "L’IAPA en images",
    descriptions: ["Supports de formation FBS et participante", "Démonstration de formation FBS en plein air", "Conférence du réseau des Maîtres Formateurs, Johannesburg : atelier", "Conférence du réseau des Maîtres Formateurs, Johannesburg : photo de groupe", "Conférence du réseau des Maîtres Formateurs, Johannesburg : remise de certificats", "Conférence du réseau des Maîtres Formateurs, Johannesburg : scènes de la conférence"],
  },
};