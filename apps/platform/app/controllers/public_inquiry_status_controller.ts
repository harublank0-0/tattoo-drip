import { inject } from "@adonisjs/core";
import type { HttpContext } from "@adonisjs/core/http";
import { publicTenantContext } from "#middleware/public_tenant_middleware";
import { INQUIRY_TOKEN_HEADER } from "#modules/inquiries/inquiry_links";
// biome-ignore lint/style/useImportType: @inject() reads the class at runtime (decorator metadata); a type-only import breaks injection.
import InquiryStatusService from "#modules/inquiries/services/inquiry_status_service";
import { ApiException } from "#services/public_api_errors";
import InquiryStatusTransformer from "#transformers/inquiry_status_transformer";

/**
 * Where a request stands (getInquiryStatus in openapi.yaml), through its
 * private link's token (inquiryStatusGuard checked its shape). Every link
 * that doesn't work is the same 404.
 */
@inject()
export default class PublicInquiryStatusController {
	constructor(private status: InquiryStatusService) {}

	async show(ctx: HttpContext) {
		const { tenant } = publicTenantContext(ctx);
		const page = await this.status.show(
			tenant,
			ctx.request.header(INQUIRY_TOKEN_HEADER) ?? "",
		);
		if (!page) throw ApiException.notFound();
		return ctx.serialize(InquiryStatusTransformer.transform(page));
	}
}
