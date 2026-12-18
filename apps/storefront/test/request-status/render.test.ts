import assert from "node:assert/strict";
import { describe, test } from "node:test";
import {
	createTattooClient,
	type InquiryStatus,
	type InquiryStatusState,
	TattooApiError,
} from "@tattoo-drip/sdk";
import * as React from "react";
import { createElement } from "react";
import { RequestStatusAt } from "../../src/request-status/components/request-status-screen.tsx";
import type { RequestStatusShell } from "../../src/request-status/loader.ts";
import { problemOf } from "../../src/request-status/view.ts";
import { hrefs, textOf } from "../deposit/html.ts";
import { renderWithStatus } from "./providers.tsx";

// The workspace packages are compiled with the classic JSX runtime here.
Object.assign(globalThis, { React });

const TOKEN = "S".repeat(43);
const client = createTattooClient({
	baseUrl: "https://api.example.com",
	tenant: "black-needle",
	fetch: () => Promise.reject(new Error("the tests never fetch")),
});
const SHELL: RequestStatusShell = {
	studioName: "Black Needle",
	timezone: "Asia/Kathmandu",
	logo: null,
	contact: [
		{
			kind: "whatsapp",
			label: "WhatsApp",
			href: "https://wa.me/9779812345678",
		},
	],
};
const STATUS: InquiryStatus = {
	reference: "K7MP3Q",
	submittedAt: "2026-12-18T06:00:00.000Z",
	state: "received",
	artistName: "Sita Rai",
	preferredDates: "Sat 2 Jan, mornings",
	nextSession: null,
};

const LINK = `https://black-needle.example/request-status#${TOKEN}`;
const page = (over: Partial<InquiryStatus> = {}, address = LINK) =>
	renderWithStatus(
		client,
		TOKEN,
		{ data: { ...STATUS, ...over } },
		createElement(RequestStatusAt, { address, shell: SHELL }),
	);
/** Each milestone's words and whether it is done, now or still to come. */
const milestones = (html: string) =>
	[...html.matchAll(/<li class="status-step" data-step="(\w+)"/g)].map(
		([, step]) => step,
	);

