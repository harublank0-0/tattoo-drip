import type { ImageSource } from "#/components/discovery/responsive-image";

/**
 * The sample gallery's shapes and words (docs/discover/sample-gallery.md).
 * Apart from the dataset, so components can read these without pulling the
 * profiles' text into a live page's bundle.
 */

export type SampleKind = "artist" | "studio";

/**
 * The label beside every sample name. Discover's pages are English only;
 * the Nepali words are ready for when it has a Nepali version.
 */
export const SAMPLE_LABELS: Record<"en" | "ne", Record<SampleKind, string>> = {
	en: {
		artist: "Sample profile · Fictional tattoo artist",
		studio: "Sample profile · Fictional tattoo studio",
	},
	ne: {
		artist: "नमुना प्रोफाइल · काल्पनिक ट्याटु कलाकार",
		studio: "नमुना प्रोफाइल · काल्पनिक ट्याटु स्टुडियो",
	},
};

export type SamplePiece = {
	/** Unique across the gallery: its address and its image's file name. */
	slug: string;
	title: string;
	description: string;
	styles: readonly string[];
	placement: string;
	/** What the image shows, or will show while it is a placeholder. */
	alt: string;
	/** Flash only: a suggested size. */
	size?: string;
};

export type SampleArtist = {
	slug: string;
	name: string;
	/** Their studio's slug, or null for a solo artist. */
	studio: string | null;
	place: string;
	styles: readonly string[];
	tagline: string;
	bio: string;
	approach: string;
	portfolio: readonly SamplePiece[];
	flash: readonly SamplePiece[];
};

export type SampleStudio = {
	slug: string;
	name: string;
	place: string;
	tagline: string;
	intro: string;
	atmosphere: string;
	coverAlt: string;
	hours: readonly { days: string; hours: string }[];
	goodToKnow: readonly { label: string; text: string }[];
};

export type NamedRef = { slug: string; name: string };

/** A piece as a page shows it: styles named, artist credited, image resolved. */
export type SamplePieceView = Omit<SamplePiece, "styles"> & {
	kind: "tattoo" | "flash";
	styles: NamedRef[];
	artist: NamedRef;
	studio: NamedRef | null;
	/** Null while its image hasn't been supplied: shown as a labelled placeholder. */
	image: ImageSource | null;
};

export type SampleArtistCard = {
	slug: string;
	name: string;
	place: string;
	tagline: string;
	studio: NamedRef | null;
	styles: NamedRef[];
	lead: SamplePieceView;
};

export type SampleStudioCard = {
	slug: string;
	name: string;
	place: string;
	tagline: string;
	artists: NamedRef[];
	styles: NamedRef[];
	/** One piece by each resident, for the card's strip. */
	works: SamplePieceView[];
};
