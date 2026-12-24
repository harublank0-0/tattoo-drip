import { MoreLink } from "#/components/directory/hub";
import {
	EditorialSection,
	SectionHeading,
} from "#/components/discovery/layout";
import { paths } from "#/lib/routes";
import type { SampleArtistCard } from "#/lib/sample-types";
import { SampleArtistCards } from "./sample-parts.tsx";

/** The homepage's way into the sample gallery. */
export function SampleTeaser({
	artists,
}: {
	artists: readonly SampleArtistCard[];
}) {
	return (
		<EditorialSection tone="sunk" labelledBy="samples-title">
			<div className="mb-10 flex flex-col gap-6 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
				<SectionHeading
					id="samples-title"
					eyebrow="Sample gallery"
					title="Sample profiles"
					intro="Fictional artists and studios, made by Tattoo Drip to show what a profile can hold. They can't be booked, and the pictures are AI-generated."
				/>
				<MoreLink to={paths.samples()}>Visit the sample gallery</MoreLink>
			</div>
			<SampleArtistCards artists={artists} />
		</EditorialSection>
	);
}
