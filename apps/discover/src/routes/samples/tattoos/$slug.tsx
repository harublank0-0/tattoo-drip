import { createFileRoute, notFound } from "@tanstack/react-router";
import { SamplePiecePage } from "#/components/samples/sample-piece-page";
import { pageMeta } from "#/lib/seo";

/** `/samples/tattoos/:slug`: one tattoo from a fictional profile. */
export const Route = createFileRoute("/samples/tattoos/$slug")({
	staticData: { noindex: true },
	loader: async ({ params }) => {
		const { samplePiece } = await import("#/lib/samples");
		const found = samplePiece("tattoo", params.slug);
		if (!found) throw notFound();
		return found;
	},
	head: ({ loaderData }) => ({
		meta: loaderData
			? pageMeta({
					title: `${loaderData.piece.title} (sample tattoo)`,
					description: `From the fictional profile of ${loaderData.piece.artist.name}, made by Tattoo Drip as an example. ${loaderData.piece.description}`,
				})
			: [],
	}),
	component: SampleTattoo,
});

function SampleTattoo() {
	return <SamplePiecePage {...Route.useLoaderData()} />;
}
