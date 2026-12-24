import type { ImageSource } from "#/components/discovery/responsive-image";
import { SAMPLE_ARTISTS, SAMPLE_STUDIOS } from "./sample-data.ts";
import images from "./sample-images.json" with { type: "json" };
import type {
	NamedRef,
	SampleArtist,
	SampleArtistCard,
	SamplePiece,
	SamplePieceView,
	SampleStudio,
	SampleStudioCard,
} from "./sample-types.ts";

/**
 * Reads of the sample gallery (docs/discover/sample-gallery.md): a fixed,
 * fictional dataset in this app. Nothing here calls the API, and no live
 * query, list, count or sitemap reads it.
 *
 * Load it with `await import("#/lib/samples")` inside a route's loader, so
 * the dataset stays out of every other page's JavaScript.
 */

/** The platform's style names for the slugs used here (a test compares them). */
export const SAMPLE_STYLES: Record<string, string> = {
	blackwork: "Blackwork",
	"fine-line": "Fine line",
	traditional: "Traditional",
	"neo-traditional": "Neo-traditional",
	realism: "Realism",
	"black-and-grey": "Black and grey",
	colour: "Colour",
	watercolour: "Watercolour",
	japanese: "Japanese",
	geometric: "Geometric",
	dotwork: "Dotwork",
	lettering: "Lettering",
	minimal: "Minimal",
	portrait: "Portrait",
	"cover-up": "Cover-up",
};

const named = (styles: readonly string[]): NamedRef[] =>
	styles.map((slug) => ({ slug, name: SAMPLE_STYLES[slug] ?? slug }));

/**
 * An image's copies in `public/sample-art`, or null when it hasn't been
 * supplied. `sample-images.json` is written by scripts/import-sample-images.mjs.
 */
export function sampleImage(name: string): ImageSource | null {
	const size = (images as Record<string, { width: number; height: number }>)[
		name
	];
	if (!size) return null;
	const url = (width: number) => `/sample-art/${name}-${width}.jpg`;
	return {
		url: url(size.width),
		...size,
		variants: [320, 640]
			.filter((width) => width < size.width)
			.map((width) => ({ url: url(width), width })),
	};
}

const studioOf = (artist: SampleArtist): SampleStudio | undefined =>
	SAMPLE_STUDIOS.find((studio) => studio.slug === artist.studio);

const residentsOf = (studio: SampleStudio) =>
	SAMPLE_ARTISTS.filter((artist) => artist.studio === studio.slug);

const ref = ({ slug, name }: NamedRef): NamedRef => ({ slug, name });

function view(
	artist: SampleArtist,
	kind: SamplePieceView["kind"],
	piece: SamplePiece,
): SamplePieceView {
	const studio = studioOf(artist);
	return {
		...piece,
		kind,
		styles: named(piece.styles),
		artist: ref(artist),
		studio: studio ? ref(studio) : null,
		image: sampleImage(piece.slug),
	};
}

const flashOf = (artist: SampleArtist) =>
	artist.flash.map((piece) => view(artist, "flash", piece));
const portfolioOf = (artist: SampleArtist) =>
	artist.portfolio.map((piece) => view(artist, "tattoo", piece));

function artistCard(artist: SampleArtist): SampleArtistCard {
	const studio = studioOf(artist);
	return {
		slug: artist.slug,
		name: artist.name,
		place: artist.place,
		tagline: artist.tagline,
		studio: studio ? ref(studio) : null,
		styles: named(artist.styles),
		lead: flashOf(artist)[0] as SamplePieceView,
	};
}

function studioCard(studio: SampleStudio): SampleStudioCard {
	const residents = residentsOf(studio);
	return {
		slug: studio.slug,
		name: studio.name,
		place: studio.place,
		tagline: studio.tagline,
		artists: residents.map(ref),
		styles: named([...new Set(residents.flatMap((each) => each.styles))]),
		works: residents.map((each) => flashOf(each)[1] as SamplePieceView),
	};
}

/** One from each list in turn, so a studio's gallery mixes its artists. */
function interleave<T>(lists: readonly (readonly T[])[]): T[] {
	const longest = Math.max(0, ...lists.map((list) => list.length));
	return Array.from({ length: longest }, (_, index) =>
		lists.flatMap((list) => list.slice(index, index + 1)),
	).flat();
}

/** `/samples`: every profile, and one tattoo by each artist. */
export function sampleGallery() {
	return {
		solo: SAMPLE_ARTISTS.filter((artist) => !artist.studio).map(artistCard),
		residents: SAMPLE_ARTISTS.filter((artist) => artist.studio).map(artistCard),
		studios: SAMPLE_STUDIOS.map(studioCard),
		wall: SAMPLE_ARTISTS.map(
			(artist) => portfolioOf(artist)[0] as SamplePieceView,
		),
	};
}

/** The homepage's few cards: a mix of solo artists and residents. */
export function sampleTeaser(): SampleArtistCard[] {
	return ["anvi-rajkarni", "suvani-bajra", "yeshi-thakuri", "rewan-chaulagai"]
		.flatMap((slug) => SAMPLE_ARTISTS.filter((artist) => artist.slug === slug))
		.map(artistCard);
}

export function sampleArtist(slug: string) {
	const artist = SAMPLE_ARTISTS.find((each) => each.slug === slug);
	if (!artist) return null;
	const { bio, approach } = artist;
	return {
		...artistCard(artist),
		bio,
		approach,
		flash: flashOf(artist),
		portfolio: portfolioOf(artist),
		colleagues: SAMPLE_ARTISTS.filter(
			(each) =>
				artist.studio && each.studio === artist.studio && each !== artist,
		).map(artistCard),
	};
}

export function sampleStudio(slug: string) {
	const studio = SAMPLE_STUDIOS.find((each) => each.slug === slug);
	if (!studio) return null;
	const residents = residentsOf(studio);
	const { intro, atmosphere, coverAlt, hours, goodToKnow } = studio;
	return {
		...studioCard(studio),
		intro,
		atmosphere,
		coverAlt,
		hours,
		goodToKnow,
		cover: sampleImage(`cover-${studio.slug}`),
		residents: residents.map(artistCard),
		flash: interleave(residents.map(flashOf)),
		portfolio: interleave(residents.map(portfolioOf)),
	};
}

/** A tattoo or a flash design, with more of the same kind by its artist. */
export function samplePiece(kind: SamplePieceView["kind"], slug: string) {
	for (const artist of SAMPLE_ARTISTS) {
		const pieces = kind === "flash" ? flashOf(artist) : portfolioOf(artist);
		const piece = pieces.find((each) => each.slug === slug);
		if (piece) return { piece, more: pieces.filter((each) => each !== piece) };
	}
	return null;
}

export type SampleGalleryData = ReturnType<typeof sampleGallery>;
export type SampleArtistData = NonNullable<ReturnType<typeof sampleArtist>>;
export type SampleStudioData = NonNullable<ReturnType<typeof sampleStudio>>;
