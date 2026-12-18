import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { TattooProvider, tattooKeys } from "@tattoo-drip/react";
import type { InquiryStatus, TattooClient } from "@tattoo-drip/sdk";
import type { ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

/**
 * `element` rendered as the page renders it once the status of `token` has
 * been read (`data`) or its last read failed (`error`): the query's cache
 * already holds it, so nothing is fetched.
 */
export function renderWithStatus(
	client: TattooClient,
	token: string,
	{ data, error }: { data?: InquiryStatus; error?: Error },
	element: ReactElement,
): string {
	const queryClient = new QueryClient();
	const queryKey = tattooKeys.inquiryStatus(client.tenant, token);
	if (data) queryClient.setQueryData(queryKey, data);
	if (error) {
		const query = queryClient.getQueryCache().build(queryClient, { queryKey });
		query.setState({ status: "error", error, fetchStatus: "idle" });
	}
	return renderToStaticMarkup(
		<QueryClientProvider client={queryClient}>
			<TattooProvider client={client}>{element}</TattooProvider>
		</QueryClientProvider>,
	);
}
