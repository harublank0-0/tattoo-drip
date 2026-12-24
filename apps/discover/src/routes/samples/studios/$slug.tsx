import { createFileRoute, notFound } from "@tanstack/react-router";
import { HubSection } from "#/components/directory/hub";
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
	StudioMark,
} from "#/components/samples/sample-parts";
import { buttonVariants } from "#/components/ui/button";
import { crumbs } from "#/lib/breadcrumbs";
import { paths } from "#/lib/routes";
import { pageMeta } from "#/lib/seo";

/** `/samples/studios/:slug`: a fictional studio, its residents and their work. */
export const Route = createFileRoute("/samples/studios/$slug")({
	staticData: { noindex: true },
	loader: async ({ params }) => {
		const { sampleStudio } = await import("#/lib/samples");
		const studio = sampleStudio(params.slug);
		if (!studio) throw notFound();
		return studio;
	},
	head: ({ loaderData: studio }) => ({
		meta: studio
			? pageMeta({
					title: `${studio.name} (sample tattoo studio)`,
					description: `A fictional studio profile, made by Tattoo Drip as an example. ${studio.tagline}`,
				})
			: [],
	}),
	component: SampleStudioProfile,
});

function SampleStudioProfile() {
	const studio = Route.useLoaderData();
	return (
		<>
			<SampleBar name={studio.name} kind="studio" />
			<ProfileHero
				breadcrumbs={crumbs.sample(studio.name)}
				eyebrow="Tattoo studio"
				title={studio.name}
				badge={<StudioMark slug={studio.slug} className="size-16 sm:size-20" />}
				meta={
					<>
						<SampleLabel kind="studio" />
						<p className="text-lg">{`${studio.place}, Nepal`}</p>
						<SampleStyles styles={studio.styles} />
						<p className="max-w-prose text-lg">{studio.tagline}</p>
					</>
				}
				media={
					<figure className="flex flex-col gap-2">
						<SampleImage
							image={studio.cover}
							alt={studio.coverAlt}
							title={`Inside ${studio.name}`}
							ratio="4 / 3"
							sizes="(min-width: 64rem) 55vw, 100vw"
							priority
							large
						/>
						{studio.cover && (
							<figcaption className="text-sm text-ink-muted">
								AI-generated picture of a room that doesn't exist.
							</figcaption>
						)}
					</figure>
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
							href="#sample-artists-title"
							className={buttonVariants({ variant: "outline", size: "lg" })}
						>
							Meet the artists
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
							title={`About ${studio.name}`}
						/>
						<PlainText text={studio.intro} />
					</div>
					<Facts
						items={[
							{ term: "The room", value: studio.atmosphere },
							{
								term: "Artists",
								value: (
									<ul className="flex flex-col gap-1">
										{studio.artists.map((artist) => (
											<li key={artist.slug}>
												<SampleRef kind="artist" to={artist} />
											</li>
										))}
									</ul>
								),
							},
							{ term: "Where", value: `${studio.place}, Nepal` },
						]}
					/>
				</div>
			</EditorialSection>
			<HubSection
				id="sample-artists-title"
				tone="sunk"
				eyebrow="Resident artists"
				title={`Artists at ${studio.name}`}
			>
				<SampleArtistCards artists={studio.residents} />
			</HubSection>
			<HubSection
				id="sample-flash-title"
				tone="night"
				eyebrow="Flash"
				title={`Flash at ${studio.name}`}
				intro="Example designs, generated with AI."
			>
				<SamplePieces pieces={studio.flash} credit columns="lg:grid-cols-3" />
			</HubSection>
			<HubSection
				id="sample-portfolio-title"
				eyebrow="Portfolio"
				title={`Work at ${studio.name}`}
				intro="AI-generated pictures of imagined pieces. No real person or tattoo is shown."
			>
				<SamplePieces pieces={studio.portfolio} credit />
			</HubSection>
			<EditorialSection
				tone="sunk"
				labelledBy="sample-know-title"
				className="lg:py-20"
			>
				<div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
					<SectionHeading
						id="sample-know-title"
						eyebrow="Example details"
						title="Good to know"
						intro="Made up, to show where a studio's own hours and house rules go."
					/>
					<Facts
						items={[
							{
								term: "Example hours",
								value: (
									<ul>
										{studio.hours.map((line) => (
											<li key={line.days} className="flex gap-4">
												<span className="w-28 shrink-0 font-medium">
													{line.days}
												</span>
												<span>{line.hours}</span>
											</li>
										))}
									</ul>
								),
							},
							...studio.goodToKnow.map((item) => ({
								term: item.label,
								value: item.text,
							})),
						]}
					/>
				</div>
			</EditorialSection>
			<RelatedLinks
				id="sample-related-title"
				title="Keep exploring"
				links={[
					{ key: "samples", to: paths.samples(), text: "All sample profiles" },
					{ key: "studios", to: paths.studios(), text: "Explore real studios" },
				]}
			/>
		</>
	);
}
