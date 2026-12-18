import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { describe, test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { EMPTY_CALENDAR } from "../../src/booking/booking.ts";
import { intakeFormKey } from "../../src/intake/components/intake-mount.tsx";
import {
	InquiryFallback,
	InquirySection,
} from "../../src/studio/components/inquiry.tsx";
import type { InquiryState } from "../../src/studio/inquiry.ts";

const SITE_KEY = "1x00000000000000000000AA";
/** The booking flow's context (Prompt 6); the section renders the flow only in the browser. */
const BOOKING = {
	artists: [],
	styles: [],
	calendar: EMPTY_CALENDAR,
	artwork: null,
	address: "/book?artist=sita",
};
const CHANNELS = {
	whatsapp: "https://wa.me/9779812345678?text=Hi",
	email: "mailto:hello@black-needle.example?subject=Tattoo%20inquiry",
	instagram: null,
};
const OPEN: InquiryState = {
	kind: "open",
	studioName: "Black Needle",
	preferredArtist: null,
	artists: [{ id: "0199f000-0000-7000-8000-000000000048", name: "Sita Rai" }],
};

const section = (state: InquiryState) =>
	renderToStaticMarkup(
		createElement(InquirySection, {
			state,
			channels: CHANNELS,
			challengeSiteKey: SITE_KEY,
			booking: BOOKING,
		}),
	);

describe("the #inquiry section on the server", () => {
	test("renders TAT-48's chat links, never the form (it mounts after hydration)", () => {
		const html = section(OPEN);

		assert.equal((html.match(/<form[\s>]/g) ?? []).length, 0);
		assert.match(html, /Message on WhatsApp/);
		assert.match(html, /<h1 id="inquiry-title"/);
		assert.doesNotMatch(
			html,
			/challenges\.cloudflare\.com|1x00000000000000000000AA/,
		);
	});

	test("keeps the closed states as TAT-48 left them", () => {
		const closed = section({
			kind: "studio-closed",
			studioName: "Black Needle",
		});
		assert.match(
			closed,
			/<bdi>Black Needle<\/bdi> isn&#x27;t taking new inquiries right now\./,
		);
		assert.doesNotMatch(closed, /<form|Message on WhatsApp/);

		const artist = section({
			kind: "artist-closed",
			studioName: "Black Needle",
			artistName: "Sita Rai",
			studioOpen: true,
			closedMessage: null,
		});
		assert.match(
			artist,
			/<bdi>Sita Rai<\/bdi> isn&#x27;t taking new inquiries right/,
		);
		assert.match(artist, /href="\/book"/);
		assert.doesNotMatch(artist, /href="\/#inquiry"/);
		assert.doesNotMatch(artist, /<form/);
		// No message from the artist, no note.
		assert.doesNotMatch(artist, /class="note/);

		const said = section({
			kind: "artist-closed",
			studioName: "Black Needle",
			artistName: "Sita Rai",
			studioOpen: true,
			closedMessage: "Books open in March.",
		});
		assert.match(
			said,
			/<p class="note user-text measure" dir="auto">Books open in March\.<\/p>/,
		);
		// Under the artist's line, before the way to the studio's general request.
		assert.ok(said.indexOf("isn&#x27;t taking") < said.indexOf("note"));
		assert.ok(said.indexOf("note") < said.indexOf('href="/book"'));
	});

	test("a closed artist's section with the studio closed too offers no link", () => {
		const html = section({
			kind: "artist-closed",
			studioName: "Black Needle",
			artistName: "Sita Rai",
			studioOpen: false,
			closedMessage: "Books open in March.",
		});

		assert.doesNotMatch(html, /href=/);
		assert.match(html, /Books open in March\./);
	});
});

describe("the #inquiry section's panel (TAT-105)", () => {
	test("an open section is one column: the booking flow brings its own summary, so there is no panel (Prompt 6)", () => {
		const html = section(OPEN);

		assert.match(html, /^<div class="section">/);
		assert.match(
			html,
			/<section id="inquiry" class="inquiry" aria-labelledby="inquiry-title">/,
		);
		assert.doesNotMatch(html, /<aside |steps-panel-title/);
		// The strip's four titles only.
		assert.equal((html.match(/<li class="step">/g) ?? []).length, 4);
	});

	test("the section is the booking page's: the h1, the strip under it as an h2", () => {
		const html = section(OPEN);

		assert.match(
			html,
			/<h1 id="inquiry-title" class="section-title">Send your idea<\/h1>/,
		);
		assert.match(
			html,
			/<h2 id="steps-strip-title"[^>]*>How booking works<\/h2>/,
		);
		assert.doesNotMatch(html, /<h3/);
		assert.ok(
			html.indexOf("inquiry-title") < html.indexOf("steps-strip-title"),
			"the strip is under the h1",
		);
		assert.equal((html.match(/<h1/g) ?? []).length, 1);
	});

	test("without its heading (a theme's own opening names the form) it has no h1 and no strip", () => {
		const html = renderToStaticMarkup(
			createElement(InquirySection, {
				state: OPEN,
				channels: CHANNELS,
				challengeSiteKey: SITE_KEY,
				booking: BOOKING,
				headed: false,
			}),
		);

		assert.doesNotMatch(html, /<h1|steps-strip/);
		assert.match(html, /aria-labelledby="inquiry-title"/);
	});

	test("a closed section is headed by the h1 too, with no strip or panel", () => {
		const closed = section({
			kind: "studio-closed",
			studioName: "Black Needle",
		});

		assert.match(
			closed,
			/<h1 id="inquiry-title" class="section-title">Inquiries<\/h1>/,
		);
		assert.doesNotMatch(closed, /<h2|steps-strip|<aside/);
	});

	test("the steps are a list even where the sheet hides the numbers' list style (WebKit drops the semantics otherwise)", () => {
		const html = renderToStaticMarkup(
			createElement(InquirySection, {
				state: OPEN,
				channels: CHANNELS,
				challengeSiteKey: SITE_KEY,
				booking: BOOKING,
			}),
		);

		assert.equal(
			(html.match(/<ol class="steps" role="list">/g) ?? []).length,
			1,
		);
		assert.equal((html.match(/<ol /g) ?? []).length, 1);
	});

	test("a closed section has no panel and no steps", () => {
		for (const state of [
			{ kind: "studio-closed", studioName: "Black Needle" },
			{
				kind: "artist-closed",
				studioName: "Black Needle",
				artistName: "Sita Rai",
				studioOpen: true,
				closedMessage: null,
			},
		] as const) {
			const html = section(state);
			assert.doesNotMatch(html, /<aside|How booking works|step-title/);
			assert.match(html, /<section id="inquiry" class="inquiry" /);
		}
	});
});

describe("the mounted form belongs to the artist it is for (TAT-127)", () => {
	const SITA = { id: "0199f000-0000-7000-8000-000000000048", name: "Sita Rai" };
	const open = (preferredArtist: typeof SITA | null): typeof OPEN & object => ({
		...OPEN,
		preferredArtist,
	});

	test("a different artist, or none, is a different form", () => {
		const general = intakeFormKey(open(null));
		const sita = intakeFormKey(open(SITA));
		const other = intakeFormKey(
			open({ id: "0199f000-0000-7000-8000-000000000049", name: "Arjun" }),
		);

		assert.equal(general, "");
		assert.equal(sita, SITA.id);
		assert.equal(new Set([general, sita, other]).size, 3);
		// The same artist on a later render is the same form (nothing typed is lost).
		assert.equal(intakeFormKey(open(SITA)), sita);
	});

	test("IntakeMount keys the lazy form by it and by the piece asked about, so moving between /book addresses mounts a fresh one", () => {
		const text = readFileSync(
			new URL("../../src/intake/components/intake-mount.tsx", import.meta.url),
			"utf8",
		);

		assert.match(
			text,
			/key=\{`\$\{intakeFormKey\(props\.state\)\}\|\$\{props\.booking\.artwork\?\.id \?\? ""\}`\}/,
		);
	});
});

describe("the intake code", () => {
	const DIR = new URL("../../src/intake/", import.meta.url);
	const files = readdirSync(DIR, { recursive: true })
		.map(String)
		.filter((file) => /\.(ts|tsx)$/.test(file));
	const read = (file: string) => readFileSync(new URL(file, DIR), "utf8");

	test("keeps nothing in the browser, tracks nothing, renders no raw HTML", () => {
		for (const file of files) {
			const text = read(file);
			for (const banned of [
				"localStorage",
				"sessionStorage",
				"indexedDB",
				"document.cookie",
				"sendBeacon",
				"dangerouslySetInnerHTML",
				"style={",
				"target=",
				"posthog",
				"gtag",
			]) {
				assert.ok(!text.includes(banned), `${file}: ${banned}`);
			}
		}
	});

	test("its pure modules touch no DOM and no React", () => {
		for (const file of [
			"copy.ts",
			"rules.ts",
			"images.ts",
			"references.ts",
			"submission.ts",
			"problems.ts",
			"challenge.ts",
			"submit-flow.ts",
		]) {
			assert.doesNotMatch(
				read(file),
				/from "react"|@tanstack\/react|\bdocument\.|\bwindow\./,
				file,
			);
		}
	});

	test("never names a setting the browser must not see", () => {
		for (const file of files) {
			assert.doesNotMatch(
				read(file),
				/TURNSTILE_(SITE|SECRET)_KEY|process\.env/,
				file,
			);
		}
	});
});

describe("a flash request's section (TAT-129)", () => {
	const FLASH_STATE: InquiryState = {
		kind: "open",
		studioName: "Black Needle",
		preferredArtist: {
			id: "0199f000-0000-7000-8000-000000000048",
			name: "Sita Rai",
		},
		artists: [{ id: "0199f000-0000-7000-8000-000000000048", name: "Sita Rai" }],
		start: { idea: "The Moth flash", approximateSize: "About 3 in" },
		flashDesignId: "0199f000-0000-7000-8000-000000000001",
	};

	test("asks for the design: the h1, the intro between the h1 and the strip, the fallback naming the idea", () => {
		const html = renderToStaticMarkup(
			createElement(InquirySection, {
				state: FLASH_STATE,
				channels: CHANNELS,
				challengeSiteKey: SITE_KEY,
				booking: BOOKING,
				intro: createElement("div", { className: "flash-summary" }, "Moth"),
			}),
		);

		assert.match(
			html,
			/<h1 id="inquiry-title" class="section-title">Ask for this design<\/h1><div class="flash-summary">Moth<\/div>/,
		);
		assert.ok(html.indexOf("flash-summary") < html.indexOf("steps-strip"));
		assert.match(
			html,
			/Ask <bdi>Black Needle<\/bdi> for <bdi>The Moth flash<\/bdi>: say where it goes and the dates that suit you\./,
		);
	});

	test("a custom request keeps its h1 and has no intro", () => {
		const html = section(OPEN);

		assert.match(
			html,
			/<h1 id="inquiry-title" class="section-title">Send your idea<\/h1>/,
		);
	});

	test("the form is keyed by the design, so a design's form and the artist's custom form are two mounts", () => {
		const custom: InquiryState = { ...FLASH_STATE };
		delete (custom as { flashDesignId?: string }).flashDesignId;

		assert.notEqual(intakeFormKey(FLASH_STATE), intakeFormKey(custom));
		assert.equal(
			intakeFormKey(FLASH_STATE),
			"flash:0199f000-0000-7000-8000-000000000001",
		);
		assert.equal(intakeFormKey(custom), "0199f000-0000-7000-8000-000000000048");
	});
});

describe("while the form loads, and when it can't (booking form loading)", () => {
	const SITA = { id: "0199f000-0000-7000-8000-000000000048", name: "Sita Rai" };
	const GENERAL = OPEN as Extract<InquiryState, { kind: "open" }>;
	const FLASH: Extract<InquiryState, { kind: "open" }> = {
		kind: "open",
		studioName: "Black Needle",
		preferredArtist: SITA,
		artists: [SITA],
		start: { idea: "The Moth flash", approximateSize: "About 3 in" },
		flashDesignId: "0199f000-0000-7000-8000-000000000001",
	};
	const failed = (state: Extract<InquiryState, { kind: "open" }>) =>
		renderToStaticMarkup(
			createElement(InquiryFallback, {
				state,
				channels: CHANNELS,
				address: "/book?artist=sita",
				status: "failed",
			}),
		);
	const assertChatLinks = (html: string) => {
		assert.match(html, /href="https:\/\/wa\.me\/9779812345678\?text=Hi"/);
		assert.match(html, /href="mailto:hello@black-needle\.example/);
	};

	test("the server's page says the form is loading, with the chat links beside it", () => {
		for (const state of [GENERAL, FLASH]) {
			const html = section(state);
			assert.match(html, /<output[^>]*>Loading the request form…</);
			assertChatLinks(html);
		}
	});

	test("without JavaScript the loading line goes and a message says how to ask", () => {
		const html = section(FLASH);
		const noscript = /<noscript>(.*?)<\/noscript>/.exec(html)?.[1] ?? "";

		assert.match(noscript, /<style>\.intake-wait\{display:none\}<\/style>/);
		assert.match(noscript, /needs JavaScript/);
		assertChatLinks(html.replace(/<noscript>.*?<\/noscript>/, ""));
	});

	test("a page whose script never arrives still offers Try again: the sheet reveals it, no script does", () => {
		const html = section(FLASH);
		assert.match(
			html,
			/<p class="intake-wait-slow">[^<]*<a class="text-link" href="\/book\?artist=sita">Try again<\/a>/,
		);

		const css = readFileSync(
			new URL("../../src/styles.css", import.meta.url),
			"utf8",
		);
		assert.match(
			css,
			/\.intake-wait-slow \{[^}]*visibility: hidden;[^}]*animation: intake-reveal 0s 10s forwards;/,
		);
		assert.match(
			css,
			/@keyframes intake-reveal \{\s*to \{ visibility: visible; \}/,
		);
	});

	test("a form that failed says so, with Try again at the same address and the chat links", () => {
		for (const state of [GENERAL, FLASH]) {
			const html = failed(state);
			assert.match(html, /role="alert"/);
			assert.match(html, /The request form didn&#x27;t load\./);
			// This page's own address, so what was picked stays picked.
			assert.match(
				html,
				/<a class="action action-primary" href="\/book\?artist=sita">Try again<\/a>/,
			);
			assertChatLinks(html);
			assert.doesNotMatch(html, /Loading the request form/);
		}
		assert.match(failed(FLASH), /The design you picked stays picked\./);
		assert.doesNotMatch(failed(GENERAL), /design you picked/);
	});

	test("the alert's text links are coloured as text, its Try again button is not (violet words on a violet button)", () => {
		const css = readFileSync(
			new URL("../../src/styles.css", import.meta.url),
			"utf8",
		);
		const linkRules = css.match(/\.intake-alert a[^,{]*/g) ?? [];
		assert.deepEqual(
			linkRules.map((rule) => rule.trim()),
			[".intake-alert a:not(.action)"],
		);
	});

	test("IntakeMount shows the loading view until the form is here and the failed view when its chunk isn't", () => {
		const text = readFileSync(
			new URL("../../src/intake/components/intake-mount.tsx", import.meta.url),
			"utf8",
		);
		assert.match(text, /if \(!hydrated\) return loading;/);
		assert.match(text, /<FallbackOnError fallback=\{failed\}>/);
		assert.match(text, /<Suspense fallback=\{loading\}>/);
	});
});
