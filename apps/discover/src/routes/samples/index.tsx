import { createFileRoute } from "@tanstack/react-router";
import { HubSection } from "#/components/directory/hub";
import { PageHeader } from "#/components/discovery/layout";
import {
	SampleArtistCards,
	SamplePieces,
	SampleStudioCards,
} from "#/components/samples/sample-parts";
import { crumbs } from "#/lib/breadcrumbs";
import { pageMeta } from "#/lib/seo";

/**
 * `/samples`: the sample gallery (docs/discover/sample-gallery.md). Fictional
 * profiles from this app's own dataset: no API read, no booking, and never
 * indexed (`staticData`; the path isn't in INDEXABLE_PATHS either).
 */
export const Route = createFileRoute("/samples/")({
	staticData: { noindex: true },
	loader: async () => (await import("#/lib/samples")).sampleGallery(),
	head: () => ({
		meta: pageMeta({
			title: "Sample profiles",
			description:
				"A gallery of fictional tattoo artists and studios, made by Tattoo Drip to show what a profile on Discover can look like.",
		}),
	}),
	component: SampleGallery,
});

function SampleGallery() {
	const { solo, residents, studios, wall } = Route.useLoaderData();
	return (
		<>
			<PageHeader
				eyebrow="Sample profiles"
				title="The sample gallery"
				intro={
					<>
						<p>
							Ten fictional artists and three fictional studios, imagined across
							Nepal. Tattoo Drip created them to demonstrate the platform while
							real artists join. Look around as you would at an exhibition.
						</p>
						<p className="mt-3">
							Nobody here is real and nothing here can be booked. Every picture
							is AI-generated, including the ones that look like photographs.
						</p>
					</>
				}
				breadcrumbs={crumbs.samples()}
			/>
			<HubSection
				id="samples-wall-title"
				tone="night"
				eyebrow="On the wall"
				title="One tattoo by each artist"
				intro="AI-generated pictures. No real person or tattoo is shown."
			>
				<SamplePieces pieces={wall} credit columns="lg:grid-cols-5" />
			</HubSection>
			<HubSection
				id="samples-solo-title"
				eyebrow="Solo artists"
				title="Working on their own"
			>
				<SampleArtistCards artists={solo} />
			</HubSection>
			<HubSection
				id="samples-studios-title"
				tone="sunk"
				eyebrow="Studios"
				title="Three rooms, two artists each"
			>
				<SampleStudioCards studios={studios} />
			</HubSection>
			<HubSection
				id="samples-residents-title"
				eyebrow="Resident artists"
				title="Who works there"
			>
				<SampleArtistCards artists={residents} />
			</HubSection>
		</>
	);
}
