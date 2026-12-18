import type { ApiContext } from "../api/context.ts";
import { loadStudio } from "../api/loaders.ts";
import { type ReviewShell, reviewShell } from "../review/loader.ts";

/*
 * The status page's loader: only what a server can know, the studio from the
 * lookup the tenant middleware cached. The status loads in the browser,
 * because its token is in the URL's fragment. Loader data is serialized into
 * the page: all of it is public.
 */

export interface RequestStatusShell extends ReviewShell {
	/** The studio's IANA timezone: the session's time and the sent time are shown in it. */
	readonly timezone: string;
}

export async function loadRequestStatusShell(
	context: ApiContext,
): Promise<RequestStatusShell> {
	const studio = await loadStudio(context);
	return {
		...reviewShell(studio, context.tattoo.connection.mediaUrl),
		timezone: studio.timezone,
	};
}
