import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createMemoryHistory, createRouter, RouterProvider } from "@tanstack/react-router";
import { render, waitFor } from "@testing-library/react";
import { beforeAll, describe, expect, it } from "vitest";
import { routeTree } from "@/routeTree.gen";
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

describe("Our Work value proposition", () => {
  it("shows the homepage partner and member offer cards with their value propositions on /en/our-work and /fr/our-work", async () => {
    for (const lang of ["en", "fr"] as const) {
      const { container, unmount } = await renderAt(`/${lang}/our-work`);
      await waitFor(() => expect(container.querySelector("#what-we-offer")).toBeInTheDocument());

      const section = container.querySelector("#what-we-offer")!;
      const groupLabels = Array.from(section.querySelectorAll("h3")).map((h) => h.textContent?.trim());
      expect(groupLabels).toEqual(lang === "en" ? ["For partners", "For members"] : ["Pour les partenaires", "Pour les membres"]);

      const leads = Array.from(section.querySelectorAll("p")).map((p) => p.textContent?.trim());
      expect(leads).toContain(CONTENT[lang].work.partnerValue);
      expect(leads).toContain(CONTENT[lang].work.memberValue);

      const cardLinks = Array.from(section.querySelectorAll("a[href*='what-we-do']"));
      expect(cardLinks).toHaveLength(7);
      for (const slug of ["strategic-advisory", "curriculum-adaptation", "training-at-scale", "events-conferences", "certification-capacity", "coaching-mentorship", "visibility-opportunities"]) {
        expect(cardLinks.some((a) => a.getAttribute("href") === `/${lang}/what-we-do/${slug}`)).toBe(true);
      }
      unmount();
    }
  });
});
