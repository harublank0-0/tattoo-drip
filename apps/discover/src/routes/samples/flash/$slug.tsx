import { createFileRoute, notFound } from "@tanstack/react-router";
import { SamplePiecePage } from "#/components/samples/sample-piece-page";
import { pageMeta } from "#/lib/seo";

/** `/samples/flash/:slug`: one flash design from a fictional profile. */
export const Route = createFileRoute("/samples/flash/$slug")({
	staticData: { noindex: true },
	loader: async ({ params }) => {
		const { samplePiece } = await import("#/lib/samples");
		const found = samplePiece("flash", params.slug);
		if (!found) throw notFound();
		return found;
	},
	head: ({ loaderData }) => ({
		meta: loaderData
			? pageMeta({
					title: `${loaderData.piece.title} (sample flash design)`,
					description: `From the fictional profile of ${loaderData.piece.artist.name}, made by Tattoo Drip as an example. ${loaderData.piece.description}`,
				})
			: [],
	}),
	component: SampleFlash,
});

function SampleFlash() {
	return <SamplePiecePage {...Route.useLoaderData()} />;
}
