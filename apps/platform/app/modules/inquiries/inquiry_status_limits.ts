import { clientAddress, digest } from "#services/rate_limits";

/**
 * The status page's rate limits, per client address and per link token, the
 * deposit page's reads (TAT-65): fixed windows, generous per address because
 * many clients share one carrier-NAT address. A guess with no token or a
 * malformed one still counts against its address.
 */
export const INQUIRY_STATUS_LIMITS = {
	perAddress: { requests: 120, duration: "10 mins" },
	perToken: { requests: 60, duration: "10 mins" },
} as const;

/** The limiter keys of one request: digests, so `rate_limits` holds neither the address nor the token. */
export function inquiryStatusLimitKeys(ip: string, token: string) {
	return {
		perAddress: `inquiry_status_ip_${digest(clientAddress(ip))}`,
		perToken: `inquiry_status_token_${digest(token)}`,
	};
}
