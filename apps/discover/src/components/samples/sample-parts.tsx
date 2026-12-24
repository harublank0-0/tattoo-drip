import { Link } from "@tanstack/react-router";
import { ArrowRightIcon } from "lucide-react";
import type { ReactNode } from "react";
import { MoreLink } from "#/components/directory/hub";
import { PageContainer } from "#/components/discovery/layout";
import {
	type ImageSource,
	ResponsiveImage,
} from "#/components/discovery/responsive-image";
import { paths } from "#/lib/routes";
import {
	type NamedRef,
	SAMPLE_LABELS,
	type SampleArtistCard,
	type SampleKind,
	type SamplePieceView,
	type SampleStudioCard,
} from "#/lib/sample-types";
import { cn } from "#/lib/utils";

/*
 * The sample gallery's pieces (docs/discover/sample-gallery.md). They link
 * only to other sample pages and never to a booking form: there is no
 * studio behind any of them.
 */

/** "Sample profile · Fictional tattoo artist": beside every sample name. */
export function SampleLabel({
	kind,
	className,
}: {
	kind: SampleKind;
	className?: string;
}) {
	return (
		<span
			data-sample-label={kind}
			className={cn(
				"inline-block self-start border border-current px-2 py-1 text-xs font-medium",
				className,
			)}
		>
			{SAMPLE_LABELS.en[kind]}
		</span>
	);
}

/**
 * The strip under the site header on a sample profile, artwork or flash
 * page: it stays in view, so the name is never on screen without its label.
 */
export function SampleBar({ name, kind }: { name: string; kind: SampleKind }) {
	return (
		<aside
			aria-label="Sample profile notice"
			data-sample-bar=""
			className="sticky top-16 z-30 border-b border-line bg-paper-sunk"
		>
			<PageContainer className="flex flex-wrap items-center gap-x-3 py-2 text-sm">
				<span className="font-medium">{name}</span>
				<span className="text-ink-muted">{SAMPLE_LABELS.en[kind]}</span>
			</PageContainer>
		</aside>
	);
}

/**
 * A sample's picture, or, until one is supplied, a plate that says it is a
 * placeholder: never a stock photo, and never an unlabelled gap.
 */
export function SampleImage({
	image,
	alt,
	title,
	ratio = "4 / 5",
	...rest
}: {
	image: ImageSource | null;
	alt: string;
	/** The placeholder's words: the piece's or studio's name. */
	title: string;
	ratio?: string;
	sizes?: string;
	priority?: boolean;
	large?: boolean;
	className?: string;
}) {
	if (image)
		return <ResponsiveImage image={image} alt={alt} ratio={ratio} {...rest} />;
	return (
		<div
			role="img"
			aria-label={`Placeholder image. Planned photo: ${alt}`}
			className={cn(
				"flex flex-col justify-between gap-4 border border-line-strong bg-paper-sunk p-3 text-ink sm:p-4",
				rest.className,
			)}
			style={{ aspectRatio: ratio }}
		>
			<span className="eyebrow text-ink-muted">Placeholder</span>
			<span className="flex flex-col gap-1">
				<span className="font-display text-xl leading-tight font-bold break-words sm:text-2xl">
					{title}
				</span>
				<span className="text-xs text-ink-muted sm:text-sm">Photo to come</span>
			</span>
		</div>
	);
}

export const piecePath = (piece: Pick<SamplePieceView, "kind" | "slug">) =>
	piece.kind === "flash"
		? paths.sampleFlash(piece.slug)
		: paths.sampleTattoo(piece.slug);

const INLINE =
	"font-medium text-current underline decoration-1 underline-offset-4 hover:decoration-2";

/** An inline link to a sample artist or studio. */
export function SampleRef({ kind, to }: { kind: SampleKind; to: NamedRef }) {
	return (
		<Link
			to={
				kind === "artist"
					? paths.sampleArtist(to.slug)
					: paths.sampleStudio(to.slug)
			}
			className={INLINE}
		>
			{to.name}
		</Link>
	);
}

/** Pieces in columns; each opens its page, and its caption credits the artist. */
export function SamplePieces({
	pieces,
	credit = false,
	columns = "lg:grid-cols-4",
}: {
	pieces: readonly SamplePieceView[];
	/** Name the artist: wherever a list holds more than one artist's work. */
	credit?: boolean;
	columns?: string;
}) {
	return (
		<ul
			className={cn(
				"grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 sm:gap-x-4 lg:gap-x-6 lg:gap-y-12",
				columns,
			)}
		>
			{pieces.map((piece) => (
				<li key={piece.slug} className="flex flex-col gap-2">
					<Link to={piecePath(piece)} className="group block">
						<SampleImage
							image={piece.image}
							alt={piece.alt}
							title={piece.title}
							sizes="(min-width: 64rem) 22vw, (min-width: 40rem) 33vw, 50vw"
						/>
					</Link>
					<div className="flex flex-col gap-0.5 text-sm text-muted-foreground">
						<span className="font-medium text-foreground">{piece.title}</span>
						{credit && (
							<span>
								<SampleRef kind="artist" to={piece.artist} />
								{" · Fictional artist"}
							</span>
						)}
						<span>
							{piece.kind === "flash"
								? piece.size
								: piece.styles.map((style) => style.name).join(" · ")}
						</span>
					</div>
				</li>
			))}
		</ul>
	);
}

