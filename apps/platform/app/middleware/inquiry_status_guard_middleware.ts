import type { HttpContext } from "@adonisjs/core/http";
import type { NextFn } from "@adonisjs/core/types/http";
import limiter from "@adonisjs/limiter/services/main";
import {
	INQUIRY_TOKEN,
	INQUIRY_TOKEN_HEADER,
} from "#modules/inquiries/inquiry_links";
import {
	INQUIRY_STATUS_LIMITS,
	inquiryStatusLimitKeys,
} from "#modules/inquiries/inquiry_status_limits";
import { callerIp } from "#services/api_caller";
import { ApiException } from "#services/public_api_errors";

/**
 * The status page's read, after publicTenant: the rate limits per client
 * address, then per link token (the review page's guard). The token comes
 * from the X-Inquiry-Token header, never the URL: a missing or malformed one
 * counts against its address and is the 404, without a query. The counts live
 * on the limiter's own connection, so a request that fails later still
 * counts. The token is never logged and never in an error.
 */
export default class InquiryStatusGuardMiddleware {
	async handle(ctx: HttpContext, next: NextFn) {
		const token = ctx.request.header(INQUIRY_TOKEN_HEADER) ?? "";
		const keys = inquiryStatusLimitKeys(callerIp(ctx), token);
		// Copies: the limiter parses the durations in the objects it gets.
		await limiter
			.use({ ...INQUIRY_STATUS_LIMITS.perAddress })
			.consume(keys.perAddress);
		if (!INQUIRY_TOKEN.test(token)) throw ApiException.notFound();
		await limiter
			.use({ ...INQUIRY_STATUS_LIMITS.perToken })
			.consume(keys.perToken);
		return next();
	}
}
