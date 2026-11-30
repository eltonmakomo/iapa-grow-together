import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createMemoryHistory, createRouter, RouterProvider } from "@tanstack/react-router";
import { render, screen, waitFor } from "@testing-library/react";
import { beforeAll, describe, expect, it } from "vitest";
import { routeTree } from "@/routeTree.gen";
import { Route as ChildRoute } from "@/routes/$lang.$section.$child";
import { CountUp } from "@/components/iapa/motion";
import { CONTENT } from "@/lib/iapa-content";

beforeAll(() => {
  if (typeof globalThis.IntersectionObserver === "undefined") {
    globalThis.IntersectionObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    } as unknown as typeof IntersectionObserver;
  }
});

async function renderAt(url: string) {
  const queryClient = new QueryClient();
  const history = createMemoryHistory({ initialEntries: [url] });
  const router = createRouter({ routeTree, history, context: { queryClient } });
  await router.load();
  const utils = render(
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>,
  );
  return { router, ...utils };
}

describe("Media gallery removal & IAPA in Numbers upgrade", () => {
  it("removes the photo gallery section from /en/media and /fr/media", async () => {
    for (const lang of ["en", "fr"] as const) {
      const { container, unmount } = await renderAt(`/${lang}/media`);
      await waitFor(() => expect(container.querySelector("#events")).toBeInTheDocument());
      expect(container.querySelector("#photo-gallery")).toBeNull();
      expect(container.querySelector("#press-releases")).toBeInTheDocument();
      expect(screen.queryByText(/Photo gallery|Galerie photo/i)).toBeNull();
      expect(container.querySelector('img[alt*="IAPA in action"], img[alt*="L\'IAPA en action"]')).toBeNull();
      unmount();
    }
  });

  it("sets the exact IAPA in Numbers title and meta description in EN and FR", async () => {
    const enHead = await ChildRoute.options.head?.({
      params: { lang: "en", section: "our-work", child: "iapa-in-numbers" },
    } as never);
    const frHead = await ChildRoute.options.head?.({
      params: { lang: "fr", section: "our-work", child: "iapa-in-numbers" },
    } as never);

    expect(enHead?.meta).toContainEqual({ title: "IAPA in Numbers | IAPA" });
    expect(enHead?.meta).toContainEqual({
      name: "description",
      content: "A transparent view of IAPA's own network, shared ABF-GIZ results and our ambitions for 2030.",
    });
    expect(frHead?.meta).toContainEqual({ title: "L'IAPA en chiffres | IAPA" });
    expect(frHead?.meta).toContainEqual({
      name: "description",
      content: "Une lecture transparente du réseau propre à l'IAPA, des résultats partagés avec ABF-GIZ et de nos ambitions pour 2030.",
    });
  });

  it("renders the IAPA in Numbers landing page with eager hero image, all three stat sections, teaser, CTA, and footer nav", async () => {
    for (const lang of ["en", "fr"] as const) {
      const { container, unmount } = await renderAt(`/${lang}/our-work/iapa-in-numbers`);
      await waitFor(() => expect(container.querySelector("#iapa-today")).toBeInTheDocument());

      const heroImg = container.querySelector<HTMLImageElement>("section.inside-banner > img");
      expect(heroImg).not.toBeNull();
      expect(heroImg?.getAttribute("src")).toContain("iapa-in-numbers");
      expect(heroImg?.getAttribute("loading")).toBe("eager");

      const todayCards = container.querySelectorAll("#iapa-today ul > li");
      expect(todayCards).toHaveLength(4);
      const sharedCards = container.querySelectorAll("#shared-results ul > li");
      expect(sharedCards).toHaveLength(4);
      const targetCards = container.querySelectorAll("#targets-2030 ul > li");
      expect(targetCards).toHaveLength(6);

      const mapLink = container.querySelector(`a[href="/${lang}/our-work#impact-map"]`);
      expect(mapLink).not.toBeNull();
      expect(container.querySelector(`a[href="/${lang}/join-us#partnership"]`)).not.toBeNull();
      expect(container.querySelector(`a[href="/${lang}/join-us#membership"]`)).not.toBeNull();
      expect(container.querySelector(`footer a[href="/${lang}/our-work/iapa-in-numbers"]`)).not.toBeNull();

      for (const [val] of [...CONTENT[lang].work.ownStats, ...CONTENT[lang].work.sharedStats, ...CONTENT[lang].work.targetStats]) {
        expect(container.textContent).toContain(val);
      }
      unmount();
    }
  });

  it("links Home stat cards to #iapa-today and #shared-results and styles View all figures as a button", async () => {
    for (const lang of ["en", "fr"] as const) {
      const { container, unmount } = await renderAt(`/${lang}`);
      await waitFor(() => expect(container.querySelector(`a[href="/${lang}/our-work/iapa-in-numbers#iapa-today"]`)).toBeInTheDocument());

      const todayLinks = container.querySelectorAll(`a[href="/${lang}/our-work/iapa-in-numbers#iapa-today"]`);
      const sharedLinks = container.querySelectorAll(`a[href="/${lang}/our-work/iapa-in-numbers#shared-results"]`);
      expect(todayLinks).toHaveLength(2);
      expect(sharedLinks).toHaveLength(2);

      const viewAllLink = Array.from(container.querySelectorAll(`a[href="/${lang}/our-work/iapa-in-numbers"]`)).find((el) =>
        el.textContent?.includes(CONTENT[lang].work.viewAll),
      );
      expect(viewAllLink).toBeDefined();
      expect(viewAllLink?.className).toContain("border-primary");
      unmount();
    }
  });

  it("never renders 0 while loading in CountUp", () => {
    const { container } = render(<CountUp value="20+" />);
    expect(container.textContent).toBe("20+");
    expect(container.textContent).not.toBe("0+");
  });

  it("keeps Join Us and Contact Us as separate pages in EN and FR", async () => {
    for (const lang of ["en", "fr"] as const) {
      const join = await renderAt(`/${lang}/join-us`);
      await waitFor(() => expect(join.container.querySelector("#membership")).toBeInTheDocument());
      expect(join.container.querySelector("#partnership")).toBeInTheDocument();
      expect(join.container.querySelector("#contact")).toBeNull();
      expect(join.container.querySelector(`header a[href="/${lang}/contact"]`)).not.toBeNull();
      expect(join.container.querySelector(`footer a[href="/${lang}/contact"]`)).not.toBeNull();
      join.unmount();

      const contact = await renderAt(`/${lang}/contact`);
      await waitFor(() => expect(contact.container.querySelector('a[href^="mailto:"]')).toBeInTheDocument());
      expect(contact.container.querySelector("#membership")).toBeNull();
      expect(contact.container.querySelector(`a[href="/${lang}/join-us"]`)).not.toBeNull();
      contact.unmount();
    }
  });
});