export function SampleArtistCards({
	artists,
}: {
	artists: readonly SampleArtistCard[];
}) {
	return (
		<ul className="grid gap-x-4 gap-y-10 min-[26rem]:grid-cols-2 lg:grid-cols-4 lg:gap-x-6">
			{artists.map((artist) => (
				<li key={artist.slug}>
					<Link
						to={paths.sampleArtist(artist.slug)}
						className="group flex h-full flex-col gap-3"
					>
						<SampleImage
							image={artist.lead.image}
							alt={artist.lead.alt}
							title={artist.lead.title}
							sizes="(min-width: 64rem) 22vw, (min-width: 26rem) 50vw, 100vw"
						/>
						<h3 className="font-display text-xl font-bold break-words sm:text-2xl">
							{artist.name}
						</h3>
						<SampleLabel kind="artist" />
						<span className="text-sm">
							{`${artist.studio ? `at ${artist.studio.name}` : "Solo artist"} · ${artist.place}`}
						</span>
						<span className="text-sm text-muted-foreground">
							{artist.styles.map((style) => style.name).join(", ")}
						</span>
						<ViewLink>View portfolio</ViewLink>
					</Link>
				</li>
			))}
		</ul>
	);
}

export function SampleStudioCards({
	studios,
}: {
	studios: readonly SampleStudioCard[];
}) {
	return (
		<ul className="border-t border-ink">
			{studios.map((studio) => (
				<li key={studio.slug} className="border-b border-line">
					<Link
						to={paths.sampleStudio(studio.slug)}
						className="group grid gap-6 py-8 sm:grid-cols-2 sm:items-center lg:gap-12"
					>
						<span className="grid grid-cols-2 gap-1">
							{studio.works.map((work) => (
								<SampleImage
									key={work.slug}
									image={work.image}
									alt={work.alt}
									title={work.title}
									sizes="(min-width: 40rem) 25vw, 50vw"
								/>
							))}
						</span>
						<span className="flex min-w-0 flex-col gap-3">
							<span className="flex items-center gap-4">
								<StudioMark slug={studio.slug} className="size-14" />
								<h3 className="min-w-0 font-display text-display-md font-bold break-words">
									{studio.name}
								</h3>
							</span>
							<SampleLabel kind="studio" />
							<span className="text-lg">{studio.tagline}</span>
							<span className="text-sm text-muted-foreground">
								{`${studio.place} · ${studio.artists.map((artist) => artist.name).join(" and ")}`}
							</span>
							<ViewLink>Preview profile</ViewLink>
						</span>
					</Link>
				</li>
			))}
		</ul>
	);
}

/** The words of a card's link (the whole card is the link). */
function ViewLink({ children }: { children: ReactNode }) {
	return (
		<span className="mt-auto inline-flex min-h-11 items-center gap-1.5 text-sm font-medium underline-offset-4 group-hover:underline lg:min-h-0">
			{children}
			<ArrowRightIcon className="size-4" aria-hidden="true" />
		</span>
	);
}

/** Style names as plain text: a style page lists real artists, so samples don't link there. */
export function SampleStyles({ styles }: { styles: readonly NamedRef[] }) {
	return (
		<p className="text-muted-foreground">
			{styles.map((style) => style.name).join(" · ")}
		</p>
	);
}

const MARKS: Record<string, ReactNode> = {
	// A black flower.
	"kalo-phool": (
		<>
			{[0, 60, 120, 180, 240, 300].map((turn) => (
				<path
					key={turn}
					d="M32 30C22 24 22 10 32 5C42 10 42 24 32 30Z"
					fill="currentColor"
					transform={`rotate(${turn} 32 32)`}
				/>
			))}
			<circle cx="32" cy="32" r="4" className="fill-paper" />
		</>
	),
	// A low sun over a long horizon.
	"lamo-din": (
		<g fill="none" stroke="currentColor" strokeWidth="3">
			<path d="M16 38a16 16 0 0 1 32 0" fill="currentColor" />
			<path d="M4 38H60M12 46H52M22 54H42M32 8V15M11 17l5 5M53 17l-5 5" />
		</g>
	),
	// A bridge and its reflection.
	"purano-pul": (
		<g fill="none" stroke="currentColor" strokeWidth="3">
			<path d="M4 26H60M4 32H60" />
			<path d="M10 32a22 20 0 0 1 44 0" transform="matrix(1 0 0 -1 0 64)" />
			<path d="M20 32V48M32 32V51M44 32V48M14 12V26M50 12V26M14 14Q32 30 50 14" />
		</g>
	),
};

/** A sample studio's own mark; decorative (its name is beside it). */
export function StudioMark({
	slug,
	className,
}: {
	slug: string;
	className?: string;
}) {
	return (
		<svg
			viewBox="0 0 64 64"
			aria-hidden="true"
			className={cn("shrink-0 text-ink", className)}
		>
			{MARKS[slug]}
		</svg>
	);
}

/** The way from a page of live results to the samples, saying what they are. */
export function SampleInvite({ className }: { className?: string }) {
	return (
		<div
			className={cn(
				"flex flex-col items-start gap-2 border-l-2 border-accent pl-6",
				className,
			)}
		>
			<p className="max-w-xl text-ink-muted">
				Want to see what a profile looks like? The sample gallery has fictional
				artists and studios with flash designs to explore.
			</p>
			<MoreLink to={paths.samples()}>See sample profiles</MoreLink>
		</div>
	);
}
