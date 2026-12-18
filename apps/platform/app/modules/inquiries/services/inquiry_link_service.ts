import { DateTime } from "luxon";
import {
	hashInquiryToken,
	INQUIRY_LINK_MONTHS,
	newInquiryToken,
} from "#modules/inquiries/inquiry_links";
import type Inquiry from "#modules/inquiries/models/inquiry";
import InquiryLink from "#modules/inquiries/models/inquiry_link";
import type Tenant from "#modules/tenancy/models/tenant";

type TenantRef = Pick<Tenant, "id">;

/**
 * Inquiry links: one per inquiry the public intake took, made with it and
 * working for INQUIRY_LINK_MONTHS. The token leaves here once.
 */
export default class InquiryLinkService {
	/**
	 * Makes the inquiry's link and returns its token, the only time anyone
	 * sees it. Call it in the transaction that created the inquiry, so the two
	 * exist together.
	 */
	async issue(
		tenant: TenantRef,
		inquiry: Pick<Inquiry, "id">,
	): Promise<string> {
		const token = newInquiryToken();
		await InquiryLink.create({
			tenantId: tenant.id,
			inquiryId: inquiry.id,
			tokenHash: hashInquiryToken(token),
			expiresAt: DateTime.now().plus({ months: INQUIRY_LINK_MONTHS }),
		});
		return token;
	}

	/**
	 * The link of `token` in this tenant while it works, else null: unknown,
	 * expired and another tenant's are all null. Looked up by the token's
	 * hash, never the token.
	 */
	async resolve(tenant: TenantRef, token: string): Promise<InquiryLink | null> {
		return InquiryLink.query()
			.where("tenant_id", tenant.id)
			.where("token_hash", hashInquiryToken(token))
			.where("expires_at", ">", new Date())
			.first();
	}
}
