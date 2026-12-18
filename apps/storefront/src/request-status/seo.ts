import { fill } from "../intake/template.ts";
import type { HeadMeta, HeadTags } from "../studio/seo.ts";

/*
 * The status page's head and headers, the private pages' rules
 * (src/deposit/seo.ts, src/review/seo.ts): never indexed, never stored, no
 * Referer for anything it loads or links to. No canonical link, og:url or
 * JSON-LD. Its few words are here, not in copy.ts: the route's head runs in
 * the entry chunk of every page.
 */

export const REQUEST_STATUS_HEADERS: Readonly<Record<string, string>> = {
	"Cache-Control": "private, no-store",
	"Referrer-Policy": "no-referrer",
	"X-Robots-Tag": "noindex, nofollow",
};

export function requestStatusHead(studioName: string | null): HeadTags {
	const values = { studio: studioName ?? "" };
	const title = studioName
		? fill("Your request · {studio}", values)
		: "Your request";
	const description = studioName
		? fill("See where your tattoo request to {studio} stands.", values)
		: "See where your tattoo request stands.";
	const meta: HeadMeta[] = [
		{ title },
		{ name: "description", content: description },
		{ name: "robots", content: "noindex, nofollow" },
		{ name: "referrer", content: "no-referrer" },
		{ property: "og:type", content: "website" },
	];
	if (studioName) meta.push({ property: "og:site_name", content: studioName });
	meta.push(
		{ property: "og:title", content: title },
		{ property: "og:description", content: description },
		{ name: "twitter:card", content: "summary" },
	);
	return { meta, links: [], scripts: [] };
}
