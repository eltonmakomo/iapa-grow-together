<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- The site is a bilingual multi-page site under the /$lang param route (en|fr); / redirects to /en. All copy lives in src/lib/iapa-content.ts and src/lib/iapa-pages.ts so both languages stay in sync.
- The EN/FR switch links to the same route with the other lang param, so visitors stay on the same page.
- Home and all parent/dropdown child pages use the straight-edged full-bleed banner layout (photo background with left-to-right dark photo-scrim, top breadcrumb trail with orange current label, bold white title, light lead text, and ring-and-pill hero CTAs on Home).
- Home and PageHero share banner typography and height-aware spacing in global CSS; keep content-driven heights so shorter desktop screens fit banners without clipping translated text or buttons.
- Extend curved section-divider fills beyond their visible flat edge so fractional display scaling cannot create stray horizontal seams.
- The shared header is a fixed, inset glass capsule that compacts on scroll; reserve space inside banners and legal pages so navigation never covers page text.
- Use global type-size and content-density tokens for section headings, cards and grid spacing; maintain readable body text and content-driven page heights instead of scaling or clipping whole pages.
- Derive translated breadcrumbs from the active page hierarchy; render them inside PageHero photos, with the language layout supplying them only for legal pages without PageHero, to avoid duplicate navigation.
- Use a shared ProfileGrid for leadership sections, showing title, name and location on static cards that link nowhere and open nothing; where a card carries further detail, reveal it in an accessible dialog; label fictional names and generated portraits as placeholders inside the dialog rather than verified officeholders.
- Keep reviewed banner replacements in the media registry instead of editing the generated banner inventory; disable banner zoom/mirroring and show complete photos above copy on narrow screens to preserve faces.
- Site search uses the current bilingual navigation and content as a browser-side index; only live pages are indexed so removed pages cannot appear in results.
- Upload every new image and external document via lovable-assets, resolve its .asset.json URL through assetUrl() in src/lib/asset-url.ts, and include it in src/test/asset-urls.test.ts so all media and documents load when the site is deployed to external dev or hosting environments.
- Scope service-card interactions to the shared offer-card CSS class so partner and member cards behave consistently without changing navigation or unrelated cards.
- Profile cards use the shared card-fill hover class (with card-fill-text and card-fill-panel markers) so the whole card fills green on hover or keyboard focus, matching the What we do offer cards.
- Keep the Home action-gallery asset URLs in a dedicated browser-safe registry so uploads are reusable and covered by deployed asset checks.
- Reuse ActionGallery for the Media mosaic with a separate source-image registry and its default cover framing so pictures fill cards; keep Home defaults unchanged.
- Pass per-photo focal positions and optional scales into ActionGallery when reframing a specific gallery image or hiding embedded borders, so other pictures and Home retain their defaults.
- Every Media mosaic picture opens its collection through the shared PhotoSlideshow dialog without navigation; keep the gallery registry, spans and focal positions together so cards and slideshows stay in step. Existing gallery URLs remain available for compatibility.
- Name a gallery route file so it does not start with the "$lang.media" prefix, otherwise the Media page becomes its parent and renders instead of the gallery.
- Training slideshow collections live in iapa-training-photos.ts and may use dedicated uploads or existing Media collections, so training-only replacements do not alter Media galleries.
- Shared photo slideshow dialogs use bounded, compact sizing and a neutral image surround; keep photos contained at their natural proportions to avoid unnecessary enlargement or cropping.
- Newsletter PDF download links open the asset in a new tab without a forced-download attribute, preserving the originating page.
- KeyDocuments uses one shared card layout for all documents in a two-column desktop grid, stacking on phones to keep actions readable.
