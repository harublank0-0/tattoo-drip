import { HubSection, MoreLink } from "#/components/directory/hub";
import { Breadcrumbs, PageContainer } from "#/components/discovery/layout";
import { Facts } from "#/components/profile/profile";
import { crumbs } from "#/lib/breadcrumbs";
import { paths } from "#/lib/routes";
import type { SamplePieceView } from "#/lib/sample-types";
import {
	SampleBar,
	SampleImage,
	SampleLabel,
	SamplePieces,
	SampleRef,
} from "./sample-parts.tsx";

/**
 * A sample tattoo's or flash design's page: the picture, what it is, whose
 * fictional profile it belongs to, and more by the same artist. No request
 * button: the artist doesn't exist.
 */
export function SamplePiecePage({
	piece,
	more,
}: {
	piece: SamplePieceView;
	more: readonly SamplePieceView[];
}) {
	const flash = piece.kind === "flash";
	return (
		<>
			<SampleBar name={piece.artist.name} kind="artist" />
			<PageContainer className="pt-6 lg:pt-10">
				<Breadcrumbs items={crumbs.samplePiece(piece)} />
			</PageContainer>
			<article aria-labelledby="sample-piece-title">
				<PageContainer className="grid gap-8 pt-6 pb-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-12 lg:pt-10 lg:pb-20">
					<div
						className="mx-auto"
						// The artwork page's rule (ArtworkImage): never taller than 80% of the screen.
						style={{ width: "min(100%, calc(80svh * 0.8))" }}
					>
						<SampleImage
							image={piece.image}
							alt={piece.alt}
							title={piece.title}
							sizes="(min-width: 64rem) 58vw, 100vw"
							priority
							large
						/>
					</div>
					<div className="flex min-w-0 flex-col gap-6">
						<div className="flex flex-col gap-3">
							<p className="eyebrow text-muted-foreground">
								{flash ? "Sample flash design" : "Sample tattoo"}
							</p>
							<h1
								id="sample-piece-title"
								className="font-display text-display-lg font-bold break-words"
							>
								{piece.title}
							</h1>
							<p className="text-lg">
								{"By "}
								<SampleRef kind="artist" to={piece.artist} />
								{piece.studio && (
									<>
										{" at "}
										<SampleRef kind="studio" to={piece.studio} />
									</>
								)}
							</p>
							<SampleLabel kind="artist" />
						</div>
						<p className="max-w-prose text-lg">{piece.description}</p>
						<div
							role="note"
							className="border-l-2 border-accent pl-4 text-sm text-ink-muted"
						>
							{piece.image
								? `This AI-generated image belongs to a fictional sample profile. ${flash ? "It is not a design by a real artist." : "It is a computer-made picture, not a photograph: the tattoo and the person don't exist."}`
								: "This piece belongs to a fictional sample profile. Its image is a placeholder: an AI-generated image will take its place."}
						</div>
						<Facts
							items={[
								{
									term: "Styles",
									value: piece.styles.map((style) => style.name).join(", "),
								},
								{ term: "Suggested size", value: piece.size },
								{
									term: flash ? "Suggested placement" : "Placement",
									value: piece.placement,
								},
							]}
						/>
						<MoreLink to={paths.sampleArtist(piece.artist.slug)}>
							View portfolio
						</MoreLink>
					</div>
				</PageContainer>
			</article>
			<HubSection
				id="sample-more-title"
				tone={flash ? "night" : "sunk"}
				eyebrow="Same artist"
				title={`More by ${piece.artist.name}`}
				more={<MoreLink to={paths.samples()}>All sample profiles</MoreLink>}
			>
				<SamplePieces pieces={more} columns="lg:grid-cols-3" />
			</HubSection>
		</>
	);
}
