import { createHash, randomBytes } from "node:crypto";

/**
 * Inquiry links: the private status link of a request, given to the client
 * once, in the intake's answer. The token is random, and the database keeps
 * only its SHA-256, so nobody can rebuild the link, the studio included.
 * (Deposit and review links derive theirs from a nonce because the studio
 * shows them again; nothing shows this one twice.)
 */

/** How long a status link works after the request was sent. */
export const INQUIRY_LINK_MONTHS = 12;

/** A status link's token: 43 base64url characters (256 bits). */
export const INQUIRY_TOKEN = /^[A-Za-z0-9_-]{43}$/;

/**
 * The request header the token travels in. Never a path or a query string:
 * the token must not appear in a URL the API sees or logs.
 */
export const INQUIRY_TOKEN_HEADER = "x-inquiry-token";

/** A fresh token: 32 random bytes in base64url. */
export function newInquiryToken(): string {
	return randomBytes(32).toString("base64url");
}

/** What a token is stored as and looked up by: its SHA-256 in hex. */
export function hashInquiryToken(token: string): string {
	return createHash("sha256").update(token).digest("hex");
}
