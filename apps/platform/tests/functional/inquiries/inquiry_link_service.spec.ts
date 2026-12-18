import testUtils from "@adonisjs/core/services/test_utils";
import { test } from "@japa/runner";
import InquiryLinkService from "#modules/inquiries/services/inquiry_link_service";
import { makeClient, makeInquiry } from "#tests/helpers/pipeline";
import { inTenant, studioWithOwner } from "#tests/helpers/tenants";

test.group("InquiryLinkService", (group) => {
	group.each.setup(() => testUtils.db().wrapInGlobalTransaction());

	test("resolve only finds the tenant's own link, even where row-level security would show another's", async ({
		assert,
	}) => {
		const links = new InquiryLinkService();
		const { tenant } = await studioWithOwner("inquiry-link-own");
		const { tenant: other } = await studioWithOwner("inquiry-link-other");

		// In the link's own context the row is visible, so only the service's
		// tenant filter can keep the other studio from resolving it.
		await inTenant(tenant, async () => {
			const inquiry = await makeInquiry(tenant, await makeClient(tenant));
			const token = await links.issue(tenant, inquiry);

			assert.equal((await links.resolve(tenant, token))?.inquiryId, inquiry.id);
			assert.isNull(await links.resolve(other, token));
		});
	});
});
