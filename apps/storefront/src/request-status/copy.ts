import type {
	InquiryStatusSession,
	InquiryStatusState,
} from "@tattoo-drip/sdk";

/*
 * The status page's words, in English, as templates ({studio}). They say only
 * what the API says: nothing here promises a time, a price or a reason.
 */

/** What each state says, and what comes next. */
export interface StateWords {
	readonly title: string;
	readonly next: string;
}

const states: Readonly<Record<InquiryStatusState, StateWords>> = {
	received: {
		title: "{studio} has your request.",
		next: "They'll review it and reply on WhatsApp or Viber.",
	},
	reviewing: {
		title: "{studio} has taken on your request.",
		next: "They're working out the price and will send it to you.",
	},
	quoted: {
		title: "{studio} has worked out a price.",
		next: "They'll send it on WhatsApp or Viber. Tell them if you'd like to go ahead.",
	},
	on_hold: {
		title: "Your request is on hold.",
		next: "Message {studio} when you're ready to go ahead.",
	},
	deposit_pending: {
		title: "You've agreed on the price.",
		next: "{studio} will confirm your session time. If a deposit is still due, use the link they sent you.",
	},
	booked: {
		title: "Your session is booked.",
		next: "Message {studio} if you need to change it.",
	},
	in_progress: {
		title: "Your tattoo is under way.",
		next: "{studio} will arrange any further session with you.",
	},
	healing: {
		title: "Your tattoo is done and healing.",
		next: "Follow the aftercare advice from {studio}. They'll check how it heals.",
	},
	completed: {
		title: "Your tattoo is complete.",
		next: "Message {studio} if anything doesn't look right.",
	},
	closed: {
		title: "This request is closed.",
		next: "Message {studio} if you have a question or want to ask again.",
	},
};

const sessions: Readonly<Record<InquiryStatusSession["kind"], string>> = {
	consultation: "Your consultation",
	tattoo: "Your session",
	touch_up: "Your touch-up",
};

/**
 * Booked, with no tattoo session ahead: it was missed or cancelled, or it is
 * over and the studio hasn't recorded it yet. The API can't tell which.
 */
const bookedNoSession: StateWords = {
	title: "You're booked with {studio}.",
	next: "Message {studio} to check your session time.",
};

export const copy = {
	heading: "Your request to {studio}",
	headingDead: "This link doesn't work",
	headingLimited: "Too many tries",
	headingFailed: "We couldn't load your request",
	dead: "It may have expired, or part of it is missing. {studio} can tell you where your request stands.",
	failed: "Check your connection, then try again.",
	noScript: "Turn on JavaScript to see your request, or message {studio}.",
	states,
	bookedNoSession,
	sessions,
	/** The milestones, in order; how many are done is the state's (view.ts). */
	milestones: [
		"Request received",
		"Taken on by the studio",
		"Price agreed",
		"Session booked",
		"Tattoo done",
	],
	milestonesLabel: "Progress",
	step: { done: "Done", now: "Next", next: "To come" },
	details: "Your request",
	reference: "Reference",
	copyReference: "Copy reference",
	sent: "Sent",
	artist: "Artist",
	dates: "Preferred dates",
	datesPending: "Not confirmed: {studio} replies with a time.",
	copy: "Copy",
	keep: {
		title: "Keep this page",
		body: "Bookmark it or save the link to check again. Anyone with this link can see this page.",
		copyLink: "Copy link",
		/** The link is not on the page as text, but it is the page's address. */
		copyFailed: "Couldn't copy. Copy this page's address from your browser.",
	},
} as const;
