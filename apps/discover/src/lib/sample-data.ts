import type { SampleArtist, SampleStudio } from "./sample-types.ts";

/**
 * The sample gallery's fictional artists and studios
 * (docs/discover/sample-gallery.md). Written for this page only: nobody here
 * exists, nothing here is in the platform's database, and nothing here may
 * hold an address, a phone number, a link, a price, a review or a booking.
 * Style slugs are the platform's (a test compares them with its list).
 *
 * Imported only through src/lib/samples.ts, which the sample routes load, so
 * this text never ships with the live pages.
 */

export const SAMPLE_ARTISTS: readonly SampleArtist[] = [
	{
		slug: "suvani-bajra",
		name: "Suvani Bajra",
		studio: null,
		place: "Patan, Lalitpur",
		styles: ["geometric", "dotwork", "blackwork"],
		tagline: "Lattice, brick and shadow, built one dot at a time.",
		bio: "Suvani draws the way a carpenter plans a window: grid first, ornament second. The patterns start with lattices, brick courses and door frames seen on walks around Patan, then get reduced until they hold up as skin-sized geometry.\n\nMost pieces are pure black, with shading done entirely in dots. Suvani leaves more bare skin than you might expect, because a pattern needs quiet around it to be read.",
		approach:
			"Suvani measures before drawing. Expect a first visit with a tape and a marker, a paper mock-up wrapped around the limb, and a second visit for the tattoo itself. Symmetrical work is checked standing, sitting and with the arm turned.",
		portfolio: [
			{
				slug: "courtyard-grid",
				title: "Courtyard Grid",
				description:
					"Nine linked squares that tighten towards the elbow, so the pattern seems to fold when the arm bends.",
				styles: ["geometric", "blackwork"],
				placement: "Outer forearm",
				alt: "Black geometric lattice of nine linked squares on a medium-brown outer forearm, narrowing towards the elbow",
			},
			{
				slug: "salt-and-soot",
				title: "Salt and Soot",
				description:
					"A shoulder cap that fades from solid black to single dots over about a hand's width.",
				styles: ["dotwork", "blackwork"],
				placement: "Shoulder",
				alt: "Rounded shoulder cap tattoo fading from solid black at the top to scattered single dots on deep brown skin",
			},
			{
				slug: "nine-thresholds",
				title: "Nine Thresholds",
				description:
					"Nested doorways running down the spine, each one a little plainer than the last.",
				styles: ["geometric", "dotwork"],
				placement: "Upper back, along the spine",
				alt: "Column of nested geometric doorway shapes in fine black line and dot shading along the upper spine of a light-brown back",
			},
			{
				slug: "tile-cuff",
				title: "Tile Cuff",
				description:
					"A repeating tile band with one tile left empty on the inside of the wrist.",
				styles: ["geometric", "blackwork"],
				placement: "Wrist",
				alt: "Black band of repeating square tiles around a tan wrist, with a single blank tile on the inner side",
			},
		],
		flash: [
			{
				slug: "window-rose",
				title: "Window Rose",
				description:
					"Two crossed squares around an eight-petal centre, ringed with dot shading. Works best kept large enough for the double lines to stay open.",
				styles: ["geometric", "dotwork"],
				size: "12 cm across",
				placement: "Shoulder blade or thigh",
				alt: "Flash design of an eight-petal rosette inside two crossed squares and a dotted ring, in black ink",
			},
			{
				slug: "brick-moon",
				title: "Brick Moon",
				description:
					"A crescent laid in brick courses, with some bricks filled solid and a scatter of dots where the dark side would be.",
				styles: ["blackwork", "dotwork"],
				size: "9 cm tall",
				placement: "Inner arm or calf",
				alt: "Flash design of a crescent moon built from bricks, with dot shading and three small four-point stars",
			},
			{
				slug: "threshold-band",
				title: "Threshold Band",
				description:
					"A band of tall diamonds between scalloped borders. The repeat is adjusted so it meets cleanly at the back of the arm.",
				styles: ["geometric", "blackwork"],
				size: "6 cm deep, measured to the arm",
				placement: "Upper arm or calf",
				alt: "Flash design of a horizontal black band with six tall diamonds between scalloped and dotted borders",
			},
		],
	},
	{
		slug: "tashin-ghale",
		name: "Tashin Ghale",
		studio: null,
		place: "Pokhara",
		styles: ["fine-line", "minimal"],
		tagline: "Small landscapes with most of the landscape left out.",
		bio: "Tashin works with one needle and very few marks. A ridge might be a single line that never lifts, a lake three strokes and a gap. The subjects are what sits outside the window in Pokhara: water, weather, field edges, boats at rest.\n\nThe finished pieces are quiet on purpose. Tashin would rather take a line away than add one.",
		approach:
			"Bring a place, not a picture. Tashin asks where you were standing and what the light was doing, sketches while you talk, and offers two or three versions with different amounts of detail. Very thin lines soften with time, so expect an honest chat about minimum size.",
		portfolio: [
			{
				slug: "far-shore",
				title: "Far Shore",
				description:
					"One unbroken line that is a hill going one way and its reflection coming back.",
				styles: ["fine-line", "minimal"],
				placement: "Collarbone",
				alt: "Single fine black line forming a hill and its reflection below the collarbone on light-brown skin",
			},
			{
				slug: "rain-on-the-way",
				title: "Rain on the Way",
				description:
					"A low cloud and eleven slanted strokes, spaced wider as they fall.",
				styles: ["fine-line"],
				placement: "Inner forearm",
				alt: "Small fine line cloud with slanted rain strokes on the inside of a pale tan forearm",
			},
			{
				slug: "terrace-steps",
				title: "Terrace Steps",
				description:
					"Contour lines of a terraced slope, following the curve of the ribs.",
				styles: ["fine-line", "minimal"],
				placement: "Ribs",
				alt: "Parallel fine contour lines suggesting terraced fields curving along the ribs of a medium-brown torso",
			},
			{
				slug: "last-boat-in",
				title: "Last Boat In",
				description:
					"A boat the length of a thumbnail, with its rope trailing to the ankle bone.",
				styles: ["minimal"],
				placement: "Ankle",
				alt: "Tiny single-line rowing boat with a trailing rope above the ankle bone on deep brown skin",
			},
		],
		flash: [
			{
				slug: "ridge-at-six",
				title: "Ridge at Six",
				description:
					"A ridgeline, an open sun and five strokes of water. The sun stays empty so the skin does the work.",
				styles: ["fine-line", "minimal"],
				size: "8 cm wide",
				placement: "Inner forearm or upper back",
				alt: "Fine line flash design of a mountain ridge under an open circle sun, with water lines below",
			},
			{
				slug: "two-boats",
				title: "Two Boats",
				description:
					"One boat with an oar, one drifting. Can be split into two matching pieces for two people.",
				styles: ["fine-line"],
				size: "7 cm wide",
				placement: "Ribs or outer ankle",
				alt: "Fine line flash design of two wooden boats on calm water with a low hill behind",
			},
			{
				slug: "barley-stem",
				title: "Barley Stem",
				description:
					"A single ripe ear with long whiskers. The whiskers are the first thing to simplify if you want it smaller.",
				styles: ["fine-line"],
				size: "11 cm tall",
				placement: "Forearm or along the shin",
				alt: "Fine line flash design of one ear of barley with long whiskers and two narrow leaves",
			},
		],
	},
	{
		slug: "rewan-chaulagai",
		name: "Rewan Chaulagai",
		studio: null,
		place: "Dharan",
		styles: ["traditional", "colour"],
		tagline: "Thick outlines, five colours and a sense of humour.",
		bio: "Rewan paints bold traditional flash about ordinary things: tea glasses, chillies, matchboxes, the neighbour's rooster. The rules are old ones. Heavy outline, plenty of black, a short list of colours and nothing that can't be recognised from across the road.\n\nThe jokes are usually hidden in the banner.",
		approach:
			"Rewan likes a quick decision. Pick from the wall, change one thing, and get it done the same day if the size allows. For custom work there is one sketch and one round of changes, because traditional designs lose their punch when they are argued over.",
		portfolio: [
			{
				slug: "matchbox-tiger",
				title: "Matchbox Tiger",
				description:
					"A tiger in the flat, startled style of an old matchbox label, framed and numbered.",
				styles: ["traditional", "colour"],
				placement: "Thigh",
				alt: "Bold traditional tattoo of a matchbox-label tiger in red, yellow and black on a medium-brown thigh",
			},
			{
				slug: "sunday-rooster",
				title: "Sunday Rooster",
				description:
					"Chest out, one foot up, tail feathers in three colours and a lot of black.",
				styles: ["traditional", "colour"],
				placement: "Calf",
				alt: "Bold traditional rooster tattoo with red, yellow and green tail feathers on a tan calf",
			},
			{
				slug: "lantern-in-a-gale",
				title: "Lantern in a Gale",
				description:
					"A storm lantern leaning hard to the left with the flame still upright.",
				styles: ["traditional"],
				placement: "Outer forearm",
				alt: "Traditional storm lantern tattoo with thick black outlines and a yellow flame on a deep brown forearm",
			},
			{
				slug: "two-of-hearts",
				title: "Two of Hearts",
				description:
					"A playing card with a bent corner. The second heart has been coloured in the wrong red.",
				styles: ["traditional", "colour"],
				placement: "Upper arm",
				alt: "Traditional tattoo of a creased two of hearts playing card in two different reds on a light-brown upper arm",
			},
		],
		flash: [
			{
				slug: "marigold-swallow",
				title: "Marigold Swallow",
				description:
					"A diving swallow that has stolen a marigold. Flip it to face its pair on the other side.",
				styles: ["traditional", "colour"],
				size: "10 cm wide",
				placement: "Chest or back of the hand",
				alt: "Traditional flash design of a dark blue swallow carrying an orange marigold in its beak",
			},
			{
				slug: "hot-temper",
				title: "Hot Temper",
				description:
					"One dagger, one chilli, no moral. The blade gives it a natural line for a forearm.",
				styles: ["traditional", "colour"],
				size: "14 cm tall",
				placement: "Forearm or shin",
				alt: "Traditional flash design of a red chilli wrapped in front of an upright dagger with a yellow guard",
			},
			{
				slug: "one-more-glass",
				title: "One More Glass",
				description:
					"Milk tea, steam and a banner that says what everybody says. The banner can carry another short word.",
				styles: ["traditional", "colour"],
				size: "11 cm tall",
				placement: "Calf or upper arm",
				alt: "Traditional flash design of a steaming glass of milk tea with a banner reading One More and small marigolds",
			},
		],
	},
	{
		slug: "meher-kapali",
		name: "Meher Kapali",
		studio: null,
		place: "Bhaktapur",
		styles: ["lettering", "blackwork"],
		tagline: "Words in Devanagari and Latin, drawn rather than typed.",
		bio: "Meher came to tattooing from sign painting and still thinks in brush strokes. Each word is drawn from scratch in Devanagari, Latin or both, with the headline stroke, the curves and the gaps tuned to the part of the body it sits on.\n\nMeher keeps a list of words that look good and mean little, and another of words that mean a lot and are hard to draw. The second list is the interesting one.",
		approach:
			"Spelling comes first. You write the word by hand, someone you trust reads it back, and only then does drawing start. Meher shows the lettering at real size on paper and asks you to live with it on a wall for a week.",
		portfolio: [
			{
				slug: "aama-in-one-stroke",
				title: "Aama, in One Stroke",
				description:
					"The word for mother in Devanagari, written without lifting the brush until the last vowel.",
				styles: ["lettering"],
				placement: "Inner forearm",
				alt: "The Devanagari word आमा in flowing black brush lettering on the inside of a light-brown forearm",
			},
			{
				slug: "north-south",
				title: "North / South",
				description:
					"Two words that share one long crossbar, readable from either side of the arm.",
				styles: ["lettering", "blackwork"],
				placement: "Both forearms",
				alt: "Heavy black block letters reading North and South across two tan forearms held side by side",
			},
			{
				slug: "shopfront-seven",
				title: "Shopfront Seven",
				description:
					"A hand-painted numeral ७ with a drop shadow cut from solid black.",
				styles: ["lettering", "blackwork"],
				placement: "Back of the calf",
				alt: "Large Devanagari numeral seven with a solid black drop shadow on the back of a deep brown calf",
			},
			{
				slug: "margin-note",
				title: "Margin Note",
				description:
					"Four small words in a plain hand, set along the edge of the foot like a pencilled reminder.",
				styles: ["lettering"],
				placement: "Side of the foot",
				alt: "One line of small handwritten black lettering along the outer edge of a medium-brown foot",
			},
		],
		flash: [
			{
				slug: "bistarai",
				title: "Bistarai",
				description:
					"बिस्तारै: slowly. A heavy headline stroke with a loose underline that is in no hurry.",
				styles: ["lettering", "blackwork"],
				size: "13 cm wide",
				placement: "Forearm or across the upper back",
				alt: "Lettering flash design of the Devanagari word बिस्तारै in heavy black strokes over a loose flourish",
			},
			{
				slug: "ghar",
				title: "Ghar",
				description:
					"घर: home. Block letters with a deep shadow, sheltered by the simplest possible roof.",
				styles: ["lettering", "blackwork"],
				size: "10 cm wide",
				placement: "Upper arm or calf",
				alt: "Lettering flash design of the Devanagari word घर in shaded block letters under a simple roof line",
			},
			{
				slug: "and-then",
				title: "And Then",
				description:
					"An ampersand slowly being taken over by a vine. For stories that aren't finished.",
				styles: ["lettering", "blackwork"],
				size: "9 cm tall",
				placement: "Ribs or outer arm",
				alt: "Flash design of a solid black ampersand with a leafy vine climbing over it",
			},
		],
	},
	{
		slug: "anvi-rajkarni",
		name: "Anvi Rajkarni",
		studio: "kalo-phool",
		place: "Kathmandu",
		styles: ["neo-traditional", "colour"],
		tagline: "Moths, beetles and hill flowers in plum and teal.",
		bio: "Anvi keeps a drawer of pressed leaves and dead beetles, all found, none collected on purpose. The tattoos treat small creatures like portraits of important people: centred, well lit and slightly overdressed.\n\nThe palette rarely moves from plum, rose, teal and old gold, which is how pieces made years apart end up looking like one set.",
		approach:
			"Anvi starts with colour. You will be shown swatches against your own skin in daylight before any drawing, since the same teal reads differently on every arm. Bigger pieces are split into an outline session and a colour session.",
		portfolio: [
			{
				slug: "atlas-at-rest",
				title: "Atlas at Rest",
				description:
					"A broad moth settled across the sternum, wing tips following the collarbones.",
				styles: ["neo-traditional", "colour"],
				placement: "Sternum",
				alt: "Neo-traditional moth tattoo in plum, teal and gold spread across the upper chest on light-brown skin",
			},
			{
				slug: "magpie-with-a-key",
				title: "Magpie with a Key",
				description:
					"A blue magpie holding a small brass key. Nobody has said what it opens.",
				styles: ["neo-traditional", "colour"],
				placement: "Upper arm",
				alt: "Neo-traditional blue magpie holding a brass key in its beak, on a deep brown upper arm",
			},
			{
				slug: "orchid-after-rain",
				title: "Orchid after Rain",
				description:
					"A wild orchid with heavy drops along the lower petals, stem wrapping to the back of the knee.",
				styles: ["neo-traditional", "colour"],
				placement: "Side of the thigh",
				alt: "Neo-traditional rose and plum orchid with water drops on the side of a tan thigh",
			},
			{
				slug: "snail-parade",
				title: "Snail Parade",
				description:
					"Three snails, three shells, one direction. The smallest is winning.",
				styles: ["neo-traditional"],
				placement: "Outer forearm",
				alt: "Three neo-traditional snails with ornate coloured shells in a row along a medium-brown forearm",
			},
		],
		flash: [
			{
				slug: "night-moth",
				title: "Night Moth",
				description:
					"Eyespots, feathered antennae and a thin gold moon. Symmetrical, so it wants a centred spot.",
				styles: ["neo-traditional", "colour"],
				size: "13 cm wide",
				placement: "Sternum or between the shoulder blades",
				alt: "Neo-traditional flash design of a plum and teal moth with gold eyespots under a crescent moon",
			},
			{
				slug: "hill-rhododendron",
				title: "Hill Rhododendron",
				description:
					"A full head of rhododendron on a short stem, with leaves that can be extended to fill a longer space.",
				styles: ["neo-traditional", "colour"],
				size: "12 cm tall",
				placement: "Shoulder or thigh",
				alt: "Neo-traditional flash design of a cluster of rose-pink rhododendron flowers with dark teal leaves",
			},
			{
				slug: "fern-beetle",
				title: "Fern Beetle",
				description:
					"A jewel beetle climbing out of ferns. The wing cases have a highlight that needs untouched skin.",
				styles: ["neo-traditional", "colour"],
				size: "11 cm tall",
				placement: "Forearm or calf",
				alt: "Neo-traditional flash design of a plum and gold beetle above a fan of teal fern leaves",
			},
		],
	},
	{
		slug: "dorjen-moktan",
		name: "Dorjen Moktan",
		studio: "kalo-phool",
		place: "Kathmandu",
		styles: ["blackwork", "dotwork", "cover-up"],
		tagline: "Heavy black with the edges left breathing.",
		bio: "Dorjen uses one bottle of ink. The work is large, dark and slow, with solid shapes that dissolve into stipple at the edges so nothing ends in a hard stop.\n\nStones, feathers and seed heads come up again and again. Dorjen says they are easy to draw badly and hard to draw simply.",
		approach:
			"Sessions are long and mostly silent, with a break every hour. Dorjen will tell you plainly if a black area is too big for one sitting. For cover-ups, bring clear daylight photos of the old tattoo; some can be reworked, and some are better lightened first.",
		portfolio: [
			{
				slug: "burnt-field",
				title: "Burnt Field",
				description:
					"Grass stems left as bare skin inside a solid black panel.",
				styles: ["blackwork"],
				placement: "Outer calf",
				alt: "Solid black panel with grass stems left as bare skin on a light-brown outer calf",
			},
			{
				slug: "river-at-night",
				title: "River at Night",
				description:
					"A wide black curve from shoulder to elbow, its banks shaded in thousands of dots.",
				styles: ["blackwork", "dotwork"],
				placement: "Upper arm",
				alt: "Wide curving black river shape with dot-shaded edges running down a tan upper arm",
			},
			{
				slug: "seed-head",
				title: "Seed Head",
				description:
					"A dry poppy head at three times life size, with the shadow side in dense stipple.",
				styles: ["dotwork"],
				placement: "Shoulder blade",
				alt: "Dotwork poppy seed head with dense stippled shadow on a deep brown shoulder blade",
			},
			{
				slug: "over-the-old-name",
				title: "Over the Old Name",
				description:
					"A cover-up built from overlapping black leaves, with the lightest gaps placed where the old lines weren't.",
				styles: ["cover-up", "blackwork"],
				placement: "Inner forearm",
				alt: "Cover-up tattoo of overlapping solid black leaves with narrow skin gaps on a medium-brown inner forearm",
			},
		],
		flash: [
			{
				slug: "black-dahlia",
				title: "Black Dahlia",
				description:
					"Alternating solid and open petals inside a loose ring of dots. The studio's name, more or less.",
				styles: ["blackwork", "dotwork"],
				size: "14 cm across",
				placement: "Shoulder, knee or elbow",
				alt: "Blackwork flash design of a dahlia with alternating black and open petals in a ring of dots",
			},
			{
				slug: "six-stones",
				title: "Six Stones",
				description:
					"A balanced stack with one leaf on top. Add or remove a stone to fit the space.",
				styles: ["blackwork", "dotwork"],
				size: "12 cm tall",
				placement: "Forearm or shin",
				alt: "Dotwork flash design of six stacked river stones, two of them solid black, with a small leaf on top",
			},
			{
				slug: "crow-feather",
				title: "Crow Feather",
				description:
					"One feather with a few honest gaps, breaking into dots at the quill.",
				styles: ["blackwork", "dotwork"],
				size: "15 cm long",
				placement: "Outer forearm or ribs",
				alt: "Blackwork flash design of a single crow feather with splits in the vane and dots around the quill",
			},
		],
	},
	{
		slug: "yeshi-thakuri",
		name: "Yeshi Thakuri",
		studio: "lamo-din",
		place: "Bharatpur, Chitwan",
		styles: ["japanese", "colour"],
		tagline: "Water, wind and one strong direction of movement.",
		bio: "Yeshi works in the Japanese tradition with subjects kept to nature: koi, waves, maple, wind. No masks and no deities; those carry meanings Yeshi doesn't feel entitled to hand out.\n\nEverything is planned around flow. A half sleeve is drawn as one current, and the fish goes where the water would push it.",
		approach:
			"Large work begins with a tracing of your arm, leg or back, drawn on directly in marker so you can watch it move in a mirror. Yeshi maps every session in advance and will suggest starting small if you haven't sat for a long one before.",
		portfolio: [
			{
				slug: "upstream",
				title: "Upstream",
				description:
					"A half sleeve with a single koi against the current and three bands of grey water.",
				styles: ["japanese", "colour"],
				placement: "Half sleeve",
				alt: "Japanese half sleeve tattoo of an orange and white koi swimming up through grey water bands on a tan arm",
			},
			{
				slug: "first-frost",
				title: "First Frost",
				description:
					"Chrysanthemums with their outer petals starting to curl, set on plain dark wind bars.",
				styles: ["japanese"],
				placement: "Shoulder to chest",
				alt: "Japanese chrysanthemums on dark wind bars from shoulder to upper chest on light-brown skin",
			},
			{
				slug: "crane-over-reeds",
				title: "Crane over Reeds",
				description:
					"A crane banking low, wing feathers fanned to follow the shoulder blade.",
				styles: ["japanese", "colour"],
				placement: "Upper back",
				alt: "Japanese crane with fanned wings above reeds across a medium-brown upper back",
			},
			{
				slug: "storm-break",
				title: "Storm Break",
				description:
					"Finger waves climbing from the ankle, thinning to spray below the knee.",
				styles: ["japanese", "colour"],
				placement: "Lower leg",
				alt: "Japanese finger waves in deep blue rising from the ankle to below the knee on a deep brown leg",
			},
		],
		flash: [
			{
				slug: "folding-wave",
				title: "Folding Wave",
				description:
					"A wave curling over a red sun. Drawn as a stand-alone piece that can later grow into a sleeve.",
				styles: ["japanese", "colour"],
				size: "13 cm wide",
				placement: "Upper arm or calf",
				alt: "Japanese-style flash design of a deep blue wave with curling foam in front of a red sun",
			},
			{
				slug: "turning-koi",
				title: "Turning Koi",
				description:
					"A koi bent into a near circle, so it sits well on round parts of the body.",
				styles: ["japanese", "colour"],
				size: "14 cm tall",
				placement: "Shoulder or knee",
				alt: "Japanese-style flash design of a white koi with orange patches and fins turning through water",
			},
			{
				slug: "maple-wind",
				title: "Maple Wind",
				description:
					"Six leaves across three wind bars. Good filler between larger pieces, or a band on its own.",
				styles: ["japanese", "colour"],
				size: "15 cm wide",
				placement: "Forearm or thigh",
				alt: "Japanese-style flash design of red and orange maple leaves over three grey wind bars",
			},
		],
	},
	{
		slug: "bimarsh-pun",
		name: "Bimarsh Pun",
		studio: "lamo-din",
		place: "Bharatpur, Chitwan",
		styles: ["realism", "black-and-grey", "portrait"],
		tagline: "Soft greys, one light source, no outlines.",
		bio: "Bimarsh works from photographs and treats light as the subject. Everything is built in thin layers of grey, from pebbles and animal fur to faces, and there is rarely an outline to be found.\n\nBimarsh takes most of the reference photos on slow mornings by the river, when the sun is low enough to give stones a proper shadow.",
		approach:
			"The reference decides the result. Bimarsh asks for one sharp photo with light from a single side and turns down blurry ones kindly. You approve a grey-tone study first. Portraits need room: about a palm and a half at the smallest.",
		portfolio: [
			{
				slug: "old-dog-listening",
				title: "Old Dog, Listening",
				description:
					"A grey-muzzled dog with one ear up. The whiskers are bare skin.",
				styles: ["realism", "black-and-grey", "portrait"],
				placement: "Outer thigh",
				alt: "Black and grey realistic portrait of an old dog with one raised ear on a light-brown thigh",
			},
			{
				slug: "hands-at-work",
				title: "Hands at Work",
				description:
					"Two hands threading a needle, cropped tight at the wrists.",
				styles: ["realism", "black-and-grey"],
				placement: "Upper arm",
				alt: "Black and grey realistic tattoo of two hands threading a needle on a deep brown upper arm",
			},
			{
				slug: "someone-imagined",
				title: "Someone Imagined",
				description:
					"A portrait study of a face that belongs to nobody, half lost in shadow.",
				styles: ["portrait", "black-and-grey", "realism"],
				placement: "Outer calf",
				alt: "Black and grey portrait of an imagined older face lit from one side on a tan calf",
			},
			{
				slug: "rhino-in-mist",
				title: "Rhino in Mist",
				description:
					"A one-horned rhino from the shoulder up, dissolving into bare skin where the mist begins.",
				styles: ["realism", "black-and-grey"],
				placement: "Shoulder blade",
				alt: "Black and grey realistic one-horned rhino fading into bare skin on a medium-brown shoulder blade",
			},
		],
		flash: [
			{
				slug: "quiet-moon",
				title: "Quiet Moon",
				description:
					"A lit moon turning into shadow, with craters soft enough to age well.",
				styles: ["realism", "black-and-grey"],
				size: "9 cm across",
				placement: "Upper arm or shoulder blade",
				alt: "Black and grey flash design of a cratered moon lit from the upper left",
			},
			{
				slug: "river-stones",
				title: "River Stones",
				description:
					"Eight wet pebbles, three with a pale vein. Can be rearranged to follow a bone.",
				styles: ["realism", "black-and-grey"],
				size: "10 cm across",
				placement: "Outer ankle or forearm",
				alt: "Black and grey realistic flash design of eight smooth river pebbles, some with pale veins",
			},
			{
				slug: "open-eye",
				title: "Open Eye",
				description:
					"A study in one iris. It is drawn from imagination, and would be redrawn from your own reference.",
				styles: ["realism", "black-and-grey"],
				size: "10 cm wide",
				placement: "Inner forearm or upper arm",
				alt: "Black and grey realistic flash design of an open eye with a detailed iris, lashes and eyebrow",
			},
		],
	},
	{
		slug: "nilima-chaudhari",
		name: "Nilima Chaudhari",
		studio: "purano-pul",
		place: "Butwal",
		styles: ["watercolour", "colour"],
		tagline: "Loose colour held together by a thin black line.",
		bio: "Nilima paints on paper every morning and tattoos what survives the afternoon. The colour runs past the drawing on purpose, in washes, blooms and the odd splash that was an accident the first time.\n\nBirds, fields and flowering trees turn up most often, usually with a bit of sky that doesn't quite fit.",
		approach:
			"Nilima paints your idea twice, once tidy and once not, and most people choose the untidy one. Expect a frank talk about how pale colours heal on your skin tone and why a little black underneath helps the piece last.",
		portfolio: [
			{
				slug: "sunbird-blur",
				title: "Sunbird Blur",
				description:
					"A hovering sunbird whose wings are only colour, with no line at all.",
				styles: ["watercolour", "colour"],
				placement: "Shoulder",
				alt: "Watercolour sunbird tattoo with blurred green and crimson wings on a tan shoulder",
			},
			{
				slug: "field-after-harvest",
				title: "Field after Harvest",
				description:
					"Ochre and grey washes with five thin stalks still standing.",
				styles: ["watercolour"],
				placement: "Outer forearm",
				alt: "Watercolour field in ochre and grey washes with five thin black stalks on a light-brown forearm",
			},
			{
				slug: "papaya-half",
				title: "Papaya, Half",
				description:
					"A cut papaya, seeds in solid black and the flesh allowed to run.",
				styles: ["watercolour", "colour"],
				placement: "Upper arm",
				alt: "Watercolour halved papaya tattoo in orange and pink with black seeds on a deep brown upper arm",
			},
			{
				slug: "kite-weather",
				title: "Kite Weather",
				description:
					"One red kite in a big loose patch of blue, its string ending at the wrist.",
				styles: ["watercolour", "colour"],
				placement: "Inner forearm",
				alt: "Watercolour patch of blue sky with a small red kite and a long string on a medium-brown inner forearm",
			},
		],
		flash: [
			{
				slug: "kingfisher",
				title: "Kingfisher",
				description:
					"All beak and attitude. The orange can be moved or left out without hurting the drawing.",
				styles: ["watercolour", "colour"],
				size: "11 cm tall",
				placement: "Shoulder or outer calf",
				alt: "Watercolour flash design of a kingfisher on a branch in loose blue and orange washes",
			},
			{
				slug: "jacaranda-rain",
				title: "Jacaranda Rain",
				description:
					"A falling branch of jacaranda bells. Hangs naturally from a shoulder or hip.",
				styles: ["watercolour", "colour"],
				size: "16 cm long",
				placement: "Shoulder to upper arm, or hip",
				alt: "Watercolour flash design of a hanging jacaranda branch with violet and blue washes behind line-drawn bells",
			},
			{
				slug: "mustard-morning",
				title: "Mustard Morning",
				description:
					"A mustard field under a loose strip of sky, with a red patch where the sun is thinking about it.",
				styles: ["watercolour", "colour"],
				size: "10 cm wide",
				placement: "Forearm or thigh",
				alt: "Watercolour flash design of a yellow mustard field, a line of hills and a blue sky with a red patch",
			},
		],
	},
	{
		slug: "ojas-adhikary",
		name: "Ojas Adhikary",
		studio: "purano-pul",
		place: "Butwal",
		styles: ["geometric", "minimal", "cover-up"],
		tagline: "Folds, facets and straight lines on a body that has none.",
		bio: "Ojas studied technical drawing and never quite recovered. The work is made of flat facets and hatching at fixed angles, as if everything had been folded out of a single sheet of paper.\n\nThe hard part is that bodies are round, so each design is bent slightly out of true until it looks straight.",
		approach:
			"Ojas brings a printed stencil in three sizes and lets you wear each one for ten minutes. Changes are easy at that stage and impossible later. Old, light tattoos can often be folded into a new pattern, so mention them early.",
		portfolio: [
			{
				slug: "plan-of-a-leaf",
				title: "Plan of a Leaf",
				description:
					"A leaf drawn like an engineering sheet, with centre lines and no dimensions.",
				styles: ["geometric", "minimal"],
				placement: "Inner forearm",
				alt: "Minimal technical-drawing style leaf with thin construction lines on a deep brown inner forearm",
			},
			{
				slug: "stairwell",
				title: "Stairwell",
				description:
					"A square spiral of steps going down, or up if you turn your arm over.",
				styles: ["geometric"],
				placement: "Elbow",
				alt: "Geometric square spiral staircase in black line around the elbow of a light-brown arm",
			},
			{
				slug: "folded-fox",
				title: "Folded Fox",
				description:
					"Eleven facets, two of them solid. The tail is a single triangle.",
				styles: ["geometric", "minimal"],
				placement: "Outer calf",
				alt: "Geometric paper-fold fox made of hatched and solid facets on a tan outer calf",
			},
			{
				slug: "star-into-map",
				title: "Star into Map",
				description:
					"A cover-up where a faded star became the centre of a much larger grid.",
				styles: ["cover-up", "geometric"],
				placement: "Shoulder",
				alt: "Geometric cover-up tattoo of a star at the centre of a wide map-like grid on a medium-brown shoulder",
			},
		],
		flash: [
			{
				slug: "paper-crane",
				title: "Paper Crane",
				description:
					"Seven facets, each hatched at its own angle. Stays clear down to about the size of a matchbox.",
				styles: ["geometric", "minimal"],
				size: "7 cm wide",
				placement: "Wrist, ankle or behind the shoulder",
				alt: "Geometric flash design of a folded paper crane with hatched facets",
			},
			{
				slug: "folded-peak",
				title: "Folded Peak",
				description:
					"A paper mountain and its water line inside a circle. The black summit anchors the rest.",
				styles: ["geometric", "minimal"],
				size: "8 cm across",
				placement: "Forearm or upper back",
				alt: "Geometric flash design of a faceted mountain with a black summit above water lines in a circle",
			},
			{
				slug: "wayfinder",
				title: "Wayfinder",
				description:
					"An eight-point compass with no letters on it. You decide which way is north.",
				styles: ["geometric"],
				size: "11 cm across",
				placement: "Shoulder or outer arm",
				alt: "Geometric flash design of an eight-point compass rose with black and open points and tick marks",
			},
		],
	},
];

