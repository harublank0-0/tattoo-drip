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

Files are in `apps/discover/public/sample-art` as 320, 640 and 1280 px JPEGs, the platform's copy sizes. `src/lib/sample-images.json` lists the ones that exist: a piece not in it shows a plate marked "Placeholder".

To add or replace images, name each file after its piece or cover (PNG, JPEG or WebP) and run, from `apps/discover`:

```bash
node scripts/import-sample-images.mjs <folder>
```

The 30 flash designs are original drawings made with AI (written as vector code by Claude, not traced or copied).

## Photo brief

Still to supply: 40 portfolio photos and 3 studio covers.

Portfolio photos: portrait, 4:5, at least 1280 × 1600 px. A believable healed or fresh tattoo on an adult, shown close enough to read, following the body's curve. Natural skin texture with pores, hair and small marks, and the skin tone named in the row. No faces, jewellery, logos, watermarks or text except where lettering is the subject. Don't imitate a named artist. Keep one artist's photos in the same light and setting.

Pages describe these as AI-generated images. If a real, licensed photo is used instead, change that wording in `sample-piece-page.tsx` and the gallery's introduction.

### Suvani Bajra

Look: Overcast window light, neutral grey wall, crisp black ink. Straight-on angle so the geometry reads true.

| File | Photo |
|---|---|
| `courtyard-grid` | Black geometric lattice of nine linked squares on a medium-brown outer forearm, narrowing towards the elbow. Nine linked squares that tighten towards the elbow, so the pattern seems to fold when the arm bends. |
| `salt-and-soot` | Rounded shoulder cap tattoo fading from solid black at the top to scattered single dots on deep brown skin. A shoulder cap that fades from solid black to single dots over about a hand's width. |
| `nine-thresholds` | Column of nested geometric doorway shapes in fine black line and dot shading along the upper spine of a light-brown back. Nested doorways running down the spine, each one a little plainer than the last. |
| `tile-cuff` | Black band of repeating square tiles around a tan wrist, with a single blank tile on the inner side. A repeating tile band with one tile left empty on the inside of the wrist. |

### Tashin Ghale

Look: Bright, airy daylight, pale background, plenty of empty skin around a very fine line.

| File | Photo |
|---|---|
| `far-shore` | Single fine black line forming a hill and its reflection below the collarbone on light-brown skin. One unbroken line that is a hill going one way and its reflection coming back. |
| `rain-on-the-way` | Small fine line cloud with slanted rain strokes on the inside of a pale tan forearm. A low cloud and eleven slanted strokes, spaced wider as they fall. |
| `terrace-steps` | Parallel fine contour lines suggesting terraced fields curving along the ribs of a medium-brown torso. Contour lines of a terraced slope, following the curve of the ribs. |
| `last-boat-in` | Tiny single-line rowing boat with a trailing rope above the ankle bone on deep brown skin. A boat the length of a thumbnail, with its rope trailing to the ankle bone. |

### Rewan Chaulagai

Look: Warm afternoon light, slightly saturated, close crop, thick outlines and flat colour.

| File | Photo |
|---|---|
| `matchbox-tiger` | Bold traditional tattoo of a matchbox-label tiger in red, yellow and black on a medium-brown thigh. A tiger in the flat, startled style of an old matchbox label, framed and numbered. |
| `sunday-rooster` | Bold traditional rooster tattoo with red, yellow and green tail feathers on a tan calf. Chest out, one foot up, tail feathers in three colours and a lot of black. |
| `lantern-in-a-gale` | Traditional storm lantern tattoo with thick black outlines and a yellow flame on a deep brown forearm. A storm lantern leaning hard to the left with the flame still upright. |
| `two-of-hearts` | Traditional tattoo of a creased two of hearts playing card in two different reds on a light-brown upper arm. A playing card with a bent corner. The second heart has been coloured in the wrong red. |

### Meher Kapali

Look: Soft side light, cream background, lettering level with the frame. Check every character against the text given.

| File | Photo |
|---|---|
| `aama-in-one-stroke` | The Devanagari word आमा in flowing black brush lettering on the inside of a light-brown forearm. The word for mother in Devanagari, written without lifting the brush until the last vowel. |
| `north-south` | Heavy black block letters reading North and South across two tan forearms held side by side. Two words that share one long crossbar, readable from either side of the arm. |
| `shopfront-seven` | Large Devanagari numeral seven with a solid black drop shadow on the back of a deep brown calf. A hand-painted numeral ७ with a drop shadow cut from solid black. |
| `margin-note` | One line of small handwritten black lettering along the outer edge of a medium-brown foot. Four small words in a plain hand, set along the edge of the foot like a pencilled reminder. |

### Anvi Rajkarni

Look: Dim warm lamp light, dark plum backdrop; plum, rose, teal and old gold ink.

| File | Photo |
|---|---|
| `atlas-at-rest` | Neo-traditional moth tattoo in plum, teal and gold spread across the upper chest on light-brown skin. A broad moth settled across the sternum, wing tips following the collarbones. |
| `magpie-with-a-key` | Neo-traditional blue magpie holding a brass key in its beak, on a deep brown upper arm. A blue magpie holding a small brass key. Nobody has said what it opens. |
| `orchid-after-rain` | Neo-traditional rose and plum orchid with water drops on the side of a tan thigh. A wild orchid with heavy drops along the lower petals, stem wrapping to the back of the knee. |
| `snail-parade` | Three neo-traditional snails with ornate coloured shells in a row along a medium-brown forearm. Three snails, three shells, one direction. The smallest is winning. |

