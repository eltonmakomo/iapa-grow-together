import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { ActionGallery } from "@/components/iapa/action-gallery";
import { routeTree } from "@/routeTree.gen";
import { TRAINING_PHOTOS } from "@/lib/iapa-training-photos";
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
  it("opens each Media card as a same-page slideshow in both languages", async () => {
    for (const lang of ["en", "fr"] as const) {
      const { container, unmount } = render(createElement(ActionGallery, {
        lang, title: MEDIA_GALLERY_UI[lang].title, id: "media-pictures", headingId: "media-pictures-title",
        photos: MEDIA_GALLERY_PHOTOS, descriptions: MEDIA_GALLERY_UI[lang].descriptions,
        spans: MEDIA_GALLERY_SPANS, gallerySlugs: MEDIA_GALLERY_SLUGS,
      }));
      expect(container.querySelectorAll("a")).toHaveLength(0);
      for (const gallery of MEDIA_GALLERIES) {
        const title = gallery[lang].title;
        fireEvent.click(screen.getByRole("button", { name: `${lang === "en" ? "Open slideshow" : "Ouvrir le diaporama"}: ${title}` }));
        const dialog = await screen.findByRole("dialog");
        expect(within(dialog).getByRole("heading", { name: title })).toBeInTheDocument();
        expect(within(dialog).getByRole("img")).toHaveAttribute("src", gallery.photos[0]);
        fireEvent.click(within(dialog).getByRole("button", { name: lang === "en" ? "Next photo" : "Photo suivante" }));
        expect(within(dialog).getByRole("img")).toHaveAttribute("src", gallery.photos[1]);
        fireEvent.keyDown(dialog, { key: "ArrowLeft" });
        expect(within(dialog).getByRole("img")).toHaveAttribute("src", gallery.photos[0]);
        fireEvent.click(within(dialog).getByRole("button", { name: lang === "en" ? "Close slideshow" : "Fermer le diaporama" }));
        await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
      }
      unmount();
    }
  });

  it("holds the six supplied photographs with shortened bilingual titles", () => {
    expect(MEDIA_GALLERY_SLUGS).toEqual([
      "master-trainers-conference-johannesburg",
      "rural-development-support-project-group",
      "international-jury-agribusiness-projects",
      "strategic-workshop-kenya",
      "strategic-week-agm-ghana",
      "fbs-training",
    ]);
    expect(MEDIA_GALLERIES.map((gallery) => gallery.en.title)).toEqual([
      "1st Master Trainers Conference, Johannesburg (September 2024)",
      "Diverses Images",
      "IAPA on the international jury for viable agribusiness project ideas (November 2026)",
      "IAPA strategic workshop, Kenya (May 2026)",
      "Strategic week and AGM, Ghana (October 2025)",
      "FBS Training",
    ]);
    expect(MEDIA_GALLERIES.map((gallery) => gallery.fr.title)).toEqual([
      "1re Conférence des Maîtres Formateurs, Johannesburg (septembre 2024)",
      "Diverses Images",
      "L’IAPA au jury international de sélection d’idées de projets agribusiness viables (novembre 2026)",
      "Atelier stratégique de l’IAPA, Kenya (mai 2026)",
      "Semaine stratégique et assemblée générale ordinaire, Ghana (octobre 2025)",
      "Formation FBS",
    ]);
    expect(MEDIA_GALLERY_UI.en.title).toBe("IAPA in pictures");
    expect(MEDIA_GALLERY_UI.fr.title).toBe("L’IAPA en images");
  });

  it("serves every gallery photograph from the public asset host", () => {
    expect(MEDIA_GALLERY_PHOTOS).toHaveLength(6);
    for (const url of MEDIA_GALLERY_PHOTOS) expect(url.startsWith(PUBLIC_ASSET_PREFIX)).toBe(true);
  });

  it("lays the mosaic out over six tiles and registers a page for every gallery", () => {
    expect(MEDIA_GALLERY_SPANS).toHaveLength(6);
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
    expect(MEDIA_GALLERIES.map((g) => g.photos.length)).toEqual([20, 31, 12, 2, 4, 2]);
    for (const g of MEDIA_GALLERIES) for (const src of g.photos) expect(src).toMatch(/^https?:\/\/.+\.(webp|png)$/);
  });

  it("reuses the FBS training thumbnail and both photos without changing their order", () => {
    const training = TRAINING_PHOTOS.find((photo) => photo.slug === "fbs-training");
    const media = getMediaGallery("fbs-training");
    expect(training).toBeDefined();
    expect(media).toBeDefined();
    expect(media?.photo).toBe(training?.src);
    expect(media?.photo).toBe(media?.photos[1]);
    expect(media?.photos).toEqual(training?.photos);
  });
});
