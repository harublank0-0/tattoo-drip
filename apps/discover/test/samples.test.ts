import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { after, before, describe, test } from "node:test";
import { paths } from "../src/lib/routes.ts";
import { SAMPLE_ARTISTS, SAMPLE_STUDIOS } from "../src/lib/sample-data.ts";
import { SAMPLE_LABELS } from "../src/lib/sample-types.ts";
import {
	SAMPLE_STYLES,
	sampleArtist,
	sampleGallery,
	samplePiece,
	sampleStudio,
} from "../src/lib/samples.ts";
import {
	assertInternalLinksExist,
	type Discover,
	skip,
	startDiscover,
	text,
} from "./built-server.ts";
import { type StubApi, stubApi } from "./stub-api.ts";

/** The sample gallery (docs/discover/sample-gallery.md): its dataset, then its pages on the built server. */

const LABEL = SAMPLE_LABELS.en;
const TATTOOS = SAMPLE_ARTISTS.flatMap((each) => each.portfolio);
const FLASH = SAMPLE_ARTISTS.flatMap((each) => each.flash);
const PAGES = [
	paths.samples(),
	...SAMPLE_ARTISTS.map((each) => paths.sampleArtist(each.slug)),
	...SAMPLE_STUDIOS.map((each) => paths.sampleStudio(each.slug)),
	...TATTOOS.map((each) => paths.sampleTattoo(each.slug)),
	...FLASH.map((each) => paths.sampleFlash(each.slug)),
];

describe("the sample dataset", () => {
	test("four solo artists and three studios of two; 4 tattoos and 3 designs each", () => {
		assert.equal(SAMPLE_ARTISTS.filter((each) => !each.studio).length, 4);
		assert.equal(SAMPLE_STUDIOS.length, 3);
		for (const studio of SAMPLE_STUDIOS)
			assert.equal(sampleStudio(studio.slug)?.residents.length, 2);
		assert.equal(SAMPLE_ARTISTS.length, 10);
		for (const artist of SAMPLE_ARTISTS) {
			assert.ok(artist.portfolio.length >= 4, artist.slug);
			assert.ok(artist.flash.length >= 3, artist.slug);
			for (const design of artist.flash) assert.ok(design.size, design.slug);
		}
	});

	test("slugs are unique, so an address and an image file mean one thing", () => {
		const slugs = [
			...SAMPLE_ARTISTS,
			...SAMPLE_STUDIOS,
			...TATTOOS,
			...FLASH,
		].map((each) => each.slug);
		assert.equal(new Set(slugs).size, slugs.length);
	});

	test("styles are the platform's own, and a piece keeps to its artist's", async () => {
		const source = await readFile(
			new URL("../../platform/app/modules/artists/styles.ts", import.meta.url),
			"utf8",
		);
		const platform = new Map(
			[...source.matchAll(/slug: "([^"]+)",\s*name: "([^"]+)"/g)].map(
				(match) => [match[1], match[2]],
			),
		);
		for (const [slug, name] of Object.entries(SAMPLE_STYLES))
			assert.equal(platform.get(slug), name, slug);
		for (const artist of SAMPLE_ARTISTS) {
			assert.ok(artist.styles.length <= 5);
			for (const slug of artist.styles) assert.ok(SAMPLE_STYLES[slug], slug);
			for (const piece of [...artist.portfolio, ...artist.flash])
				for (const slug of piece.styles)
					assert.ok(artist.styles.includes(slug), `${piece.slug}: ${slug}`);
		}
	});

	test("every piece and studio cover has its image and copies", () => {
		const images = [
			...FLASH.map((each) => samplePiece("flash", each.slug)?.piece.image),
			...TATTOOS.map((each) => samplePiece("tattoo", each.slug)?.piece.image),
			...SAMPLE_STUDIOS.map((each) => sampleStudio(each.slug)?.cover),
		];
		assert.equal(images.length, 73);
		for (const image of images) {
			assert.ok(image);
			for (const each of [image, ...(image.variants ?? [])])
				assert.ok(
					existsSync(new URL(`../public${each.url}`, import.meta.url)),
					each.url,
				);
		}
	});

	test("a studio's gallery credits each piece to the artist who has it", () => {
		for (const studio of SAMPLE_STUDIOS) {
			const page = sampleStudio(studio.slug);
			assert.ok(page);
			assert.equal(page.portfolio.length, 8);
			assert.equal(page.flash.length, 6);
			for (const piece of [...page.portfolio, ...page.flash]) {
				const own = sampleArtist(piece.artist.slug);
				assert.equal(own?.studio?.slug, studio.slug);
				assert.ok(
					own?.[piece.kind === "flash" ? "flash" : "portfolio"].some(
						(each) => each.slug === piece.slug,
					),
					piece.slug,
				);
			}
		}
		assert.equal(sampleGallery().wall.length, 10);
	});

	test("no contact details, links or prices in the text", () => {
		const words = JSON.stringify([SAMPLE_ARTISTS, SAMPLE_STUDIOS]);
		assert.doesNotMatch(words, /https?:|www\.|@|\+977|\d{7,}|NPR|Rs\.?\s?\d/);
	});

	test("the labels are the agreed words, in English and Nepali", () => {
		assert.deepEqual(SAMPLE_LABELS, {
			en: {
				artist: "Sample profile · Fictional tattoo artist",
				studio: "Sample profile · Fictional tattoo studio",
			},
			ne: {
				artist: "नमुना प्रोफाइल · काल्पनिक ट्याटु कलाकार",
				studio: "नमुना प्रोफाइल · काल्पनिक ट्याटु स्टुडियो",
			},
		});
	});
});