### Dorjen Moktan

Look: Low-key light, near-black backdrop, solid matte black ink with stippled edges.

| File | Photo |
|---|---|
| `burnt-field` | Solid black panel with grass stems left as bare skin on a light-brown outer calf. Grass stems left as bare skin inside a solid black panel. |
| `river-at-night` | Wide curving black river shape with dot-shaded edges running down a tan upper arm. A wide black curve from shoulder to elbow, its banks shaded in thousands of dots. |
| `seed-head` | Dotwork poppy seed head with dense stippled shadow on a deep brown shoulder blade. A dry poppy head at three times life size, with the shadow side in dense stipple. |
| `over-the-old-name` | Cover-up tattoo of overlapping solid black leaves with narrow skin gaps on a medium-brown inner forearm. A cover-up built from overlapping black leaves, with the lightest gaps placed where the old lines weren't. |

### Yeshi Thakuri

Look: Clean morning daylight, pale wood background, framed wide enough to show the flow around the body.

| File | Photo |
|---|---|
| `upstream` | Japanese half sleeve tattoo of an orange and white koi swimming up through grey water bands on a tan arm. A half sleeve with a single koi against the current and three bands of grey water. |
| `first-frost` | Japanese chrysanthemums on dark wind bars from shoulder to upper chest on light-brown skin. Chrysanthemums with their outer petals starting to curl, set on plain dark wind bars. |
| `crane-over-reeds` | Japanese crane with fanned wings above reeds across a medium-brown upper back. A crane banking low, wing feathers fanned to follow the shoulder blade. |
| `storm-break` | Japanese finger waves in deep blue rising from the ankle to below the knee on a deep brown leg. Finger waves climbing from the ankle, thinning to spray below the knee. |

### Bimarsh Pun

Look: One soft light from the left, light grey background, smooth grey tones and no outlines.

| File | Photo |
|---|---|
| `old-dog-listening` | Black and grey realistic portrait of an old dog with one raised ear on a light-brown thigh. A grey-muzzled dog with one ear up. The whiskers are bare skin. |
| `hands-at-work` | Black and grey realistic tattoo of two hands threading a needle on a deep brown upper arm. Two hands threading a needle, cropped tight at the wrists. |
| `someone-imagined` | Black and grey portrait of an imagined older face lit from one side on a tan calf. A portrait study of a face that belongs to nobody, half lost in shadow. |
| `rhino-in-mist` | Black and grey realistic one-horned rhino fading into bare skin on a medium-brown shoulder blade. A one-horned rhino from the shoulder up, dissolving into bare skin where the mist begins. |

### Nilima Chaudhari

Look: Cheerful daylight, white background, translucent colour washes with a thin black line.

| File | Photo |
|---|---|
| `sunbird-blur` | Watercolour sunbird tattoo with blurred green and crimson wings on a tan shoulder. A hovering sunbird whose wings are only colour, with no line at all. |
| `field-after-harvest` | Watercolour field in ochre and grey washes with five thin black stalks on a light-brown forearm. Ochre and grey washes with five thin stalks still standing. |
| `papaya-half` | Watercolour halved papaya tattoo in orange and pink with black seeds on a deep brown upper arm. A cut papaya, seeds in solid black and the flesh allowed to run. |
| `kite-weather` | Watercolour patch of blue sky with a small red kite and a long string on a medium-brown inner forearm. One red kite in a big loose patch of blue, its string ending at the wrist. |

### Ojas Adhikary

Look: Even, shadowless light, plain white background, precise thin lines and hatching.

| File | Photo |
|---|---|
| `plan-of-a-leaf` | Minimal technical-drawing style leaf with thin construction lines on a deep brown inner forearm. A leaf drawn like an engineering sheet, with centre lines and no dimensions. |
| `stairwell` | Geometric square spiral staircase in black line around the elbow of a light-brown arm. A square spiral of steps going down, or up if you turn your arm over. |
| `folded-fox` | Geometric paper-fold fox made of hatched and solid facets on a tan outer calf. Eleven facets, two of them solid. The tail is a single triangle. |
| `star-into-map` | Geometric cover-up tattoo of a star at the centre of a wide map-like grid on a medium-brown shoulder. A cover-up where a faded star became the centre of a much larger grid. |

### Studio covers

Landscape, 4:3, at least 1600 px wide. An empty room: no people, no readable signs, no real branding.

| File | Photo |
|---|---|
| `cover-kalo-phool` | Dark-walled tattoo studio with two black chairs, warm low lamps and a window full of ferns. A third-floor room with dark walls, low lamps over each chair and ferns in the only window. It is quiet enough to hear the machines. Friends are welcome, two at a time. |
| `cover-lamo-din` | Bright tattoo studio with tall windows, pale wood floor, two padded benches and a long drawing table. A wide ground-floor room with tall windows on the river side, pale wood floors and a long table for drawing. Mornings are bright and calm. Afternoons usually involve a radio. |
| `cover-purano-pul` | Tiled courtyard of a small tattoo house with watercolour paintings drying on a line and two open doors. A two-room house with a tiled courtyard, open doors and paintings drying on a line. Nilima's side is cheerful chaos. Ojas labels the shelves. |
