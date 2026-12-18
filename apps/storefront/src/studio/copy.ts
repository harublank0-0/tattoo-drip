/*
 * The words of the studio page's first screen, contact groups and "How
 * booking works" (TAT-105), in English. Templates hold {studio}, which
 * components put in <bdi> through <Fill> (names may be Nepali or
 * right-to-left); a Nepali version would be a second object of the same shape.
 * Short, kind, and nothing that needs an idiom to translate. The intake form's
 * words are in src/intake/copy.ts.
 */

export interface Step {
	/** The strip's whole line, and the panel's heading for the step. */
	readonly title: string;
	/** The panel's extra line. */
	readonly detail: string;
}

export const studioCopy = {
	/** A theme preview from Page look (theme/preview.ts): the notice at the foot of the screen. */
	preview: {
		label: "Theme preview",
		showing: "Previewing",
		notSaved: "Not saved: visitors still see your saved theme.",
		exit: "Exit preview",
	},
	/** The hero's primary action: it jumps to the form. */
	sendIdea: "Send your idea",
	/** The hero's secondary action: a WhatsApp chat with the studio. */
	whatsapp: "WhatsApp",
	notTaking: "Not taking new inquiries right now",
	/** The artists directory with no visible artist. */
	artistsEmpty: "No artists to show here yet.",
	/** The way back from a page that has nothing: not found, or no flash yet. */
	goToStudio: "Go to the studio page",
	contact: {
		chat: "Chat",
		follow: "Follow",
		visit: "Visit",
		map: "Open in Google Maps",
	},
	/**
	 * The artists' work photos (TAT-116) and the gallery of them (TAT-126).
	 * Templates hold {name}, {n} and {count}.
	 */
	work: {
		title: "Work",
		seeWork: "See work by {name}",
		fallbackAlt: "Tattoo by {name}, photo {n} of {count}",
		photoOf: "Photo {n} of {count}",
		close: "Close",
		/** A tattoo page's photo button (Prompt 5): it opens the viewer. */
		enlarge: "View full screen",
		/** The home page's section of the newest photos. */
		recentTitle: "Recent work",
		/** The link to the All work page (the home page's Recent work). */
		allWork: "All work",
		/** The All work page's heading. */
		pageTitle: "All work",
		showMore: "Show more",
		loadingMore: "Loading…",
		moreFailed: "Couldn't load more photos. Try again.",
		/** From a later page back to the first. */
		newest: "Back to the newest",
		empty: "No photos yet.",
		noMatch: "No photos match these filters.",
		showAll: "Show all work",
		noHealed: "No healed photos yet.",
		/** The mark in the viewer, and the artist page's second filter. */
		healed: "Healed",
		/** The artist page's All / Healed links, named for screen readers. */
		filterNav: "Which photos",
		all: "All",
		/** A gallery photo's alt when the studio wrote none; the second has no usable artist. */
		galleryAlt: "Tattoo by {name}, photo {n}",
		galleryAltNoName: "Tattoo, photo {n}",
		/** The gallery viewer's label (no total: more may be on the way). */
		photoN: "Photo {n}",
		/**
		 * Angles: a tattoo shown with several photos. The mark on its tile
		 * ("3 photos"), an angle's alt when the studio wrote none (its place in
		 * the whole tattoo, the main photo being 1), the row of photos on its
		 * page and the viewer's steps.
		 */
		photosCount: "{count} photos",
		/** Video angles: a tattoo that has videos says so on its tile, honestly. */
		photosVideosCount: "{count} photos and videos",
		/** A video's name ("Video, 0:42"): its thumbnail's button and, without a description, the video itself. */
		videoLabel: "Video, {duration}",
		angleAlt: "Tattoo by {name}, photo {n} of {count}",
		angleAltNoName: "Tattoo, photo {n} of {count}",
		tattooPhotos: "Photos of this tattoo",
		previous: "Previous photo",
		next: "Next photo",
		/**
		 * Video angles: the viewer's place when a video is shown, the steps of a
		 * tattoo that has a video (naming what comes next, or plain at the
		 * ends), and the line under a video on its page, where "View full
		 * screen" stands for a photo, so nothing moves.
		 */
		videoOf: "Video {n} of {count}",
		previousOf: "Previous: {kind}",
		nextOf: "Next: {kind}",
		previousPlain: "Previous",
		nextPlain: "Next",
		kindPhoto: "photo",
		kindVideo: "video",
		videoNoSound: "Video, no sound",
		/** The All work page's form. */
		filters: {
			label: "Filter the photos",
			artist: "Artist",
			anyArtist: "All artists",
			style: "Style",
			anyStyle: "All styles",
			healedOnly: "Healed only",
			apply: "Show photos",
		},
	},
	/**
	 * One tattoo's page (`/gallery/$photo`, Prompt 5): its title when the
	 * studio wrote no description (from the photo's styles and artist), and
	 * the idea a "Request a similar tattoo" form starts with.
	 */
	artwork: {
		styleBy: "{style} tattoo by {name}",
		by: "Tattoo by {name}",
		style: "{style} tattoo",
		untitled: "Tattoo",
		/** The request form's idea, started (editable): a link to the piece, never a claim it can be copied. */
		similarStart: "Inspired by this piece in your gallery: {url}",
		/** Stencil & Ink's page (Ink Noir has its own words). */
		artist: "Artist",
		styles: "Style",
		healed: "Photographed healed",
		inspired: "Inspired by this piece?",
		similar: "Request a similar tattoo",
		related: "More work",
		viewAll: "View all work",
		back: "Back to the gallery",
	},
	/**
	 * The request page, its buttons and the invitation to it (TAT-127).
	 * Templates hold {name}, {studio} and {who}.
	 */
	/**
	 * The site navigation of themes that have one (Ink Noir's header, menu and
	 * footer). Each label names a page that exists: Gallery is /gallery, Artists
	 * the studio page's roster.
	 */
	nav: {
		label: "Main",
		footerLabel: "Site",
		home: "Home",
		artists: "Artists",
		gallery: "Gallery",
		flash: "Flash",
		services: "Services",
		about: "About",
		faq: "FAQ",
		policies: "Policies",
		aftercare: "Aftercare",
		more: "Studio",
		menu: "Menu",
		skip: "Skip to content",
		/** The header's and footer's Request button, when it asks the studio (an artist's page names them: `request.barArtist`). */
		requestSession: "Request a session",
		explore: "Explore",
		contact: "Contact",
		visit: "Visit",
		hours: "Hours",
		follow: "Follow",
		credit: "Studio page by Tattoo Drip",
	},
	request: {
		/** The header's button, and on an artist's page the one that names them. */
		bar: "Request",
		barArtist: "Request {name}",
		artistButton: "Request a tattoo from {name}",
		inviteTitle: "Got an idea?",
		inviteLine:
			"Tell {studio} what you'd like and where it goes. Add photos if you have them.",
		/**
		 * The request page's title and description while it declines (the page
		 * says "Inquiries" and that nobody is taking new ones, so its tab, search
		 * snippet and share card must not invite). {who} is the artist's name when
		 * one is picked, else the studio's. The description is also the sentence
		 * the page itself says (the request page's closed section and the home
		 * page's closed invitation), so the two never drift apart.
		 */
		closedTitle: "Inquiries at {studio}",
		closedTitleArtist: "Inquiries for {name} at {studio}",
		closedDescription: "{who} isn't taking new inquiries right now.",
		/** Where the request form goes, while it loads and when it can't. */
		form: {
			loading: "Loading the request form…",
			slow: "Taking too long?",
			retry: "Try again",
			noScript:
				"The request form needs JavaScript. Send your request by message instead.",
			failed: "The request form didn't load.",
			failedHint:
				"Check your connection and try again, or send your request by message.",
			designKept: "The design you picked stays picked.",
		},
	},
	/**
	 * Flash designs (TAT-129): the home and artist sections, /flash, a
	 * design's page and the request page's summary. Templates hold {name},
	 * {artist} and {studio}.
	 */
	flash: {
		title: "Flash",
		allFlash: "All flash",
		allBy: "All flash by {name}",
		pageTitle: "Flash",
		by: "by {name}",
		request: "Request this design",
		requestTitle: "Ask for this design",
		closed: "Not taking flash requests right now",
		closedNamed: "{name} isn't taking flash requests right now.",
		alt: "{name}, a flash design by {artist}",
		altNoArtist: "{name}, a flash design",
		size: "Size",
		price: "Price",
		status: "Status",
		available: "Available",
		empty: "No flash designs yet.",
		noMatch: "No flash designs by this artist.",
		showAll: "Show all flash",
		filterNav: "Whose flash",
		all: "All",
		gone: "This flash design isn't on {studio}'s page any more. Tell them about your idea instead.",
		failed:
			"We couldn't load this flash design. You can still send your idea: name the design in it.",
		ideaStart: "The {name} flash",
		/** One-of-a-kind designs somebody has claimed (part 4b). */
		claimed: "Claimed",
		similar: "Ask for something similar",
		similarStart: "Something similar to the {name} flash",
		claimedNote: "Someone has claimed this design: it was one of a kind.",
		showMore: "Show more",
		newest: "Back to the newest",
	},
	/**
	 * Client reviews (Reviews and Fresh ink, slice 3): the home section and
	 * /reviews. Templates hold {average}, {count}, {n}, {name}, {artist} and
	 * {studio}. Never "best first" and never an average below 3 reviews.
	 */
	reviews: {
		title: "Reviews",
		pageTitle: "Reviews",
		/** The kicker over the page's title, in themes that have one. */
		pageLabel: "From clients",
		intro: "From clients who were tattooed here, newest first.",
		all: "All reviews",
		/** The average from 3 reviews (ruling 10). */
		summary: "{average} from {count} reviews",
		/** What a screen reader hears for the stars of a review. */
		stars: "{n} out of 5",
		/** The summary's second part, after the average (a screen reader hears " out of 5" between them). */
		summaryFrom: "from {count} reviews",
		/** Between the average and summaryFrom, for a screen reader only. */
		outOfFive: " out of 5",
		tattooBy: "Tattoo by {artist}",
		reply: "Reply from {studio}",
		/** The review's Fresh ink strip: what its button opens. */
		photos: "See {name}'s Fresh ink",
		/** The strip's name when the post holds more than one photo or video ("4 photos and videos"). */
		photosCount: "See {name}'s Fresh ink, {count}",
		/** On the strip's last thumbnail, when the post has more than three. */
		more: "+{count}",
		showMore: "Show more",
		newest: "Back to the newest",
		/** The list's name, for a screen reader. */
		list: "Reviews from clients",
	},
	/**
	 * Fresh ink (Reviews and Fresh ink, slice 3): healed tattoos clients posted
	 * and the studio approved, on the home page and /fresh-ink. Templates hold
	 * {name} (the client's shown name) and {artist}.
	 */
	freshInk: {
		title: "Fresh ink",
		pageTitle: "Fresh ink",
		pageLabel: "Healed and shared",
		intro: "Healed tattoos, shown by the clients who wear them.",
		all: "All Fresh ink",
		shownBy: "Shown by {name}",
		alt: "Fresh ink from {name}, tattoo by {artist}",
		altNoArtist: "Fresh ink from {name}",
		tattooBy: "Tattoo by {artist}",
		placement: "Placement",
		/** Over the client's review in a post's viewer. */
		review: "Review from {name}",
		/** Shows the whole review in the viewer. */
		readReview: "Read the review",
		showMore: "Show more",
		newest: "Back to the newest",
	},
	/** The studio's flag in words; a closed artist's own message comes first. */
	status: {
		open: "Taking new work",
		closed: "Not taking new work right now",
	},
	/** The chat button (TAT-127). The message holds {subject}. */
	chat: {
		toggle: "Chat",
		label: "Chat with {studio}",
		whatsapp: "WhatsApp",
		viber: "Viber",
		message: "Hi, I'm asking about {subject}",
		anyTattoo: "a tattoo",
		/** The subject on a flash design's page (TAT-129). */
		flash: "the {name} flash",
	},
	/** The artist page's two lists, named for screen readers (TAT-125). */
	artist: {
		styles: "Styles",
		links: "Links",
	},
	/**
	 * The Good to know section's labels (TAT-128). The time words ("Open
	 * now", "Sun – Fri", "Closed") are in hours.ts, which builds them.
	 */
	goodToKnow: {
		title: "Good to know",
		hours: "Hours",
		closedDays: "Closed days",
		walkIns: "Walk-ins",
		age: "Age",
		deposit: "Deposit",
		beforeSession: "Before your session",
		aftercare: "Aftercare",
	},
	booking: {
		title: "How booking works",
		steps: [
			{
				title: "Send your idea",
				detail:
					"Say what you'd like and where it goes. Add photos if you have them.",
			},
			{
				title: "Get a price on WhatsApp",
				detail:
					"{studio} replies there, or on Viber, with a price and some dates.",
			},
			{
				title: "A deposit holds your date",
				detail:
					"{studio} sends a link with the amount and how to pay. You pay them directly; Tattoo Drip never handles your money.",
			},
			{
				title: "Your session",
				detail: "Come to {studio} on the day you agreed.",
			},
		] as readonly Step[],
		chat: "Prefer to chat?",
		chatLinks: {
			whatsapp: "Message on WhatsApp",
			email: "Send an email",
			instagram: "Message on Instagram",
		},
	},
} as const;
