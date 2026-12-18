import type { InquiryStatus, InquiryStatusState } from "@tattoo-drip/sdk";
import { type LoadProblem, loadProblemOf } from "../review/problems.ts";
import { copy, type StateWords } from "./copy.ts";

/*
 * What the status page shows for the API's answer. Pure.
 */

/** How many of copy.milestones are behind the client in each state; null shows none. */
const DONE: Readonly<Record<InquiryStatusState, number | null>> = {
	received: 1,
	reviewing: 2,
	quoted: 2,
	on_hold: 2,
	deposit_pending: 3,
	booked: 4,
	in_progress: 4,
	healing: 5,
	completed: 5,
	closed: null,
};

/** The states whose dates are still only what the client asked for. */
const DATES_PENDING: ReadonlySet<InquiryStatusState> = new Set([
	"received",
	"reviewing",
	"quoted",
	"on_hold",
	"deposit_pending",
]);

export type StepState = "done" | "now" | "next";

export interface RequestStatusView {
	readonly words: StateWords;
	readonly milestones: readonly {
		readonly label: string;
		readonly step: StepState;
	}[];
	/** The client's preferred dates while they still wait for an answer, else null. */
	readonly preferredDates: string | null;
}

export function requestStatusView(
	status: Pick<InquiryStatus, "state" | "preferredDates" | "nextSession">,
): RequestStatusView {
	// A state a newer API added reads as received, which is true of them all.
	const state: InquiryStatusState = Object.hasOwn(DONE, status.state)
		? status.state
		: "received";
	const done = DONE[state];
	const session = status.nextSession?.kind;
	const sessionAhead = session === "tattoo" || session === "touch_up";
	return {
		words:
			state === "booked" && !sessionAhead
				? copy.bookedNoSession
				: copy.states[state],
		milestones:
			done === null
				? []
				: copy.milestones.map((label, index) => ({
						label,
						step: index < done ? "done" : index === done ? "now" : "next",
					})),
		preferredDates: DATES_PENDING.has(state)
			? status.preferredDates.trim() || null
			: null,
	};
}

/**
 * What stops the page from showing the status, or null. A 404 wins over a
 * status already shown (the link died meanwhile); any other failed refresh
 * keeps it. A first read paused for lack of a connection never fails, so it
 * would load for ever: it says to check the connection.
 */
export function problemOf(query: {
	readonly data: InquiryStatus | undefined;
	readonly error: unknown;
	readonly fetchStatus: "fetching" | "paused" | "idle";
}): LoadProblem | null {
	const problem = query.error ? loadProblemOf(query.error) : null;
	if (problem === "dead") return problem;
	if (query.data) return null;
	return problem ?? (query.fetchStatus === "paused" ? "failed" : null);
}
