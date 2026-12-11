import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createMemoryHistory, createRouter, RouterProvider } from "@tanstack/react-router";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeAll, describe, expect, it } from "vitest";
import { routeTree } from "@/routeTree.gen";
import { Route as ChildRoute } from "@/routes/$lang.$section.$child";
import { CountUp } from "@/components/iapa/motion";
import { CONTENT } from "@/lib/iapa-content";

beforeAll(() => {
  if (typeof globalThis.IntersectionObserver === "undefined") {
    globalThis.IntersectionObserver = class {
      observe() { }
      unobserve() { }
      disconnect() { }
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

  it("renders the IAPA in Numbers landing page with eager hero image, all three stat sections, teaser, CTA, and without removed tags or footer dropdown", async () => {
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
      expect(container.querySelector(`footer a[href="/${lang}/our-work/iapa-in-numbers"]`)).toBeNull();
      expect(container.querySelector(`header a[href="/${lang}/publications"]`)).toBeNull();
      expect(container.querySelector(`footer a[href="/${lang}/publications"]`)).toBeNull();

      expect(container.textContent).not.toMatch(/IAPA's own figures|Chiffres propres à l'IAPA|Impact of the ABF-GIZ\/IAPA approaches|Impact des approches ABF-GIZ\/IAPA/i);
      for (const card of Array.from(targetCards)) {
        expect(card.textContent).not.toMatch(/\b(Target|Objectif)\b/);
      }

      for (const [val] of [...CONTENT[lang].work.ownStats, ...CONTENT[lang].work.sharedStats, ...CONTENT[lang].work.targetStats]) {
        expect(container.textContent).toContain(val);
      }
      unmount();
    }
  });

  it("links Home first banner CTA to About IAPA, links stat cards without removed tags, and keeps Publications removed", async () => {
    for (const lang of ["en", "fr"] as const) {
      const { container, unmount } = await renderAt(`/${lang}`);
      await waitFor(() => expect(container.querySelector(`a[href="/${lang}/our-work/iapa-in-numbers#iapa-today"]`)).toBeInTheDocument());

      const firstBannerCta = container.querySelector(".banner-actions a");
      expect(firstBannerCta?.getAttribute("href")).toBe(`/${lang}/who-we-are/about`);
      expect(firstBannerCta?.textContent).toContain(CONTENT[lang].hero.about);

      const todayLinks = container.querySelectorAll(`a[href="/${lang}/our-work/iapa-in-numbers#iapa-today"]`);
      const sharedLinks = container.querySelectorAll(`a[href="/${lang}/our-work/iapa-in-numbers#shared-results"]`);
      expect(todayLinks).toHaveLength(2);
      expect(sharedLinks).toHaveLength(2);
      expect(container.textContent).not.toMatch(/IAPA's own figures|Chiffres propres à l'IAPA|Impact of the ABF-GIZ\/IAPA approaches|Impact des approches ABF-GIZ\/IAPA/i);

      const viewAllLink = Array.from(container.querySelectorAll(`a[href="/${lang}/our-work/iapa-in-numbers"]`)).find((el) =>
        el.textContent?.includes(CONTENT[lang].work.viewAll),
      );
      expect(viewAllLink).toBeDefined();
      expect(viewAllLink?.className).toContain("border-primary");
      expect(container.querySelector(`a[href*="/publications"]`)).toBeNull();
      unmount();

      const hub = await renderAt(`/${lang}/knowledge-hub`);
      await waitFor(() => expect(hub.container.querySelector("#newsletters")).toBeInTheDocument());
      expect(hub.container.textContent).toContain(CONTENT[lang].hub.issues[0]!.label);
      expect(hub.container.textContent).toContain(CONTENT[lang].hub.issues[1]!.label);
      expect(hub.container.textContent).not.toMatch(/January 2026|Janvier 2026/i);
      const newsletterImgs = Array.from(hub.container.querySelectorAll<HTMLImageElement>("#newsletters img"));
      expect(newsletterImgs).toHaveLength(2);
      expect(newsletterImgs.every((img) => img.getAttribute("src")?.includes("logo-"))).toBe(true);
      hub.unmount();
    }
  });

  it("omits generated testimonials on Our Work and its Testimonials child page", async () => {
    for (const lang of ["en", "fr"] as const) {
      const work = await renderAt(`/${lang}/our-work`);
      await waitFor(() => expect(work.container.querySelector("#testimonials")).toBeInTheDocument());
      expect(work.container.querySelector("#testimonials blockquote")).toBeNull();
      work.unmount();

      const child = await renderAt(`/${lang}/our-work/testimonials`);
      await waitFor(() => expect(child.container.querySelector("h1")).toBeInTheDocument());
      expect(child.container.querySelector("blockquote")).toBeNull();
      child.unmount();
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

  it("matches About IAPA sections between /who-we-are and /who-we-are/about in EN and FR", async () => {
    for (const lang of ["en", "fr"] as const) {
      const who = await renderAt(`/${lang}/who-we-are`);
      await waitFor(() => expect(who.container.querySelector("#about")).toBeInTheDocument());
      const about = await renderAt(`/${lang}/who-we-are/about`);
      await waitFor(() => expect(about.container.querySelector("#about")).toBeInTheDocument());

      expect(about.container.textContent).toContain(CONTENT[lang].who.body[0]);
      expect(who.container.textContent).toContain(CONTENT[lang].who.body[0]);
      expect(about.container.textContent).toContain(CONTENT[lang].who.valuesTitle);
      expect(about.container.textContent).toContain(CONTENT[lang].who.pillarsTitle);

      who.unmount();
      about.unmount();
    }
  });

  it("never repeats the hero banner image inside any training page", async () => {
    const slugs = ["fbs", "cbs", "pbs", "abs", "cf", "gap", "online", "residential", "blended", "tailor-made"];
    const pages = ["/en/training", ...slugs.map((s) => `/en/training/${s}`)];
    for (const path of pages) {
      const { container, unmount } = await renderAt(path);
      await waitFor(() => expect(container.querySelector("section.inside-banner > img")).toBeInTheDocument());
      const bannerSrc = container.querySelector<HTMLImageElement>("section.inside-banner > img")?.getAttribute("src");
      const bodySrcs = Array.from(container.querySelectorAll<HTMLImageElement>("main section:not(.page-banner) img")).map((img) =>
        img.getAttribute("src"),
      );
      expect(bannerSrc).toBeTruthy();
      expect(bodySrcs.length).toBeGreaterThan(0);
      expect(bodySrcs).not.toContain(bannerSrc);
      unmount();
    }
  });

  it("matches Partners & Funders strip and standalone cards between /who-we-are and /who-we-are/partners", async () => {
    for (const lang of ["en", "fr"] as const) {
      const who = await renderAt(`/${lang}/who-we-are`);
      await waitFor(() => expect(who.container.querySelector("#partners")).toBeInTheDocument());
      const partners = await renderAt(`/${lang}/who-we-are/partners`);
      await waitFor(() => expect(partners.container.querySelector("h1")).toBeInTheDocument());

      const whoLogos = Array.from(who.container.querySelectorAll<HTMLImageElement>("#partners img")).map((i) => i.getAttribute("src"));
      const pageLogos = Array.from(partners.container.querySelectorAll<HTMLImageElement>("main section:not(.page-banner) img")).map((i) => i.getAttribute("src"));
      expect(whoLogos).toEqual(pageLogos);
      expect(who.container.querySelector("#partners")?.textContent).toContain("Africa Agribusiness Academy");

      who.unmount();
      partners.unmount();
    }
  });

  it("uses a unique group photo on the Leadership banner that is not reused on other live pages", async () => {
    const { container, unmount } = await renderAt("/en/who-we-are/leadership");
    await waitFor(() => expect(container.querySelector("section.inside-banner > img")).toBeInTheDocument());
    const bannerSrc = container.querySelector<HTMLImageElement>("section.inside-banner > img")?.getAttribute("src");
    expect(bannerSrc).toContain("research-meeting");
    expect(bannerSrc).not.toContain("leadership-presentation");
    unmount();
  });

  it("makes team profile cards clickable as full cards with distinct brand hover colors", async () => {
    const { container, unmount } = await renderAt("/en/who-we-are/iapa-team");
    await waitFor(() => expect(container.querySelector("ul button.card-fill")).toBeInTheDocument());
    const buttons = Array.from(container.querySelectorAll<HTMLButtonElement>("ul button.card-fill"));
    expect(buttons).toHaveLength(6);
    expect(buttons[1]?.className).toContain("card-savanna");
    expect(buttons[2]?.className).toContain("card-arid");

    fireEvent.click(buttons[0]!);
    await waitFor(() => expect(screen.getByRole("dialog")).toBeInTheDocument());
    unmount();
  });
});