describe("the sample gallery on the built server", { skip }, () => {
	let api: StubApi;
	let discover: Discover;
	const main = (page: string) =>
		page.slice(page.indexOf("<main"), page.indexOf("</main>"));
	before(async () => {
		api = await stubApi(20);
		discover = await startDiscover(api.url, { DISCOVER_INDEXING: "on" });
	});
	after(() => {
		discover?.child.kill();
		api?.close();
	});

	test("every page answers directly, labelled, noindex, and can't start a booking", async () => {
		api.requests.length = 0;
		for (const path of PAGES) {
			const response = await discover.get(path);
			assert.equal(response.status, 200, path);
			assert.equal(response.headers.get("x-robots-tag"), "noindex, follow");
			const page = await response.text();
			const body = main(page);
			assertInternalLinksExist(page);
			assert.ok(
				body.includes(path.includes("/studios/") ? LABEL.studio : LABEL.artist),
				path,
			);
			assert.equal(page.match(/<h1[\s>]/g)?.length, 1, path);
			assert.doesNotMatch(body, /<form|<button/, path);
			const links = [...body.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
			for (const href of links)
				assert.match(
					href as string,
					/^(#|\/$|\/samples(\/|$)|\/explore\/(artists|studios)$)/,
					`${path}: ${href}`,
				);
			assert.doesNotMatch(page, /application\/ld\+json/, path);
		}
		assert.deepEqual(api.requests, [], "a sample page read the live API");
	});

	test("every card on the gallery has its label", async () => {
		const page = main(await (await discover.get(paths.samples())).text());
		const count = (kind: string) =>
			page.split(`data-sample-label="${kind}"`).length - 1;
		assert.equal(count("artist"), 10);
		assert.equal(count("studio"), 3);
	});

	test("artwork and flash pages say the profile is fictional and what the image is", async () => {
		const flash = text(
			await (await discover.get(paths.sampleFlash("window-rose"))).text(),
		);
		assert.match(flash, /AI-generated image belongs to a fictional sample/);
		const tattoo = text(
			await (await discover.get(paths.sampleTattoo("courtyard-grid"))).text(),
		);
		assert.match(tattoo, /AI-generated image belongs to a fictional sample/);
		assert.match(tattoo, /not a photograph/);
	});

	test("unknown samples are 404s, and samples aren't live profiles", async () => {
		for (const path of [
			paths.sampleArtist("nobody"),
			paths.sampleStudio("suvani-bajra"),
			paths.sampleTattoo("window-rose"),
			paths.sampleFlash("courtyard-grid"),
			paths.independentArtist("suvani-bajra"),
			paths.studio("kalo-phool"),
			paths.studioArtist("kalo-phool", "anvi-rajkarni"),
		])
			assert.equal((await discover.get(path)).status, 404, path);
	});

	test("no live list, search, feed or sitemap holds a sample", async () => {
		const names = [...SAMPLE_ARTISTS, ...SAMPLE_STUDIOS].map((e) => e.name);
		for (const path of [
			paths.studios(),
			paths.artists(),
			paths.tattoos(),
			paths.freshInk(),
			`${paths.artists()}?q=Suvani`,
			`${paths.studios()}?q=Kalo`,
			paths.location("NP"),
			"/sitemap.xml",
			"/sitemaps/static.xml",
			"/sitemaps/artists.xml",
			"/sitemaps/studios.xml",
			"/sitemaps/tattoos.xml",
		]) {
			const page = await (await discover.get(path)).text();
			for (const name of names) assert.ok(!page.includes(name), path + name);
			if (path.endsWith(".xml")) assert.doesNotMatch(page, /\/samples/);
		}
	});

	test("the homepage leads to the gallery: under the hero while listings are few, later when not", async () => {
		const at = (page: string, id: string) => page.indexOf(`id="${id}"`);
		const full = await (await discover.get("/")).text();
		assert.ok(at(full, "samples-title") > at(full, "studios-title"));
		assert.equal(full.split('data-sample-label="artist"').length - 1, 4);
		const sparseApi = await stubApi(3);
		const sparse = await startDiscover(sparseApi.url, {
			DISCOVER_MARKETS: "NP,IN",
		});
		try {
			const home = await (await sparse.get("/")).text();
			assert.ok(at(home, "samples-title") > 0);
			assert.ok(at(home, "samples-title") < at(home, "studios-title"));
			// Imagined in Nepal: never in the place of another country's listings.
			const india = await (await sparse.get("/?country=IN")).text();
			assert.equal(at(india, "samples-title"), -1);
			const list = await (await sparse.get(paths.studios())).text();
			assert.match(list, /See sample profiles/);
			const crowded = await (await discover.get(paths.studios())).text();
			assert.doesNotMatch(crowded, /See sample profiles/);
			assert.doesNotMatch(
				await (await sparse.get(paths.tattoos())).text(),
				/See sample profiles/,
			);
			sparseApi.scenario.count = 0;
			assert.match(
				await (await sparse.get(paths.tattoos())).text(),
				/See sample profiles/,
			);
		} finally {
			sparse.child.kill();
			sparseApi.close();
		}
	});
});