describe("a request's status page", () => {
	test("a new request: its reference, when it was sent, what was asked, and that the dates are not confirmed", () => {
		const html = page();
		const text = textOf(html);

		assert.match(
			html,
			/<h1[^>]*>Your request to <bdi>Black Needle<\/bdi><\/h1>/,
		);
		assert.match(text, /Black Needle has your request\./);
		assert.match(text, /K7MP3Q/);
		assert.match(html, /aria-label="Copy reference"/);
		assert.match(text, /18 Dec 2026, 11:45 am/);
		assert.match(text, /Sita Rai/);
		assert.match(text, /Sat 2 Jan, mornings/);
		assert.match(text, /Not confirmed: Black Needle replies with a time\./);
		assert.deepEqual(milestones(html), ["done", "now", "next", "next", "next"]);
	});

	test("each state has its own words and milestones", () => {
		const seen = new Map<string, string>();
		for (const [state, done] of [
			["received", 1],
			["reviewing", 2],
			["quoted", 2],
			["on_hold", 2],
			["deposit_pending", 3],
			["booked", 4],
			["in_progress", 4],
			["healing", 5],
			["completed", 5],
		] as [InquiryStatusState, number][]) {
			const html = page({ state });
			const title = /class="deposit-state-title"[^>]*>(.*?)<\/p>/.exec(
				html,
			)?.[1];
			assert.ok(title, state);
			assert.ok(!seen.has(title), `${state} says what ${seen.get(title)} says`);
			seen.set(title, state);
			assert.equal(
				milestones(html).filter((step) => step === "done").length,
				done,
				state,
			);
			assert.equal(milestones(html).length, 5);
		}
	});

	test("a closed request shows no milestones and no dates to wait for, only how to reach the studio", () => {
		const html = page({ state: "closed" });

		assert.match(textOf(html), /This request is closed\./);
		assert.deepEqual(milestones(html), []);
		assert.doesNotMatch(html, /Preferred dates/);
		assert.doesNotMatch(html, /declin|reject|cancel/i);
		assert.ok(hrefs(html).includes("https://wa.me/9779812345678"));
	});

	test("a booked request shows the confirmed session in the studio's time, and no longer the preferred dates", () => {
		const html = page({
			state: "booked",
			nextSession: {
				kind: "tattoo",
				startsAt: "2027-01-02T05:15:00.000Z",
				artistName: "Sita Rai",
			},
		});

		assert.match(
			html,
			/<dt>Your session<\/dt><dd><time dateTime="2027-01-02T05:15:00\.000Z">Sat 2 Jan 2027, 11:00 am<\/time><\/dd>/,
		);
		assert.doesNotMatch(html, /Preferred dates|Not confirmed/);
	});

	test("booked with no session ahead (missed, cancelled, or over and not recorded yet) never says a session is booked", () => {
		const consultation = {
			kind: "consultation",
			startsAt: "2026-12-20T05:15:00.000Z",
			artistName: null,
		} as const;
		for (const nextSession of [null, consultation]) {
			const text = textOf(page({ state: "booked", nextSession }));

			assert.doesNotMatch(text, /Your session is booked/);
			assert.match(text, /You're booked with Black Needle\./);
			assert.match(text, /Message Black Needle to check your session time/);
		}
	});

	test("a client who may have paid already is not told to pay", () => {
		const text = textOf(page({ state: "deposit_pending" }));

		assert.match(
			text,
			/If a deposit is still due, use the link they sent you\./,
		);
		assert.doesNotMatch(text, /pay it/);
	});

	test("the step ahead is called next, not now: nobody has started it", () => {
		const html = page();

		assert.match(
			html,
			/data-step="now" aria-current="step"><span>Taken on by the studio<\/span><span[^>]*>Next<\/span>/,
		);
		assert.doesNotMatch(textOf(html), /Now/);
	});

	test("a consultation before booking shows beside the dates still waiting for an answer", () => {
		const html = page({
			state: "reviewing",
			nextSession: {
				kind: "consultation",
				startsAt: "2026-12-20T05:15:00.000Z",
				artistName: null,
			},
		});

		assert.match(html, /<dt>Your consultation<\/dt>/);
		assert.match(html, /<dt>Preferred dates<\/dt>/);
	});

	test("a state a newer API added still says something true", () => {
		const html = page({ state: "teleported" as InquiryStatusState });

		assert.match(textOf(html), /Black Needle has your request\./);
	});

	test("the server, and a browser still hydrating, shows the loading shell and asks for nothing", () => {
		const html = renderWithStatus(
			client,
			TOKEN,
			{},
			createElement(RequestStatusAt, { address: undefined, shell: SHELL }),
		);

		assert.match(html, /aria-busy="true"/);
		assert.match(html, /<noscript>.*JavaScript.*<\/noscript>/);
		assert.doesNotMatch(html, /S{43}/);
	});

	test("a broken link, and one the API refuses, say the same and how to reach the studio", () => {
		const broken = page(
			{},
			"https://black-needle.example/request-status#nonsense",
		);
		const refused = renderWithStatus(
			client,
			TOKEN,
			{
				data: STATUS,
				error: new TattooApiError(404, {
					code: "not_found",
					message: "Not found.",
				}),
			},
			createElement(RequestStatusAt, { address: LINK, shell: SHELL }),
		);

		for (const html of [broken, refused]) {
			assert.match(html, /<h1[^>]*>This link doesn&#x27;t work<\/h1>/);
			assert.ok(hrefs(html).includes("https://wa.me/9779812345678"));
			assert.doesNotMatch(html, /K7MP3Q|Sita/);
		}
	});

	test("a failed or paused first read is a problem to retry; a failed refresh keeps the status, a dead link never does", () => {
		const idle = { data: undefined, error: null, fetchStatus: "idle" } as const;
		const refusal = (status: number) => new TattooApiError(status);

		assert.equal(problemOf({ ...idle, fetchStatus: "fetching" }), null);
		assert.equal(problemOf({ ...idle, fetchStatus: "paused" }), "failed");
		assert.equal(problemOf({ ...idle, error: new Error("offline") }), "failed");
		assert.equal(problemOf({ ...idle, error: refusal(429) }), "limited");
		assert.equal(problemOf({ ...idle, error: refusal(404) }), "dead");
		const shown = { ...idle, data: STATUS };
		assert.equal(problemOf({ ...shown, error: refusal(503) }), null);
		assert.equal(problemOf({ ...shown, error: refusal(404) }), "dead");
	});

	test("the page says how to keep it, and who can see it, with the token in no attribute of the page", () => {
		const html = page();

		assert.match(textOf(html), /Anyone with this link can see this page/);
		assert.match(html, /aria-label="Copy link"/);
		assert.doesNotMatch(html, /S{43}/);
	});
});
