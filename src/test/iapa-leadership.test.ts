import { describe, expect, it } from "vitest";
import { CHILD_CONTENT } from "@/lib/iapa-child-content";
import { getLeadershipProfile, LEADERSHIP_PROFILES } from "@/lib/iapa-details";

const EXPECTED_LEADERS = [
  { slug: "nchendeh-valentine", name: "Nchendeh Valentine", role: "Board Chair", frRole: "Président du Conseil" },
  { slug: "jacob-zulu", name: "Jacob Zulu", role: "Vice Board Chair", frRole: "Vice-président du Conseil" },
  { slug: "pricscillia-asare-danquah", name: "Pricscillia Asare-Danquah", role: "Treasurer", frRole: "Trésorière" },
  { slug: "ouedraogo-boureima", name: "Ouedraogo Boureima", role: "Executive Secretary", frRole: "Secrétaire exécutif" },
  { slug: "codjoe-nana-yaw-francis", name: "Codjoe Nana Yaw Francis", role: "Ghana Focal Point", frRole: "Point focal Ghana" },
] as const;

describe("official leadership profiles", () => {
  it.each(EXPECTED_LEADERS)("uses the supplied name and role for $name", ({ slug, name, role, frRole }) => {
    const profile = getLeadershipProfile(slug);
    expect(profile?.en.name).toBe(name);
    expect(profile?.fr.name).toBe(name);
    expect(profile?.en.role).toBe(role);
    expect(profile?.fr.role).toBe(frRole);
    expect(profile?.portraitUrl).toMatch(/^https:\/\/iapa-grow-together\.lovable\.app\/__l5e\/assets-v1\//);
  });

  it("shows the same five official profiles on the English and French leadership grids", () => {
    expect(LEADERSHIP_PROFILES).toHaveLength(5);
    const leadership = CHILD_CONTENT["who-we-are"]["leadership"];
    expect(leadership).toBeDefined();
    for (const lang of ["en", "fr"] as const) {
      const samples = leadership?.[lang].samples ?? [];
      expect(samples.map((sample) => sample.name)).toEqual(EXPECTED_LEADERS.map((leader) => leader.name));
      expect(samples.map((sample) => sample.title)).toEqual(EXPECTED_LEADERS.map((leader) => lang === "en" ? leader.role : leader.frRole));
    }
  });

  it("does not retain the former fictional officeholders", () => {
    const profileText = JSON.stringify(LEADERSHIP_PROFILES);
    for (const fictionalName of ["Kwame Mensah", "Amina Diallo", "Grace Ndlovu", "Daniel Okafor"]) {
      expect(profileText).not.toContain(fictionalName);
    }
  });
});
