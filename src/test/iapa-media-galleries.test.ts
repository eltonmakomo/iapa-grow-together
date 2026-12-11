import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";
import { routeTree } from "@/routeTree.gen";
import {
  MEDIA_GALLERIES,
  MEDIA_GALLERY_PHOTOS,
  MEDIA_GALLERY_SLUGS,
  MEDIA_GALLERY_SPANS,
  MEDIA_GALLERY_UI,
  getMediaGallery,
} from "@/lib/iapa-media-gallery";

const PUBLIC_ASSET_PREFIX = "https://iapa-grow-together.lovable.app/__l5e/assets-v1/";

describe("Media picture galleries", () => {
  it("holds the five supplied photographs with shortened bilingual titles", () => {
    expect(MEDIA_GALLERY_SLUGS).toEqual([
      "master-trainers-conference-johannesburg",
      "rural-development-support-project-group",
      "international-jury-agribusiness-projects",
      "strategic-workshop-kenya",
      "strategic-week-agm-ghana",
    ]);
    expect(MEDIA_GALLERIES.map((gallery) => gallery.en.title)).toEqual([
      "1st Master Trainers Conference, Johannesburg (September 2024)",
      "Diverses Images",
      "IAPA on the international jury for viable agribusiness project ideas (November 2026)",
      "IAPA strategic workshop, Kenya (May 2026)",
      "Strategic week and AGM, Ghana (October 2025)",
    ]);
    expect(MEDIA_GALLERIES.map((gallery) => gallery.fr.title)).toEqual([
      "1re Conférence des Maîtres Formateurs, Johannesburg (septembre 2024)",
      "Diverses Images",
      "L’IAPA au jury international de sélection d’idées de projets agribusiness viables (novembre 2026)",
      "Atelier stratégique de l’IAPA, Kenya (mai 2026)",
      "Semaine stratégique et assemblée générale ordinaire, Ghana (octobre 2025)",
    ]);
    expect(MEDIA_GALLERY_UI.en.title).toBe("IAPA in pictures");
    expect(MEDIA_GALLERY_UI.fr.title).toBe("L’IAPA en images");
  });

  it("serves every gallery photograph from the public asset host", () => {
    expect(MEDIA_GALLERY_PHOTOS).toHaveLength(5);
    for (const url of MEDIA_GALLERY_PHOTOS) expect(url.startsWith(PUBLIC_ASSET_PREFIX)).toBe(true);
  });

  it("lays the mosaic out over five tiles and registers a page for every gallery", () => {
    expect(MEDIA_GALLERY_SPANS).toHaveLength(5);
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const match = router.matchRoutes("/$lang/media-gallery/$galleryId", { lang: "en", galleryId: MEDIA_GALLERY_SLUGS[0] } as never);
    expect(match.at(-1)?.routeId).toBe("/$lang/media-gallery/$galleryId");
    expect(getMediaGallery("master-trainers-conference-johannesburg")).toBeDefined();
    expect(getMediaGallery("not-a-gallery")).toBeUndefined();
  });
});

describe("gallery photo sets", () => {
  it("fills each gallery with every supplied photo", async () => {
    const { MEDIA_GALLERIES } = await import("@/lib/iapa-media-gallery");
    expect(MEDIA_GALLERIES.map((g) => g.photos.length)).toEqual([20, 31, 12, 2, 4]);
    for (const g of MEDIA_GALLERIES) for (const src of g.photos) expect(src).toMatch(/^https?:\/\/.+\.webp$/);
  });
});
