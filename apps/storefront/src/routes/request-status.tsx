import { createFileRoute } from "@tanstack/react-router";
import { RequestStatusScreen } from "../request-status/components/request-status-screen.tsx";
import { loadRequestStatusShell } from "../request-status/loader.ts";
import {
	REQUEST_STATUS_HEADERS,
	requestStatusHead,
} from "../request-status/seo.ts";

/**
 * Where a request stands: `/request-status#<token>`, the private link the
 * receipt gives the client who sent it. Like the deposit page
 * (src/routes/deposit.tsx): the server renders only the shell, from the studio
 * the lookup cached; the status loads in the browser, because the token is in
 * the fragment, which no server sees. Unthemed, never stored, never indexed,
 * no Referer.
 */
export const Route = createFileRoute("/request-status")({
	loader: ({ context }) => loadRequestStatusShell(context),
	head: ({ loaderData }) => requestStatusHead(loaderData?.studioName ?? null),
	headers: () => ({ ...REQUEST_STATUS_HEADERS }),
	component: RequestStatusRoute,
});

function RequestStatusRoute() {
	return <RequestStatusScreen shell={Route.useLoaderData()} />;
}
