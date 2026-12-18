import { randomUUID } from "node:crypto";
import app from "@adonisjs/core/services/app";
import testUtils from "@adonisjs/core/services/test_utils";
import queue from "@adonisjs/queue/services/main";
import type { ApiClient } from "@japa/api-client";
import { test } from "@japa/runner";
import { DateTime } from "luxon";
import {
	hashInquiryToken,
	INQUIRY_TOKEN,
	INQUIRY_TOKEN_HEADER,
	newInquiryToken,
} from "#modules/inquiries/inquiry_links";
import { INQUIRY_STATUS_LIMITS } from "#modules/inquiries/inquiry_status_limits";
import Inquiry from "#modules/inquiries/models/inquiry";
import InquiryLink from "#modules/inquiries/models/inquiry_link";
import InquiryLinkService from "#modules/inquiries/services/inquiry_link_service";
import type { ProjectStatus } from "#modules/projects/models/tattoo_project";
import {
	assertApiData,
	assertApiError,
	assertApiHeaders,
} from "#tests/helpers/api";
import { intakeFields, intakeRows, postInquiry } from "#tests/helpers/intake";
import {
	makeArtist,
	makeProject,
	makeSession,
	nextPhone,
} from "#tests/helpers/pipeline";
import { inTenant, studioWithOwner } from "#tests/helpers/tenants";

const SLUG = "inquiry-status-needle";
type TenantRef = { id: string };

const read = (client: ApiClient, token: string | null, slug = SLUG) => {
	const request = client.get(`/api/v1/tenants/${slug}/inquiry-status`);
	return token === null ? request : request.header(INQUIRY_TOKEN_HEADER, token);
};

/** A request sent through the public intake, as a client does, and what it answered. */
async function sent(client: ApiClient, slug = SLUG, over = {}) {
	const response = await postInquiry(
		client,
		slug,
		intakeFields({ contactPhone: nextPhone(), ...over }),
	);
	response.assertStatus(201);
	return response.body().data as {
		id: string;
		reference: string;
		statusToken: string;
	};
}

/** The project the studio made of the request, in this status. */
const accepted = (
	tenant: TenantRef,
	inquiryId: string,
	over: { status: ProjectStatus; artistId?: string; notes?: string },
) =>
	inTenant(tenant, async () => {
		const inquiry = await Inquiry.findOrFail(inquiryId);
		await inquiry
			.merge({ status: "accepted", decidedAt: DateTime.utc() })
			.save();
		return makeProject(
			tenant,
			{ id: inquiry.clientId } as Parameters<typeof makeProject>[1],
			{ inquiryId, ...over },
		);
	});

