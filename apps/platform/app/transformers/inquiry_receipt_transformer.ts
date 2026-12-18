import { BaseTransformer } from "@adonisjs/core/transformers";
import type Inquiry from "#modules/inquiries/models/inquiry";

/**
 * What the public API says about an inquiry it just took (InquiryReceipt):
 * its id, its reference, the code the client quotes, and its status link's
 * token, given this once; and nothing else: never what was sent, the client
 * or the images.
 */
export default class InquiryReceiptTransformer extends BaseTransformer<{
	inquiry: Pick<Inquiry, "id" | "referenceCode">;
	statusToken: string;
}> {
	toObject() {
		const { inquiry, statusToken } = this.resource;
		const { id, referenceCode } = inquiry;
		// IntakeService gives every new inquiry a code; only older rows lack one.
		if (referenceCode === null) {
			throw new Error(`Inquiry ${id} has no reference code`);
		}
		return { id, reference: referenceCode, statusToken };
	}
}
