import { randomUUID } from "node:crypto";
import testUtils from "@adonisjs/core/services/test_utils";
import drive from "@adonisjs/drive/services/main";
import db from "@adonisjs/lucid/services/db";
import queue from "@adonisjs/queue/services/main";
import { test } from "@japa/runner";
import { DateTime } from "luxon";
import Artist from "#modules/artists/models/artist";
import ArtistService from "#modules/artists/services/artist_service";
import Client from "#modules/clients/models/client";
import ClientService from "#modules/clients/services/client_service";
import FlashService from "#modules/flash/services/flash_service";
import {
	InquiryRuleError,
	InvalidReferenceImageError,
} from "#modules/inquiries/errors";
import NewInquiryAlertJob from "#modules/inquiries/jobs/new_inquiry_alert_job";
import Inquiry from "#modules/inquiries/models/inquiry";
import ReferenceImage from "#modules/inquiries/models/reference_image";
import IntakeService, {
	type Submission,
} from "#modules/inquiries/services/intake_service";
import { IMAGE_FORMAT_MESSAGE } from "#modules/media/errors";
import ReferenceCode from "#modules/references/models/reference_code";
import { REFERENCE_CODE_PATTERN } from "#modules/references/reference_codes";
import { withDbContext } from "#services/db_context";
import { addFlashDesign } from "#tests/helpers/artists";
import {
	RecordingImageService,
	testImages,
	uploadOf,
} from "#tests/helpers/images";
import {
	makeArtist,
	makeClient,
	makeInquiry,
	nextPhone,
} from "#tests/helpers/pipeline";
import { inTenant, studioWithOwner } from "#tests/helpers/tenants";

type TenantRef = { id: string };

/** An ImageService whose `failOn`-th store fails with a non-image error (a full disk). */
class FailingImageService extends RecordingImageService {
	stores = 0;

	constructor(private failOn: number) {
		super();
	}

	override async store(...args: Parameters<RecordingImageService["store"]>) {
		this.stores += 1;
		if (this.stores === this.failOn) throw new Error("disk full");
		return super.store(...args);
	}
}

function makeIntake(
	images: RecordingImageService = new RecordingImageService(),
	artists: ArtistService = new ArtistService(images),
	flash: FlashService = new FlashService(images, new ArtistService(images)),
) {
	return {
		images,
		intake: new IntakeService(artists, new ClientService(), images, flash),
	};
}

/** An ArtistService whose visible list was read earlier: what a request racing a hide still holds. */
class StaleArtists extends ArtistService {
	constructor(
		images: RecordingImageService,
		private stale: Artist[],
	) {
		super(images);
	}

	override async listVisible() {
		return this.stale;
	}
}

const submission = (over: Partial<Submission> = {}): Submission => ({
	idea: "A fine-line peony with two leaves",
	placement: "Left forearm",
	approximateSize: "About 10 cm",
	preferredDates: "Any weekday in November",
	sourceChannel: "instagram",
	contactName: "Maya Gurung",
	contactPhone: nextPhone(),
	contactEmail: "maya@example.com",
	...over,
});

const pngs = async (count: number) => {
	const uploads: { tmpPath: string }[] = [];
	for (let i = 0; i < count; i++) {
		uploads.push(await uploadOf(await testImages.png()));
	}
	return uploads;
};

/** The InquiryRuleError reason a refused submit gives, or null if it went through. */
async function reasonOf(work: () => Promise<unknown>) {
	try {
		await work();
		return null;
	} catch (error) {
		if (error instanceof InquiryRuleError) return error.reason;
		throw error;
	}
}

async function rejectionOf(work: () => Promise<unknown>): Promise<unknown> {
	try {
		await work();
	} catch (error) {
		return error;
	}
	throw new Error("expected the submit to fail");
}

/** What the studio holds: its clients, inquiries and reference rows. */
const rowsIn = (tenant: TenantRef) =>
	inTenant(tenant, async () => ({
		clients: await Client.query().orderBy("id"),
		inquiries: await Inquiry.query().orderBy("id"),
		images: await ReferenceImage.query().orderBy("position"),
	}));

const exists = (key: string) => drive.use("private").exists(key);

/**
 * This studio's rows in the queue table, committed or in the test's
 * transaction. Not the whole table: the dev database is shared, and a running
 * worker adds and removes other jobs. A job's `data` holds its payload, so the
 * studio's own (per-test) id finds its jobs.
 */