/** Example words, not a studio's rules: each studio's own, so no two read alike. */
export const SAMPLE_STUDIOS: readonly SampleStudio[] = [
	{
		slug: "kalo-phool",
		name: "Kalo Phool Tattoo",
		place: "Kathmandu",
		tagline: "Two chairs, black walls, a lot of plants.",
		intro:
			"Kalo Phool means black flower, and the two artists here disagree about which word matters more. Anvi Rajkarni works in plum, teal and gold. Dorjen Moktan has one bottle of ink and no plans to buy another.\n\nThey share a room, a taste for anything that grows, and a rule that drawings go up on the wall for a week before anyone tattoos them.",
		atmosphere:
			"A third-floor room with dark walls, low lamps over each chair and ferns in the only window. It is quiet enough to hear the machines. Friends are welcome, two at a time.",
		coverAlt:
			"Dark-walled tattoo studio with two black chairs, warm low lamps and a window full of ferns",
		hours: [
			{ days: "Sun – Fri", hours: "11 am – 7 pm" },
			{ days: "Sat", hours: "Closed" },
		],
		goodToKnow: [
			{
				label: "Walk-ins",
				text: "Small flash only, on afternoons when a chair is free. Colour work is always planned ahead.",
			},
			{
				label: "Age",
				text: "18 and over, with photo ID.",
			},
			{
				label: "Before your session",
				text: "Eat properly, and wear something dark: black ink gets everywhere.",
			},
			{
				label: "Getting in",
				text: "Three flights of stairs and no lift.",
			},
		],
	},
	{
		slug: "lamo-din",
		name: "Lamo Din Studio",
		place: "Bharatpur, Chitwan",
		tagline: "Big pieces, long days, good daylight.",
		intro:
			"Lamo Din means long day. The studio was set up for work that takes several sittings: Yeshi Thakuri's Japanese sleeves and Bimarsh Pun's black and grey realism.\n\nThere is only one client per artist per day, so nobody is watching the clock. Lunch is part of the plan.",
		atmosphere:
			"A wide ground-floor room with tall windows on the river side, pale wood floors and a long table for drawing. Mornings are bright and calm. Afternoons usually involve a radio.",
		coverAlt:
			"Bright tattoo studio with tall windows, pale wood floor, two padded benches and a long drawing table",
		hours: [
			{ days: "Mon – Thu", hours: "9 am – 6 pm" },
			{ days: "Fri", hours: "9 am – 2 pm" },
			{ days: "Sat – Sun", hours: "Closed" },
		],
		goodToKnow: [
			{
				label: "Walk-ins",
				text: "Not for tattoos. Drop in to look at drawings or talk through a large piece.",
			},
			{
				label: "Age",
				text: "18 and over. Bring ID to the first visit.",
			},
			{
				label: "Before your session",
				text: "Sleep well, drink water and bring a pillow you like. Sessions can run five hours with breaks.",
			},
			{
				label: "Aftercare",
				text: "Sleeves and back pieces heal in stages. Leave at least three weeks between sittings on the same area.",
			},
		],
	},
	{
		slug: "purano-pul",
		name: "Purano Pul Tattoo House",
		place: "Butwal",
		tagline: "A paint-splashed room next to a very tidy one.",
		intro:
			"Purano Pul means old bridge. Nilima Chaudhari paints loose watercolour on one side of the house; Ojas Adhikary draws straight lines on the other. The hallway between them is where most ideas get argued into shape.\n\nPieces that need both of them, colour behind geometry, are the ones they like best.",
		atmosphere:
			"A two-room house with a tiled courtyard, open doors and paintings drying on a line. Nilima's side is cheerful chaos. Ojas labels the shelves.",
		coverAlt:
			"Tiled courtyard of a small tattoo house with watercolour paintings drying on a line and two open doors",
		hours: [
			{ days: "Sun – Thu", hours: "10 am – 6 pm" },
			{ days: "Fri", hours: "By arrangement" },
			{ days: "Sat", hours: "Closed" },
		],
		goodToKnow: [
			{
				label: "Walk-ins",
				text: "Welcome before noon for anything smaller than a playing card.",
			},
			{
				label: "Age",
				text: "18 and over for everyone, including small and hidden pieces.",
			},
			{
				label: "Before your session",
				text: "Skip sun cream and lotion on the day, so the stencil sticks and colours can be matched to your skin.",
			},
			{
				label: "Aftercare",
				text: "Keep watercolour pieces out of strong sun for a month. Pale washes fade first.",
			},
		],
	},
];
