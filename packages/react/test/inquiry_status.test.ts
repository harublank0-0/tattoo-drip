import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { QueryClient, QueryObserver } from "@tanstack/react-query";
import { createTattooClient, TattooApiError } from "@tattoo-drip/sdk";
import type { InquiryStatus } from "@tattoo-drip/types";
import { tattooKeys, tattooQueries } from "../src/queries.js";

const TENANT = "status-needle";
const TOKEN = "S".repeat(43);
const STATUS: InquiryStatus = {
	reference: "K7MP3Q",
	submittedAt: "2026-12-18T06:00:00.000Z",
	state: "received",
	artistName: null,
	preferredDates: "Sat 2 Jan, mornings",
	nextSession: null,
};

function clientAnswering(status: number, body: unknown) {
	const calls: string[] = [];
	const fetch = (async (input: RequestInfo | URL) => {
		calls.push(String(input));
		return new Response(JSON.stringify(body), {
			status,
			headers: { "content-type": "application/json" },
		});
	}) as typeof globalThis.fetch;
	const client = createTattooClient({
		baseUrl: "https://api.example.com",
		tenant: TENANT,
		fetch,
	});
	return { calls, client };
}

describe("tattooQueries.inquiryStatus", () => {
	test("reads the status, and reads it again when the tab is looked at: what the studio did since must show", async () => {
		const { calls, client } = clientAnswering(200, { data: STATUS });
		const queryClient = new QueryClient({
			defaultOptions: { queries: { staleTime: 60_000 } },
		});
		const options = tattooQueries.inquiryStatus(client, TOKEN);

		await queryClient.fetchQuery(options);

		assert.deepEqual(
			queryClient.getQueryData(tattooKeys.inquiryStatus(TENANT, TOKEN)),
			STATUS,
		);
		const observer = new QueryObserver(queryClient, options);
		assert.equal(observer.getCurrentResult().isStale, true);
		assert.equal(calls.length, 1);
	});

	test("a dead link or a rate limit is asked once; a network error or a 5xx may be asked again", async () => {
		const { calls, client } = clientAnswering(404, {
			error: { code: "not_found", message: "Not found." },
		});
		const options = tattooQueries.inquiryStatus(client, TOKEN);

		await assert.rejects(
			() => new QueryClient().fetchQuery({ ...options, retryDelay: 0 }),
			TattooApiError,
		);

		assert.equal(calls.length, 1);
		const retry = options.retry as (failures: number, error: Error) => boolean;
		assert.equal(retry(0, new TattooApiError(429)), false);
		assert.equal(retry(0, new TattooApiError(503)), true);
		assert.equal(retry(0, new Error("offline")), true);
		assert.equal(retry(3, new Error("offline")), false);
	});
});
