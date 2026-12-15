import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { TrainingGallery } from "@/components/iapa/training-gallery";
import { TRAINING_PHOTOS } from "@/lib/iapa-training-photos";

describe("Training photo galleries", () => {
  it("uses the supplied workshop thumbnail and all eight workshop photos without replacing the other collections", () => {
    const workshop = TRAINING_PHOTOS.find((item) => item.slug === "iapa-training-workshop-2026");
    expect(workshop).toBeDefined();
    expect(workshop!.src).toMatch(/\/acb00411\.jpg$/);
    expect(workshop!.photos).toHaveLength(8);
    expect(new Set(workshop!.photos).size).toBe(8);
    expect(workshop!.photos[0]).toBe(workshop!.src);
    expect(TRAINING_PHOTOS.map((item) => item.photos.length)).toEqual([20, 8, 2]);
  });

  it("shows the three remaining galleries without the Kenya workshop in English and French", () => {
    for (const lang of ["en", "fr"] as const) {
      const { container, unmount } = render(<TrainingGallery lang={lang} />);
      const triggers = screen.getAllByRole("button", { name: lang === "en" ? /Open slideshow:/ : /Ouvrir le diaporama:/ });
      expect(triggers).toHaveLength(3);
      expect(screen.queryByRole("button", { name: /Strategic workshop, Kenya|Atelier stratégique, Kenya/ })).not.toBeInTheDocument();
      expect(Array.from(container.querySelectorAll("ul > li > button img")).map((img) => img.getAttribute("src"))).toEqual(TRAINING_PHOTOS.map((item) => item.src));
      expect(screen.queryByText("PBS training of trainers, Burkina Faso")).not.toBeInTheDocument();
      unmount();
    }
  });

  it("uses the second supplied FBS picture as the thumbnail without changing slideshow order", () => {
    const fbs = TRAINING_PHOTOS.find((item) => item.slug === "fbs-training");
    expect(fbs).toBeDefined();
    expect(fbs!.photos).toHaveLength(2);
    expect(fbs!.src).toMatch(/\/fbs-facilitator\.png$/);
    expect(fbs!.photos[0]).toMatch(/\/fbs-practical-exercise\.png$/);
    expect(fbs!.photos[1]).toBe(fbs!.src);
  });

  it("opens each thumbnail on the first photo of its complete collection", async () => {
    for (const item of TRAINING_PHOTOS) {
      const { unmount } = render(<TrainingGallery lang="en" />);
      fireEvent.click(screen.getByRole("button", { name: `Open slideshow: ${item.caption.en}` }));
      const dialog = await screen.findByRole("dialog");
      expect(within(dialog).getByText(`Photo 1 of ${item.photos.length}`)).toBeInTheDocument();
      expect(within(dialog).getByRole("img")).toHaveAttribute("src", item.photos[0]);
      fireEvent.click(within(dialog).getByRole("button", { name: "Close slideshow" }));
      await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
      unmount();
    }
  });

  it("moves backward and forward with buttons and arrow keys", async () => {
    render(<TrainingGallery lang="en" />);
    fireEvent.click(screen.getByRole("button", { name: `Open slideshow: ${TRAINING_PHOTOS[0]!.caption.en}` }));
    const dialog = await screen.findByRole("dialog");

    fireEvent.click(within(dialog).getByRole("button", { name: "Next photo" }));
    expect(within(dialog).getByText("Photo 2 of 20")).toBeInTheDocument();
    expect(within(dialog).getByRole("img")).toHaveAttribute("src", TRAINING_PHOTOS[0]!.photos[1]);

    fireEvent.keyDown(dialog, { key: "ArrowRight" });
    expect(within(dialog).getByText("Photo 3 of 20")).toBeInTheDocument();
    fireEvent.keyDown(dialog, { key: "ArrowLeft" });
    expect(within(dialog).getByText("Photo 2 of 20")).toBeInTheDocument();
    fireEvent.click(within(dialog).getByRole("button", { name: "Previous photo" }));
    expect(within(dialog).getByText("Photo 1 of 20")).toBeInTheDocument();
  });
});
