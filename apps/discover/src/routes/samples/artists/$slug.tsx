import { createFileRoute, notFound } from "@tanstack/react-router";
import { HubSection, MoreLink } from "#/components/directory/hub";
import {
	EditorialSection,
	SectionHeading,
} from "#/components/discovery/layout";
import {
	Facts,
	PlainText,
	ProfileHero,
	RelatedLinks,
} from "#/components/profile/profile";
import {
	SampleArtistCards,
	SampleBar,
	SampleImage,
	SampleLabel,
	SamplePieces,
	SampleRef,
	SampleStyles,
} from "#/components/samples/sample-parts";
import { buttonVariants } from "#/components/ui/button";
import { crumbs } from "#/lib/breadcrumbs";
import { paths } from "#/lib/routes";
import { pageMeta } from "#/lib/seo";

/** `/samples/artists/:slug`: a fictional artist, solo or a studio's resident. */
export const Route = createFileRoute("/samples/artists/$slug")({
	staticData: { noindex: true },
	loader: async ({ params }) => {
		const { sampleArtist } = await import("#/lib/samples");
		const artist = sampleArtist(params.slug);
		if (!artist) throw notFound();
		return artist;
	},
	head: ({ loaderData: artist }) => ({
		meta: artist
			? pageMeta({
					title: `${artist.name} (sample tattoo artist)`,
					description: `A fictional artist profile, made by Tattoo Drip as an example. ${artist.tagline}`,
				})
			: [],
	}),
	component: SampleArtistProfile,
});

function SampleArtistProfile() {
	const artist = Route.useLoaderData();
	return (
		<>
			<SampleBar name={artist.name} kind="artist" />
			<ProfileHero
				breadcrumbs={crumbs.sample(artist.name)}
				eyebrow={artist.studio ? "Resident artist" : "Solo artist"}
				title={artist.name}
				meta={
					<>
						<SampleLabel kind="artist" />
						<p className="text-lg">
							{artist.studio ? (
								<>
									{"At "}
									<SampleRef kind="studio" to={artist.studio} />
								</>
							) : (
								"Works independently"
							)}
							{` · ${artist.place}, Nepal`}
						</p>
						<SampleStyles styles={artist.styles} />
						<p className="max-w-prose text-lg">{artist.tagline}</p>
					</>
				}
				media={
					<div className="mx-auto w-full max-w-xl">
						<SampleImage
							image={artist.lead.image}
							alt={artist.lead.alt}
							title={artist.lead.title}
							sizes="(min-width: 64rem) 36rem, 100vw"
							priority
							large
						/>
					</div>
				}
				actions={
					<div className="flex flex-wrap gap-3">
						<a
							href="#sample-portfolio-title"
							className={buttonVariants({ variant: "primary", size: "lg" })}
						>
							View portfolio
						</a>
						<a
							href="#sample-flash-title"
							className={buttonVariants({ variant: "outline", size: "lg" })}
						>
							View flash
						</a>
					</div>
				}
			/>
			<EditorialSection labelledBy="sample-about-title" className="lg:py-20">
				<div className="grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
					<div className="flex flex-col gap-6">
						<SectionHeading
							id="sample-about-title"
							eyebrow="About"
							title={`About ${artist.name}`}
						/>
						<PlainText text={artist.bio} />
					</div>
					<Facts
						items={[
							{ term: "Working together", value: artist.approach },
							{
								term: "Specialties",
								value: artist.styles.map((style) => style.name).join(", "),
							},
							{
								term: "Studio",
								value: artist.studio ? (
									<SampleRef kind="studio" to={artist.studio} />
								) : (
									"Independent"
								),
							},
							{ term: "Where", value: `${artist.place}, Nepal` },
						]}
					/>
				</div>
			</EditorialSection>
			<HubSection
				id="sample-flash-title"
				tone="night"
				eyebrow="Flash"
				title={`Flash by ${artist.name}`}
				intro="Example designs, generated with AI."
			>
				<SamplePieces pieces={artist.flash} columns="lg:grid-cols-3" />
			</HubSection>
			<HubSection
				id="sample-portfolio-title"
				eyebrow="Portfolio"
				title={`Work by ${artist.name}`}
				intro="AI-generated pictures of imagined pieces. No real person or tattoo is shown."
			>
				<SamplePieces pieces={artist.portfolio} />
			</HubSection>
			{artist.studio && artist.colleagues.length > 0 && (
				<HubSection
					id="sample-studio-title"
					tone="sunk"
					eyebrow="Same studio"
					title={`Also at ${artist.studio.name}`}
					more={
						<MoreLink to={paths.sampleStudio(artist.studio.slug)}>
							{`Preview ${artist.studio.name}`}
						</MoreLink>
					}
				>
					<SampleArtistCards artists={artist.colleagues} />
				</HubSection>
			)}
			<RelatedLinks
				id="sample-related-title"
				title="Keep exploring"
				links={[
					{ key: "samples", to: paths.samples(), text: "All sample profiles" },
					{ key: "artists", to: paths.artists(), text: "Find real artists" },
				]}
			/>
		</>
	);
}