const queuedJobs = async (tenant: TenantRef) =>
	Number(
		(
			await db
				.from("queue_jobs")
				.where("data", "like", `%${tenant.id}%`)
				.count("* as total")
		)[0].total,
	);

test.group("IntakeService.submit", (group) => {
	group.each.setup(() => testUtils.db().wrapInGlobalTransaction());
	group.each.teardown(() => queue.restore());

	test("a new phone: a new client, a `new` inquiry with what was sent, its images in order", async ({
		assert,
	}) => {
		const { tenant } = await studioWithOwner("intake-svc-51");
		const { intake, images } = makeIntake();
		const sent = submission({
			budget: "NPR 15000",
			referenceImages: await pngs(2),
		});

		const inquiry = await inTenant(tenant, () => intake.submit(tenant, sent));

		const rows = await rowsIn(tenant);
		assert.deepEqual(
			rows.clients.map((c) => [c.name, c.phone, c.email, c.notes]),
			[["Maya Gurung", sent.contactPhone, "maya@example.com", null]],
		);
		assert.deepEqual(
			rows.inquiries.map((row) => [
				row.id,
				row.clientId,
				row.status,
				row.idea,
				row.placement,
				row.approximateSize,
				row.preferredDates,
				row.preferredArtistId,
				row.budget,
				row.sourceChannel,
				row.contactName,
				row.contactPhone,
				row.contactEmail,
			]),
			[
				[
					inquiry.id,
					rows.clients[0].id,
					"new",
					sent.idea,
					sent.placement,
					sent.approximateSize,
					sent.preferredDates,
					null,
					"NPR 15000",
					"instagram",
					"Maya Gurung",
					sent.contactPhone,
					"maya@example.com",
				],
			],
		);
		assert.deepEqual(
			rows.images.map((r) => [
				r.inquiryId,
				r.projectId,
				r.position,
				r.width,
				r.height,
			]),
			[
				[inquiry.id, null, 0, 300, 200],
				[inquiry.id, null, 1, 300, 200],
			],
		);
		assert.deepEqual(
			rows.images.map((r) => r.imageKey),
			images.keys,
		);
		for (const key of images.keys) {
			assert.match(key, new RegExp(`^tenants/${tenant.id}/reference_image/`));
			assert.isTrue(await exists(key), key);
		}
	});

	test("the style, colour and notes are stored as sent, and the inquiry gets a reference", async ({
		assert,
	}) => {
		const { tenant } = await studioWithOwner("intake-details");
		const { intake } = makeIntake();

		const inquiry = await inTenant(tenant, () =>
			intake.submit(
				tenant,
				submission({
					style: "fine-line",
					colour: "black-grey",
					notes: "Cover-up",
				}),
			),
		);

		const [row] = (await rowsIn(tenant)).inquiries;
		assert.deepEqual(
			[row.style, row.colour, row.notes],
			["fine-line", "black-grey", "Cover-up"],
		);
		assert.equal(row.idea, "A fine-line peony with two leaves");
		assert.match(row.referenceCode ?? "", REFERENCE_CODE_PATTERN);
		assert.equal(inquiry.referenceCode, row.referenceCode);
		const codes = await inTenant(tenant, () => ReferenceCode.query());
		assert.deepEqual(
			codes.map((code) => code.code),
			[row.referenceCode],
		);
		// None of the three sent: none stored.
		await inTenant(tenant, () => intake.submit(tenant, submission()));
		const plain = (await rowsIn(tenant)).inquiries.find(
			(each) => each.id !== row.id,
		);
		assert.deepEqual(
			[plain?.style, plain?.colour, plain?.notes],
			[null, null, null],
		);
	});

	test("two inquiries in one studio get different references", async ({
		assert,
	}) => {
		const { tenant } = await studioWithOwner("intake-refs");
		const { intake } = makeIntake();
		const first = await inTenant(tenant, () =>
			intake.submit(tenant, submission()),
		);
		const second = await inTenant(tenant, () =>
			intake.submit(tenant, submission()),
		);
		assert.notEqual(first.referenceCode, second.referenceCode);
	});

	test("a submission rolled back after its code was drawn leaves no registered code", async ({
		assert,
	}) => {
		const { tenant } = await studioWithOwner("intake-ref-rollback");
		const { intake } = makeIntake();

		await assert.rejects(
			() =>
				withDbContext({ tenantId: tenant.id }, async () => {
					await intake.submit(tenant, submission());
					throw new Error("later failure");
				}),
			"later failure",
		);

		assert.lengthOf(await inTenant(tenant, () => ReferenceCode.query()), 0);
		// And a refusal before the insert draws no code either.
		const phone = nextPhone();
		await inTenant(tenant, async () => {
			const client = await makeClient(tenant, { phone });
			for (let n = 0; n < 3; n++) await makeInquiry(tenant, client);
		});
		assert.equal(
			await reasonOf(() =>
				inTenant(tenant, () =>
					intake.submit(tenant, submission({ contactPhone: phone })),
				),
			),
			"too_many_open_inquiries",
		);
		assert.lengthOf(await inTenant(tenant, () => ReferenceCode.query()), 0);
	});

	test("a returning client keeps their details; the inquiry keeps what was sent", async ({
		assert,
	}) => {
		const { tenant } = await studioWithOwner("intake-return-51");
		const { intake } = makeIntake();
		const client = await inTenant(tenant, () =>
			makeClient(tenant, {
				name: "Maya G.",
				email: null,
				notes: "Prefers mornings",
			}),
		);
		const stored = () =>
			inTenant(tenant, async () =>
				(await Client.findOrFail(client.id)).serialize(),
			);
		const before = await stored();

		const inquiry = await inTenant(tenant, () =>
			intake.submit(tenant, submission({ contactPhone: client.phone ?? "" })),
		);

		assert.deepEqual(await stored(), before);
		assert.equal(inquiry.clientId, client.id);
		assert.deepEqual(
			[inquiry.contactName, inquiry.contactPhone, inquiry.contactEmail],
			["Maya Gurung", client.phone, "maya@example.com"],
		);
	});

	test("a chosen artist must be a live, visible artist of the studio who accepts inquiries", async ({
		assert,
	}) => {
		const { tenant } = await studioWithOwner("intake-artist-51");
		const other = await studioWithOwner("intake-artist-b-51");
		const { intake, images } = makeIntake();
		const { hidden, gone, closed, archived } = await inTenant(
			tenant,
			async () => {
				await Artist.create({
					tenantId: tenant.id,
					name: "Bina",
					slug: "bina",
				});
				const gone = await Artist.create({
					tenantId: tenant.id,
					name: "Gone",
					slug: "gone",
				});
				await gone.softDelete();
				return {
					hidden: await Artist.create({
						tenantId: tenant.id,
						name: "Hidden",
						slug: "hidden",
						visible: false,
					}),
					gone,
					closed: await Artist.create({
						tenantId: tenant.id,
						name: "Sita",
						slug: "sita",
						acceptingInquiries: false,
					}),
					// Archived (studio packages, phase 2): hidden by the database's rule.
					archived: await Artist.create({
						tenantId: tenant.id,
						name: "Asha",
						slug: "asha",
						visible: false,
						archivedAt: DateTime.now(),
					}),
				};
			},
		);
		const foreign = await inTenant(other.tenant, () =>
			Artist.create({ tenantId: other.tenant.id, name: "Ram", slug: "ram" }),
		);

		for (const [label, artistId, reason] of [
			["unknown", randomUUID(), "artist_unavailable"],
			["hidden", hidden.id, "artist_unavailable"],
			["deleted", gone.id, "artist_unavailable"],
			["archived", archived.id, "artist_unavailable"],
			["another studio's", foreign.id, "artist_unavailable"],
			["not accepting", closed.id, "artist_not_accepting"],
		] as const) {
			const refused = await reasonOf(async () =>
				inTenant(tenant, async () =>
					intake.submit(
						tenant,
						submission({
							preferredArtistId: artistId,
							referenceImages: await pngs(1),
						}),
					),
				),
			);
			assert.equal(refused, reason, label);
		}

		assert.deepEqual(images.keys, [], "no image was decoded");
		const rows = await rowsIn(tenant);
		assert.deepEqual([rows.clients.length, rows.inquiries.length], [0, 0]);
	});

	test("the flash rules come before any image is decoded", async ({
		assert,
	}) => {
		const { tenant } = await studioWithOwner("intake-flash-129");
		const other = await studioWithOwner("intake-flash-129b");
		const { intake, images } = makeIntake();
		const { open, off, hiddenArtist, hiddenDesign, shown, foreign, ofHidden } =
			await inTenant(tenant, async () => {
				const open = await Artist.create({
					tenantId: tenant.id,
					name: "Open",
					slug: "open",
				});
				const off = await Artist.create({
					tenantId: tenant.id,
					name: "Off",
					slug: "off",
					acceptingFlash: false,
				});
				const hiddenArtist = await Artist.create({
					tenantId: tenant.id,
					name: "Hidden",
					slug: "hidden",
					visible: false,
				});
				return {
					open,
					off,
					hiddenArtist,
					shown: await addFlashDesign(tenant, open),
					hiddenDesign: await addFlashDesign(tenant, open, { hidden: true }),
					ofHidden: await addFlashDesign(tenant, hiddenArtist),
					foreign: await inTenant(other.tenant, async () =>
						addFlashDesign(
							other.tenant,
							await Artist.create({
								tenantId: other.tenant.id,
								name: "Ram",
								slug: "ram",
							}),
						),
					),
				};
			});
		const offDesign = await inTenant(tenant, () => addFlashDesign(tenant, off));

		for (const [label, over, reason] of [
			[
				"hidden design",
				{ flashDesignId: hiddenDesign.id },
				"flash_unavailable",
			],
			[
				"hidden artist's design",
				{ flashDesignId: ofHidden.id },
				"flash_unavailable",
			],
			["unknown design", { flashDesignId: randomUUID() }, "flash_unavailable"],
			[
				"another studio's design",
				{ flashDesignId: foreign.id },
				"flash_unavailable",
			],
			["flash off", { flashDesignId: offDesign.id }, "artist_not_accepting"],
			[
				"another artist than the design's",
				{ flashDesignId: shown.id, preferredArtistId: off.id },
				"artist_unavailable",
			],
		] as const) {
			const refused = await reasonOf(async () =>
				inTenant(tenant, async () =>
					intake.submit(
						tenant,
						submission({ ...over, referenceImages: await pngs(1) }),
					),
				),
			);
			assert.equal(refused, reason, label);
		}

		assert.deepEqual(images.keys, [], "no image was decoded");
		const rows = await rowsIn(tenant);
		assert.deepEqual([rows.clients.length, rows.inquiries.length], [0, 0]);
		assert.isString(hiddenArtist.id);

		// The design's own artist, named or not, is accepted and recorded.
		const named = await inTenant(tenant, () =>
			intake.submit(
				tenant,
				submission({ flashDesignId: shown.id, preferredArtistId: open.id }),
			),
		);
		const unnamed = await inTenant(tenant, () =>
			intake.submit(tenant, submission({ flashDesignId: shown.id })),
		);
		for (const inquiry of [named, unnamed]) {
			assert.equal(inquiry.flashDesignId, shown.id);
			assert.equal(inquiry.preferredArtistId, open.id);
		}
	});

	test("a flash request keeps the price the design was listed at; an unpriced design and a general request keep none", async ({
		assert,
	}) => {
		const { intake } = makeIntake();
		const { tenant } = await studioWithOwner("intake-flash-price");
		const { priced, unpriced } = await inTenant(tenant, async () => {
			const artist = await makeArtist(tenant);
			return {
				priced: await addFlashDesign(tenant, artist, { price: 500_000 }),
				unpriced: await addFlashDesign(tenant, artist, { price: null }),
			};
		});
		const send = (over: Partial<Submission>) =>
			inTenant(tenant, () => intake.submit(tenant, submission(over)));

		const asked = await send({ flashDesignId: priced.id });
		const noPrice = await send({ flashDesignId: unpriced.id });
		const general = await send({});

		// The listing changes afterwards: the request keeps what the client saw.
		const kept = await inTenant(tenant, async () => {
			await priced.merge({ price: 900_000 }).save();
			return Inquiry.findOrFail(asked.id);
		});
		const later = await send({ flashDesignId: priced.id });

		assert.equal(kept.flashPrice, 500_000);
		assert.equal(later.flashPrice, 900_000);
		assert.isNull(noPrice.flashPrice);
		assert.isNull(general.flashPrice);
	});

	test("an artist hidden or deleted after the list of visible artists was read: their design is flash_unavailable, with no row and no file", async ({
		assert,
	}) => {
		const { tenant } = await studioWithOwner("intake-flash-stale-129");
		const plain = new RecordingImageService();
		const { hiding, leaving, ofHiding, ofLeaving, stale } = await inTenant(
			tenant,
			async () => {
				const hiding = await Artist.create({
					tenantId: tenant.id,
					name: "Hiding",
					slug: "hiding",
				});
				const leaving = await Artist.create({
					tenantId: tenant.id,
					name: "Leaving",
					slug: "leaving",
				});
				return {
					hiding,
					leaving,
					ofHiding: await addFlashDesign(tenant, hiding),
					ofLeaving: await addFlashDesign(tenant, leaving),
					// What the intake's own read gave a moment before the hide.
					stale: await new ArtistService(plain).listVisible(tenant),
				};
			},
		);
		await inTenant(tenant, async () => {
			await Artist.query().where("id", hiding.id).update({ visible: false });
			await new ArtistService(plain).delete(tenant, leaving);
		});
		const { intake, images } = makeIntake(
			plain,
			new StaleArtists(plain, stale),
			new FlashService(plain, new ArtistService(plain)),
		);

		for (const [label, design] of [
			["hidden", ofHiding],
			["deleted", ofLeaving],
		] as const) {
			const refused = await reasonOf(async () =>
				inTenant(tenant, async () =>
					intake.submit(
						tenant,
						submission({
							flashDesignId: design.id,
							referenceImages: await pngs(1),
						}),
					),
				),
			);
			assert.equal(refused, "flash_unavailable", label);
		}

		assert.deepEqual(images.keys, [], "no image was decoded");
		const rows = await rowsIn(tenant);
		assert.deepEqual([rows.clients.length, rows.inquiries.length], [0, 0]);
	});

	test("an open artist can be chosen, and no artist is fine while one is open", async ({
		assert,
	}) => {
		const { tenant } = await studioWithOwner("intake-open-51");
		const { intake } = makeIntake();
		const bina = await inTenant(tenant, () =>
			Artist.create({ tenantId: tenant.id, name: "Bina", slug: "bina" }),
		);

		const chosen = await inTenant(tenant, () =>
			intake.submit(tenant, submission({ preferredArtistId: bina.id })),
		);
		const any = await inTenant(tenant, () =>
			intake.submit(tenant, submission({ preferredArtistId: null })),
		);

		assert.equal(chosen.preferredArtistId, bina.id);
		assert.isNull(any.preferredArtistId);
	});

	test("with no artist chosen, a studio whose visible artists are all closed takes none", async ({
		assert,
	}) => {
		const { tenant } = await studioWithOwner("intake-closed-51");
		const { intake } = makeIntake();
		await inTenant(tenant, async () => {
			await Artist.create({
				tenantId: tenant.id,
				name: "Sita",
				slug: "sita",
				acceptingInquiries: false,
			});
			// A hidden artist doesn't keep the studio open.
			await Artist.create({
				tenantId: tenant.id,
				name: "Ram",
				slug: "ram",
				visible: false,
			});
		});

		assert.equal(
			await reasonOf(() =>
				inTenant(tenant, () => intake.submit(tenant, submission())),
			),
			"studio_not_accepting",
		);
	});

	test("a studio with no visible artists takes general inquiries", async ({
		assert,
	}) => {
		const { tenant } = await studioWithOwner("intake-none-51");
		const { intake } = makeIntake();

		assert.isNull(
			await reasonOf(() =>
				inTenant(tenant, () => intake.submit(tenant, submission())),
			),
		);
	});

	test("a phone with 3 open inquiries is refused; decided, deleted and other studios' don't count", async ({
		assert,
	}) => {
		const { tenant } = await studioWithOwner("intake-cap-51");
		const other = await studioWithOwner("intake-cap-b-51");
		const { intake, images } = makeIntake();
		const phone = nextPhone();
		await inTenant(tenant, async () => {
			// A deleted client's open inquiry still counts: the cap is per phone.
			const earlier = await makeClient(tenant, { phone });
			await makeInquiry(tenant, earlier);
			await earlier.softDelete();
			const client = await makeClient(tenant, { phone });
			await makeInquiry(tenant, client);
			await makeInquiry(tenant, client, {
				status: "declined",
				decidedAt: DateTime.now(),
			});
			await makeInquiry(tenant, client, {
				status: "accepted",
				decidedAt: DateTime.now(),
			});
			const gone = await makeInquiry(tenant, client);
			await gone.softDelete();
		});
		await inTenant(other.tenant, async () =>
			makeInquiry(other.tenant, await makeClient(other.tenant, { phone })),
		);

		// Two open: the third is taken.
		assert.isNull(
			await reasonOf(() =>
				inTenant(tenant, () =>
					intake.submit(tenant, submission({ contactPhone: phone })),
				),
			),
		);
		// Three open: the fourth is refused, before any image is decoded.
		const refused = await reasonOf(async () =>
			inTenant(tenant, async () =>
				intake.submit(
					tenant,
					submission({ contactPhone: phone, referenceImages: await pngs(1) }),
				),
			),
		);

		assert.equal(refused, "too_many_open_inquiries");
		assert.deepEqual(images.keys, []);
		const open = (await rowsIn(tenant)).inquiries.filter(
			(row) => row.status === "new",
		);
		assert.lengthOf(open, 3, "the two from before plus the one taken");
	});

	test("queues the staff alert with the inquiry, and none for a refusal", async ({
		assert,
	}) => {
		const { tenant } = await studioWithOwner("intake-alert-51");
		const { intake } = makeIntake();
		const fake = queue.fake();

		const inquiry = await inTenant(tenant, () =>
			intake.submit(tenant, submission()),
		);
		fake.assertPushed(NewInquiryAlertJob, {
			payload: { tenantId: tenant.id, inquiryId: inquiry.id },
		});
		fake.assertPushedCount(1);

		await inTenant(tenant, () =>
			Artist.create({
				tenantId: tenant.id,
				name: "Sita",
				slug: "sita",
				acceptingInquiries: false,
			}),
		);
		assert.equal(
			await reasonOf(() =>
				inTenant(tenant, () => intake.submit(tenant, submission())),
			),
			"studio_not_accepting",
		);
		fake.assertPushedCount(1);
	});

	test("a bad image 3 of 4 refuses the whole inquiry and deletes the images already stored", async ({
		assert,
	}) => {
		const { tenant } = await studioWithOwner("intake-atomic-51");
		const { intake, images } = makeIntake();
		const uploads = [
			...(await pngs(2)),
			await uploadOf(Buffer.from("<?php echo 'hi'; ?>")),
			...(await pngs(1)),
		];

		const error = await rejectionOf(() =>
			inTenant(tenant, () =>
				intake.submit(tenant, submission({ referenceImages: uploads })),
			),
		);

		assert.instanceOf(error, InvalidReferenceImageError);
		assert.equal((error as InvalidReferenceImageError).index, 2);
		assert.equal(
			(error as InvalidReferenceImageError).message,
			IMAGE_FORMAT_MESSAGE,
		);
		assert.lengthOf(images.keys, 2);
		for (const key of images.keys) assert.isFalse(await exists(key), key);
		const rows = await rowsIn(tenant);
		assert.deepEqual(
			[rows.clients.length, rows.inquiries.length, rows.images.length],
			[0, 0, 0],
		);
	});

	test("a storage failure after two images leaves no row and no file", async ({
		assert,
	}) => {
		const { tenant } = await studioWithOwner("intake-disk-51");
		const { intake, images } = makeIntake(new FailingImageService(3));

		await assert.rejects(
			async () =>
				inTenant(tenant, async () =>
					intake.submit(tenant, submission({ referenceImages: await pngs(3) })),
				),
			"disk full",
		);

		assert.lengthOf(images.keys, 2);
		for (const key of images.keys) assert.isFalse(await exists(key), key);
		const rows = await rowsIn(tenant);
		assert.deepEqual(
			[rows.clients.length, rows.inquiries.length, rows.images.length],
			[0, 0, 0],
		);
	});

	test("a failure later in the same transaction deletes the files and drops the alert", async ({
		assert,
	}) => {
		const { tenant } = await studioWithOwner("intake-later-51");
		const { intake, images } = makeIntake();
		const before = await queuedJobs(tenant);

		await assert.rejects(
			() =>
				withDbContext({ tenantId: tenant.id }, async () => {
					await intake.submit(
						tenant,
						submission({ referenceImages: await pngs(1) }),
					);
					throw new Error("later failure");
				}),
			"later failure",
		);

		assert.lengthOf(images.keys, 1);
		assert.isFalse(await exists(images.keys[0]));
		assert.lengthOf((await rowsIn(tenant)).inquiries, 0);
		assert.equal(await queuedJobs(tenant), before);

		// The positive control: a submit that commits leaves its job.
		await inTenant(tenant, () => intake.submit(tenant, submission()));
		assert.equal(await queuedJobs(tenant), before + 1);
	});
});
