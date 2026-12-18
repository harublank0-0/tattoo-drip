import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { describe, test } from "node:test";
import {
	REQUEST_STATUS_HEADERS,
	requestStatusHead,
} from "../../src/request-status/seo.ts";
import {
	INQUIRY_TOKEN,
	readInquiryToken,
	requestStatusHref,
} from "../../src/request-status/token.ts";
import { isUnthemedPage } from "../../src/studio/theme/html.ts";

/*
 * What must never come into the status page's code: the token stays in the
 * URL's fragment and the API's X-Inquiry-Token header, nowhere else; the page
 * is never stored or indexed.
 */

const SRC = new URL("../../src/", import.meta.url);
const STATUS = new URL("request-status/", SRC);
const files = () =>
	readdirSync(STATUS, { recursive: true })
		.map(String)
		.filter((file) => /\.(ts|tsx)$/.test(file))
		.sort();
const read = (file: string) => readFileSync(new URL(file, STATUS), "utf8");
const TOKEN = "S".repeat(43);

describe("the status link's token", () => {
	test("is read from the fragment exactly, and a broken link reads as none", () => {
		assert.equal(readInquiryToken(`#${TOKEN}`), TOKEN);
		for (const hash of [
			"",
			"#",
			`#${TOKEN}x`,
			`#${TOKEN.slice(1)}`,
			`#${TOKEN}&utm_source=whatsapp`,
			`#${TOKEN.slice(1)}=`,
		]) {
			assert.equal(readInquiryToken(hash), null, hash);
		}
	});

	test("makes the page's link, or none when the API gave no token", () => {
		assert.equal(requestStatusHref(TOKEN), `/request-status#${TOKEN}`);
		assert.equal(requestStatusHref(undefined), null);
		assert.equal(requestStatusHref("short"), null);
	});

	test("has the contract's shape", () => {
		const contract = readFileSync(
			new URL("../../../../packages/types/openapi.yaml", import.meta.url),
			"utf8",
		);
		const parameter = contract.slice(contract.indexOf("    InquiryToken:"));
		assert.equal(
			/pattern: "([^"]+)"/.exec(parameter)?.[1],
			INQUIRY_TOKEN.source,
		);
	});
});

describe("the status page's code", () => {
	test("nothing stores, logs, tracks or reads the query", () => {
		assert.ok(files().length > 0);
		for (const file of files()) {
			for (const banned of [
				/localStorage/,
				/sessionStorage/,
				/indexedDB/i,
				/document\.cookie/,
				/dangerouslySetInnerHTML/,
				/console\./,
				/location\.search/,
				/searchParams/,
				/sendBeacon/,
				/posthog/i,
				/sentry/i,
				/history\./,
			]) {
				assert.doesNotMatch(read(file), banned, `${file}: ${banned}`);
			}
		}
	});

	test("no in-page fragment link, and only the screen reads the fragment", () => {
		for (const file of files()) {
			assert.doesNotMatch(read(file), /href=["{`]+#/, file);
		}
		assert.deepEqual(
			files().filter((file) => /location\.(hash|href)/.test(read(file))),
			["components/request-status-screen.tsx"],
		);
	});

	test("the token is never in the route's path, and the page keeps the default look", () => {
		const route = readFileSync(
			new URL("routes/request-status.tsx", SRC),
			"utf8",
		);
		assert.match(route, /createFileRoute\("\/request-status"\)/);
		assert.equal(isUnthemedPage([{ routeId: "/request-status" }]), true);
	});

	test("never stored, never indexed, no Referer", () => {
		assert.deepEqual(REQUEST_STATUS_HEADERS, {
			"Cache-Control": "private, no-store",
			"Referrer-Policy": "no-referrer",
			"X-Robots-Tag": "noindex, nofollow",
		});
		const head = requestStatusHead("Black Needle");
		assert.deepEqual(head.meta.slice(0, 4), [
			{ title: "Your request · Black Needle" },
			{
				name: "description",
				content: "See where your tattoo request to Black Needle stands.",
			},
			{ name: "robots", content: "noindex, nofollow" },
			{ name: "referrer", content: "no-referrer" },
		]);
		assert.deepEqual([head.links, head.scripts], [[], []]);
		assert.deepEqual(requestStatusHead(null).meta[0], {
			title: "Your request",
		});
	});
});