test.group("Public API: the request's status link", (group) => {
	group.each.setup(() => testUtils.db().wrapInGlobalTransaction());
	group.each.setup(() => {
		queue.fake();
	});
	group.each.teardown(() => queue.restore());

	test("the intake answers a token once; the database keeps only its hash, for 12 months", async ({
		client,
		assert,
	}) => {
		const { tenant } = await studioWithOwner(SLUG);

		const receipt = await sent(client);

		assert.match(receipt.statusToken, INQUIRY_TOKEN);
		const link = await inTenant(tenant, () =>
			InquiryLink.findByOrFail("inquiry_id", receipt.id),
		);
		assert.equal(link.tokenHash, hashInquiryToken(receipt.statusToken));
		assert.notInclude(JSON.stringify(link.serialize()), receipt.statusToken);
		assert.closeTo(
			link.expiresAt.toMillis(),
			DateTime.now().plus({ months: 12 }).toMillis(),
			60_000,
		);
	});

	test("a new request reads as received: the contract's fields and nothing else, no-store, no cookie", async ({
		client,
		assert,
	}) => {
		const { tenant } = await studioWithOwner(SLUG);
		const artist = await inTenant(tenant, () => makeArtist(tenant));
		const receipt = await sent(client, SLUG, {
			preferredArtistId: artist.id,
			preferredDates: "Sat 2 Jan, mornings",
		});
		const inquiry = await inTenant(tenant, () =>
			Inquiry.findOrFail(receipt.id),
		);

		const response = await read(client, receipt.statusToken);

		assertApiData(response, {
			reference: receipt.reference,
			submittedAt: inquiry.createdAt.toUTC().toISO(),
			state: "received",
			artistName: "Sita",
			preferredDates: "Sat 2 Jan, mornings",
			nextSession: null,
		});
		response.assertHeader("cache-control", "no-store");
		assertApiHeaders(response);
		assert.isUndefined(response.header("etag"));
	});

	test("a booked request shows the project's artist and the confirmed session, never the studio's notes, the brief or the contact", async ({
		client,
		assert,
	}) => {
		const { tenant } = await studioWithOwner(SLUG);
		const receipt = await sent(client, SLUG, {
			idea: "IDEA-TEXT",
			notes: "CLIENT-NOTE",
			budget: "BUDGET-TEXT",
			contactName: "CONTACT-NAME",
			contactEmail: "contact@example.com",
		});
		const startsAt = DateTime.utc().plus({ days: 9 }).startOf("hour");
		const artist = await inTenant(tenant, () => makeArtist(tenant));
		const project = await accepted(tenant, receipt.id, {
			status: "booked",
			artistId: artist.id,
			notes: "STAFF-NOTE",
		});
		await inTenant(tenant, () =>
			makeSession(tenant, project, artist, {
				startsAt,
				endsAt: startsAt.plus({ hours: 2 }),
			}),
		);

		const response = await read(client, receipt.statusToken);

		const { data } = response.body();
		assert.equal(data.state, "booked");
		assert.equal(data.artistName, "Sita");
		assert.deepEqual(data.nextSession, {
			kind: "tattoo",
			startsAt: startsAt.toISO(),
			artistName: "Sita",
		});
		for (const kept of [
			"IDEA-TEXT",
			"CLIENT-NOTE",
			"BUDGET-TEXT",
			"CONTACT-NAME",
			"contact@example.com",
			"STAFF-NOTE",
			"+977",
			"fine-line moth",
		]) {
			assert.notInclude(response.text(), kept);
		}
	});

	test("a session planned before the deposit is paid is not shown: its time may still change", async ({
		client,
		assert,
	}) => {
		const { tenant } = await studioWithOwner(SLUG);
		const receipt = await sent(client);
		const artist = await inTenant(tenant, () => makeArtist(tenant));
		const project = await accepted(tenant, receipt.id, {
			status: "deposit_pending",
			artistId: artist.id,
		});
		const startsAt = DateTime.utc().plus({ days: 9 });
		await inTenant(tenant, () =>
			makeSession(tenant, project, artist, {
				startsAt,
				endsAt: startsAt.plus({ hours: 2 }),
			}),
		);

		const { data } = (await read(client, receipt.statusToken)).body();

		assert.equal(data.state, "deposit_pending");
		assert.isNull(data.nextSession);
	});

	test("a declined request only says it is closed", async ({
		client,
		assert,
	}) => {
		const { tenant } = await studioWithOwner(SLUG);
		const receipt = await sent(client);
		await inTenant(tenant, async () => {
			const inquiry = await Inquiry.findOrFail(receipt.id);
			await inquiry
				.merge({ status: "declined", decidedAt: DateTime.utc() })
				.save();
		});

		const response = await read(client, receipt.statusToken);

		assert.equal(response.body().data.state, "closed");
		assert.notInclude(response.text(), "declined");
	});

	test("every link that doesn't work is the same 404: none, malformed, unknown, expired, deleted, anonymised, another studio's", async ({
		client,
		assert,
	}) => {
		const { tenant } = await studioWithOwner(SLUG);
		await studioWithOwner("inquiry-status-red");
		const expired = await sent(client);
		const deleted = await sent(client);
		const anonymised = await sent(client);
		const working = await sent(client);
		await inTenant(tenant, async () => {
			await InquiryLink.query()
				.where("inquiry_id", expired.id)
				.update({ expires_at: new Date(Date.now() - 1000) });
			await (await Inquiry.findOrFail(deleted.id)).softDelete();
			await (await Inquiry.findOrFail(anonymised.id))
				.merge({ anonymizedAt: DateTime.utc(), contactName: "Removed" })
				.save();
		});

		const answers = [
			await read(client, null),
			await read(client, "short"),
			await read(client, randomUUID()),
			await read(client, newInquiryToken()),
			await read(client, expired.statusToken),
			await read(client, deleted.statusToken),
			await read(client, anonymised.statusToken),
			await read(client, working.statusToken, "inquiry-status-red"),
		];

		for (const response of answers) {
			assertApiError(response, 404, "not_found");
			assert.deepEqual(response.body(), answers[0].body());
		}
		(await read(client, working.statusToken)).assertStatus(200);
	});

	test("an inquiry whose link can't be made is not kept: the client is told it failed and can send it again", async ({
		client,
		assert,
	}) => {
		const { tenant } = await studioWithOwner(SLUG);
		class FailingLinks extends InquiryLinkService {
			override async issue(): Promise<string> {
				throw new Error("no link");
			}
		}
		app.container.swap(InquiryLinkService, () => new FailingLinks());

		try {
			const response = await postInquiry(client, SLUG, intakeFields());
			response.assertStatus(500);
		} finally {
			app.container.restore(InquiryLinkService);
		}

		const { inquiries, clients } = await intakeRows({ tenant });
		assert.deepEqual([inquiries, clients], [[], []]);
	});

	test(`the read after ${INQUIRY_STATUS_LIMITS.perToken.requests} of one link in 10 minutes is 429 with Retry-After`, async ({
		client,
		assert,
	}) => {
		await studioWithOwner(SLUG);
		const { statusToken } = await sent(client);
		for (let i = 0; i < INQUIRY_STATUS_LIMITS.perToken.requests; i++) {
			(await read(client, statusToken)).assertStatus(200);
		}

		const refused = await read(client, statusToken);

		assertApiError(refused, 429, "rate_limited");
		assert.match(refused.header("retry-after") ?? "", /^\d+$/);
	});

	test("guesses count against their address, malformed ones too", async ({
		client,
	}) => {
		await studioWithOwner(SLUG);
		for (let i = 0; i < INQUIRY_STATUS_LIMITS.perAddress.requests; i++) {
			(await read(client, i % 2 ? "short" : newInquiryToken())).assertStatus(
				404,
			);
		}

		assertApiError(await read(client, newInquiryToken()), 429, "rate_limited");
	});
});
