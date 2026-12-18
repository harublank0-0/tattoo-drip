import { inject } from "@adonisjs/core";
import { DateTime } from "luxon";
// biome-ignore lint/style/useImportType: @inject() reads the class at runtime (decorator metadata); a type-only import breaks injection.
import ArtistService from "#modules/artists/services/artist_service";
import {
	confirmedSession,
	type InquiryStatusState,
	inquiryStatusState,
} from "#modules/inquiries/inquiry_status";
// biome-ignore lint/style/useImportType: @inject() reads the class at runtime (decorator metadata); a type-only import breaks injection.
import InquiryLinkService from "#modules/inquiries/services/inquiry_link_service";
// biome-ignore lint/style/useImportType: @inject() reads the class at runtime (decorator metadata); a type-only import breaks injection.
import InquiryService from "#modules/inquiries/services/inquiry_service";
// biome-ignore lint/style/useImportType: @inject() reads the class at runtime (decorator metadata); a type-only import breaks injection.
import ProjectService from "#modules/projects/services/project_service";
import type { SessionKind } from "#modules/scheduling/models/project_session";
// biome-ignore lint/style/useImportType: @inject() reads the class at runtime (decorator metadata); a type-only import breaks injection.
import SessionService from "#modules/scheduling/services/session_service";
import type Tenant from "#modules/tenancy/models/tenant";

type TenantRef = Pick<Tenant, "id">;

/** What a request's status page shows (openapi.yaml, InquiryStatus). */
export type InquiryStatusPage = {
	reference: string;
	submittedAt: DateTime;
	state: InquiryStatusState;
	artistName: string | null;
	preferredDates: string;
	nextSession: {
		kind: SessionKind;
		startsAt: DateTime;
		artistName: string | null;
	} | null;
};

/**
 * The client's view of their own request, through its private link: how far
 * the studio has got and the confirmed session. Only what is named in
 * InquiryStatusPage leaves here: no notes, prices, contact details or ideas.
 */
@inject()
export default class InquiryStatusService {
	constructor(
		private links: InquiryLinkService,
		private inquiries: InquiryService,
		private projects: ProjectService,
		private sessions: SessionService,
		private artists: ArtistService,
	) {}

	/**
	 * The page of `token`, or null for every link that doesn't work: unknown,
	 * expired, another studio's, or its inquiry deleted or anonymised.
	 */
	async show(
		tenant: TenantRef,
		token: string,
		now: DateTime = DateTime.now(),
	): Promise<InquiryStatusPage | null> {
		const link = await this.links.resolve(tenant, token);
		const inquiry = link
			? await this.inquiries.find(tenant, link.inquiryId)
			: null;
		// The intake gives every inquiry it links a reference; only older rows lack one.
		if (!inquiry?.referenceCode || inquiry.anonymizedAt) return null;

		const projectId = (
			await this.projects.projectIdsForInquiries(tenant, [inquiry.id])
		).get(inquiry.id);
		const project = projectId
			? await this.projects.findLive(tenant, projectId)
			: null;
		const state = inquiryStatusState(inquiry.status, project?.status ?? null);
		const session = project
			? confirmedSession(
					state,
					await this.sessions.listForProject(tenant, project),
					now,
				)
			: null;

		// The one the client asked for, until the studio gives the work to someone.
		const artistId = project?.artistId ?? inquiry.preferredArtistId;
		const artists = artistId || session ? await this.artists.list(tenant) : [];
		const nameOf = (id: string | null) =>
			artists.find((artist) => artist.id === id)?.name ?? null;
		return {
			reference: inquiry.referenceCode,
			submittedAt: inquiry.createdAt,
			state,
			artistName: nameOf(artistId),
			preferredDates: inquiry.preferredDates,
			nextSession: session
				? {
						kind: session.kind,
						startsAt: session.startsAt,
						artistName: nameOf(session.artistId),
					}
				: null,
		};
	}
}
