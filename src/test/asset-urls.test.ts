import { describe, expect, it } from "vitest";
import { assetUrl } from "@/lib/asset-url";
import { BANNER, DOC_FILES, IMG, PULSE, PULSE_COVER, STRUCTURE_CHARTS } from "@/components/iapa/media";
import { PARTNER_LOGOS } from "@/components/iapa/partner-logos";
import { CHILD_CONTENT } from "@/lib/iapa-child-content";
import { ACTION_PHOTOS } from "@/lib/iapa-action";
import { MEDIA_GALLERY_PHOTOS } from "@/lib/iapa-media-gallery";
import { TRAINING_PHOTOS } from "@/lib/iapa-training-photos";
import { LEADERSHIP_PROFILES } from "@/lib/iapa-details";
import brandPdf from "@/assets/brand-guidelines.pdf.asset.json";
import logoEn from "@/assets/logo-en.png.asset.json";
import logoFr from "@/assets/logo-fr.png.asset.json";
import homeCattle from "@/assets/banners/grazing-cattle.jpg.asset.json";

const PUBLIC_ASSET_PREFIX = "https://iapa-grow-together.lovable.app/__l5e/assets-v1/";

describe("downloadable source asset URLs", () => {
  it("uses absolute public URLs for hosted documents/logos and valid bundled URLs for workshop photos", () => {
    const portraits = Object.values(CHILD_CONTENT).flatMap((children) =>
      Object.values(children).flatMap((child) => [child.en, child.fr].flatMap((copy) =>
        (copy.samples ?? []).flatMap((sample) => sample.portraitUrl ? [sample.portraitUrl] : []),
      )),
    );
    const hostedUrls = [
      ...Object.values(PULSE),
      ...Object.values(STRUCTURE_CHARTS),
      ...DOC_FILES.map((doc) => doc.url),
      ...PARTNER_LOGOS.flat().map((logo) => logo.src),
      ...TRAINING_PHOTOS.flatMap((p) => [p.src, ...p.photos]),
      assetUrl(brandPdf.url),
      assetUrl(logoEn.url),
      assetUrl(logoFr.url),
      assetUrl(homeCattle.url),
      ...portraits,
      ...LEADERSHIP_PROFILES.map((profile) => profile.portraitUrl),
      ...MEDIA_GALLERY_PHOTOS,
    ];
    const workshopPhotos = [
      ...ACTION_PHOTOS,
      ...Object.values(IMG),
      ...Object.values(BANNER).map((banner) => banner.src),
      ...Object.values(PULSE_COVER),
    ];

    expect(hostedUrls.length + workshopPhotos.length).toBeGreaterThan(95);
    for (const url of hostedUrls) expect(url.startsWith(PUBLIC_ASSET_PREFIX)).toBe(true);
    for (const src of workshopPhotos) expect(src).toMatch(/^(https?:\/\/|\/|data:)/);
  });

  it("adds the public origin to relative asset paths without changing absolute URLs", () => {
    expect(assetUrl("/__l5e/assets-v1/id/photo.webp")).toBe(`${PUBLIC_ASSET_PREFIX}id/photo.webp`);
    expect(assetUrl("https://example.com/photo.webp")).toBe("https://example.com/photo.webp");
  });
});
