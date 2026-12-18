import { InquiryLinkSchema } from "#database/schema";

/**
 * An inquiry's status link: the bearer link to its private status page. Only
 * the token's hash is stored (#modules/inquiries/inquiry_links). Not
 * soft-deleted: a credential. Make and resolve links through
 * InquiryLinkService.
 */
export default class InquiryLink extends InquiryLinkSchema {}
