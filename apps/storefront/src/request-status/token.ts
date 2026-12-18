/*
 * The status link's token. The client gets https://<studio>/request-status#<token>
 * on the receipt, once: the token rides in the URL's fragment, which a browser
 * never sends to the storefront's server, its logs or a Referer, as the deposit
 * link's does (src/deposit/token.ts). Only the browser reads it, and only to
 * call the API, in the X-Inquiry-Token header: never in a path, a query string,
 * storage or a log. It stays in the address bar (the review page takes its own
 * out), because the client has to be able to save the page.
 */

/** The contract's InquiryToken (openapi.yaml): exactly 43 base64url characters. */
export const INQUIRY_TOKEN = /^[A-Za-z0-9_-]{43}$/;

/**
 * The token in a URL fragment (with or without its "#"), or null when this
 * link can't work: then the page says so without asking the API.
 */
export function readInquiryToken(hash: string): string | null {
	const value = hash.startsWith("#") ? hash.slice(1) : hash;
	return INQUIRY_TOKEN.test(value) ? value : null;
}

/** The status page of `token` on this studio's site; null without a usable one (an API from before it gave any). */
export function requestStatusHref(token: string | undefined): string | null {
	return token !== undefined && INQUIRY_TOKEN.test(token)
		? `/request-status#${token}`
		: null;
}
