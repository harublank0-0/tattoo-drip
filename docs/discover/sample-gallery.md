# Sample gallery

`/samples` on Discover: ten fictional artists (four solo, three studios with two residents each), 40 portfolio pieces and 30 flash designs, so visitors can see what a profile holds before real artists join.

## Rules

- **Separate from live data.** The dataset is `apps/discover/src/lib/sample-data.ts`, read through `samples.ts`. There are no platform rows, tenants or API reads, so samples can't reach search, lists, counts, Fresh ink, dashboards or sitemaps. Never seed them into the platform.
- **Loaded on demand.** Routes read it with `await import("#/lib/samples")` in their loader, so other pages don't download the text. Components take types and labels from `sample-types.ts`.
- **Always labelled.** `SampleLabel` beside every artist's or studio's name on cards and profiles, and `SampleBar`, sticky under the header, on every profile and piece. The words are in `SAMPLE_LABELS`; Discover is English only today, and the Nepali words are there for a Nepali version.
- **Never bookable.** No booking, contact, payment or social links, and no forms. Sample pages link to other sample pages, Discover's home and the two live directories only (`test/samples.test.ts` checks every page).
- **Never indexed.** `noindex` whatever `DISCOVER_INDEXING` says; no JSON-LD; not in the sitemaps.
- **Fictional text.** No real businesses, street addresses, phone numbers, handles, credentials, client stories, reviews or prices. No sacred imagery as decoration.
- **Where it is linked.** Nepal's homepage (another country's never shows places in Nepal), the mobile menu, the footer, and a note under a directory's first page with fewer than 4 rows or an empty gallery.

To remove a sample, delete it from `sample-data.ts` and its files; to remove the gallery, delete the routes under `src/routes/samples` and the links above.

## Images

Files are in `apps/discover/public/sample-art` as 320, 640 and 1280 px JPEGs, the platform's copy sizes. `src/lib/sample-images.json` lists the ones that exist: a piece not in it shows a plate marked "Placeholder" (none does today; a test checks).

To add or replace images, name each file after its piece or cover (PNG, JPEG or WebP) and run, from `apps/discover`:

```bash
node scripts/import-sample-images.mjs <folder>
```

All 73 images were made with AI, by Claude writing the code that draws them. Nothing is traced, photographed or taken from the web:

- **Flash (30):** vector drawings.
- **Portfolio (40):** original drawings projected on a 3D body and rendered in Blender. The body is MakeHuman's base mesh (CC0). No real person is shown.
- **Studio covers (3):** 3D rooms modelled for this page, with the sample flash on the walls.

The portfolio and cover images can pass for photographs, so the pages always say they aren't: in the gallery's introduction, above every portfolio, under a studio's cover and on each piece's page. Keep that wording as long as these images are used. If a real, licensed photo replaces one, change the wording for it in `sample-piece-page.tsx` and on the profile.

A new portfolio image should be 4:5 and at least 1280 px wide, on an adult's skin, with no face and no identifying marks; a cover 4:3 and at least 1280 px wide, with no people, readable signs or real branding. Match the piece's `alt`, or update it. Don't imitate a named artist.
