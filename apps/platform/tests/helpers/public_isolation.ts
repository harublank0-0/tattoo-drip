import type { ApiClient } from "@japa/api-client";
import type { Assert } from "@japa/assert";
import type { Studio } from "#tests/helpers/tenants";
import type { PublicIsolationCase } from "#tests/isolation/public_cases";

/**
 * Strings that identify `studio` in any public answer: its tenant's id,
 * slug and name, and the ids and names of what twoStudios() seeded (names
 * that both studios share, such as the artist slug "sita", are left out).
 * Studio B's must never appear in an answer to studio A's path.
 */
export function publicMarkers(studio: Studio): string[] {
	return [
		studio.tenant.id,
		studio.tenant.slug,
		studio.tenant.name,
		studio.artistProfile.id,
		studio.artistProfile.name,
		studio.closedArtist.id,
		studio.closedArtist.name,
		studio.paymentMethod.id,
		studio.flashDesign.id,
		studio.flashDesign.name,
		// Public since getWorkPhoto (the gallery's photos carry their id).
		studio.workPhoto.id,
		studio.client.id,
		studio.project.id,
		studio.newInquiry.id,
		studio.depositProject.id,
		studio.depositReferenceCode,
		studio.inquiryReferenceCode,
		// The review page (Reviews and Fresh ink): its draft post's photo.
		studio.clientPostPhoto.id,
		// The studio page's reviews and Fresh ink (slice 3): their own ids.
		studio.clientReview.id,
		studio.freshInkPost.id,
		// Carries the studio's name; belt and braces for the public studio read.
		studio.closedDay.note as string,
	];
}

/** Whole path segments only: ":tokens" is not ":token". */
const segment = (name: string) => new RegExp(`:${name}(?=/|$)`);

/**
 * The case's URL under `slugOwner`'s slug, with `params` for the pattern's
 * other parameters. A parameter left without a value is a mistake in the
 * case table, so it fails loudly.
 */
function urlFor(
	{ pattern }: PublicIsolationCase,
	slugOwner: Studio,
	params: Record<string, string> = {},
	query: Record<string, string> = {},
) {
	let url = pattern.replace(segment("tenant"), slugOwner.tenant.slug);
	for (const [name, value] of Object.entries(params)) {
		url = url.replace(segment(name), encodeURIComponent(value));
	}
	if (/\/:/.test(url)) {
		throw new Error(
			`${pattern}: give the case \`params\` for every parameter but :tenant`,
		);
	}
	const search = new URLSearchParams(query).toString();
	return search ? `${url}?${search}` : url;
}

/** Sends the case's request to `url` with `own`'s body and files. */
async function send(
	client: ApiClient,
	isolationCase: PublicIsolationCase,
	url: string,
	own: Studio,
	headers: Record<string, string> = {},
) {
	const request = client.request(url, isolationCase.method);
	for (const [name, value] of Object.entries(headers)) {
		request.header(name, value);
	}
	const body = await isolationCase.body?.(own);
	if (isolationCase.encoding === "raw") {
		const raw = isolationCase.raw?.(own);
		if (raw) {
			request.type(raw.type);
			request.request.send(raw.data);
		}
	} else if (isolationCase.encoding === "multipart") {
		if (body) request.fields(body as Record<string, string>);
		for (const part of (await isolationCase.files?.(own)) ?? []) {
			request.file(part.field, part.data, {
				filename: part.name,
				contentType: part.type,
			});
		}
	} else if (body) {
		request.json(body);
	}
	return request.redirects(0);
}

/**
 * Proves a public route under studio A's path never reads or writes studio
 * B. A route with parameters besides :tenant first gets B's own values
 * under A's slug and then A's own values under B's slug (a route can fail
 * one direction only), each of which must be the 404 and leave the studio
 * whose values they were as it was. Then the positive control: A's own request gives ownStatus and mentions A
 * (ownMarkers), so an empty or failing answer can't pass; it must mention
 * none of B's markers, and B's snapshot must be unchanged.
 */
export async function assertPublicIsolation(
	client: ApiClient,
	assert: Assert,
	{ a, b }: { a: Studio; b: Studio },
	isolationCase: PublicIsolationCase,
) {
	const before = await isolationCase.snapshot(b);
	const beforeA = await isolationCase.snapshot(a);

	const { params, headers, query } = isolationCase;
	if (params || headers || query) {
		const attack = await send(
			client,
			isolationCase,
			urlFor(isolationCase, a, params?.(b), query?.(b)),
			a,
			headers?.(b),
		);
		attack.assertStatus(404);
		assert.equal(attack.body().error?.code, "not_found");
		assert.deepEqual(
			await isolationCase.snapshot(b),
			before,
			`${isolationCase.method} ${isolationCase.pattern} with B's values under A's slug changed studio B`,
		);

		const mirror = await send(
			client,
			isolationCase,
			urlFor(isolationCase, b, params?.(a), query?.(a)),
			b,
			headers?.(a),
		);
		const label = `${isolationCase.method} ${isolationCase.pattern} with A's values under B's slug`;
		assert.equal(mirror.status(), 404, `${label} must be the 404`);
		assert.equal(mirror.body().error?.code, "not_found", label);
		assert.deepEqual(
			await isolationCase.snapshot(a),
			beforeA,
			`${label} changed studio A`,
		);
	}

	const response = await send(
		client,
		isolationCase,
		urlFor(isolationCase, a, params?.(a), query?.(a)),
		a,
		headers?.(a),
	);

	response.assertStatus(isolationCase.ownStatus);
	const text = JSON.stringify(response.body());
	for (const marker of isolationCase.ownMarkers(a)) {
		assert.include(
			text,
			marker,
			`the answer to A's path mentions A (${marker})`,
		);
	}
	for (const marker of publicMarkers(b)) {
		assert.notInclude(
			text,
			marker,
			`the answer to A's path mentions studio B (${marker})`,
		);
	}
	assert.deepEqual(
		await isolationCase.snapshot(b),
		before,
		`${isolationCase.method} ${isolationCase.pattern} changed studio B`,
	);
}
