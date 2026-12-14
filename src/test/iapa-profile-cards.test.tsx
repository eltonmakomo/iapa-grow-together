import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ProfileGrid } from "@/components/iapa/profile-grid";
import { childContent } from "@/lib/iapa-child-content";

const LEADERS = [
  "Nchendeh Valentine",
  "Jacob Zulu",
  "Pricscillia Asare-Danquah",
  "Ouedraogo Boureima",
  "Codjoe Nana Yaw Francis",
];

describe("leadership profile cards", () => {
  it("shows all five leaders as static cards with no links", () => {
    const items = childContent("who-we-are", "leadership", "en").samples ?? [];
    expect(items.map((item) => item.name)).toEqual(LEADERS);

    const { container } = render(<ProfileGrid lang="en" items={items} />);

    expect(container.querySelectorAll("a")).toHaveLength(0);
    expect(screen.queryByText("View profile")).toBeNull();
    for (const name of LEADERS) {
      expect(screen.getByText(name)).toBeTruthy();
    }
  });

  it("shows the five leaders as static cards in French too", () => {
    const items = childContent("who-we-are", "leadership", "fr").samples ?? [];
    const { container } = render(<ProfileGrid lang="fr" items={items} />);

    expect(container.querySelectorAll("a")).toHaveLength(0);
    expect(screen.queryByText("Voir le profil")).toBeNull();
    for (const name of LEADERS) {
      expect(screen.getByText(name)).toBeTruthy();
    }
  });
});
