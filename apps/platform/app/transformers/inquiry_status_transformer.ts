import { BaseTransformer } from "@adonisjs/core/transformers";
import type { InquiryStatusPage } from "#modules/inquiries/services/inquiry_status_service";

/**
 * A request's status as its client sees it (openapi.yaml, InquiryStatus),
 * field by field, so nothing joins the answer by accident. Instants in UTC.
 */
export default class InquiryStatusTransformer extends BaseTransformer<InquiryStatusPage> {
	toObject() {
		const page = this.resource;
		return {
			reference: page.reference,
			submittedAt: page.submittedAt.toUTC().toISO(),
			state: page.state,
			artistName: page.artistName,
			preferredDates: page.preferredDates,
			nextSession: page.nextSession
				? {
						kind: page.nextSession.kind,
						startsAt: page.nextSession.startsAt.toUTC().toISO(),
						artistName: page.nextSession.artistName,
					}
				: null,
		};
	}
}
