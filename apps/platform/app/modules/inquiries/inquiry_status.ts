import type { DateTime } from "luxon";
import type { InquiryStatus } from "#modules/inquiries/models/inquiry";
import type { ProjectStatus } from "#modules/projects/models/tattoo_project";
import { BOOKED_STATUSES } from "#modules/projects/quotes";
import type ProjectSession from "#modules/scheduling/models/project_session";

/**
 * How far a request has got, in the client's terms (openapi.yaml,
 * InquiryStatusState). `closed` stands for a declined inquiry and a declined
 * or cancelled project alike: which of them it was is the studio's to say.
 */
export type InquiryStatusState =
	| "received"
	| "reviewing"
	| "quoted"
	| "on_hold"
	| "deposit_pending"
	| "booked"
	| "in_progress"
	| "healing"
	| "completed"
	| "closed";

const PROJECT_STATES: Record<ProjectStatus, InquiryStatusState> = {
	reviewing: "reviewing",
	quoted: "quoted",
	on_hold: "on_hold",
	deposit_pending: "deposit_pending",
	booked: "booked",
	in_progress: "in_progress",
	healing_check: "healing",
	completed: "completed",
	declined: "closed",
	cancelled: "closed",
};

/** From booked on, the session's time is settled (BOOKED_STATUSES, in the client's terms). */
const SETTLED: ReadonlySet<InquiryStatusState> = new Set(
	BOOKED_STATUSES.map((status) => PROJECT_STATES[status]),
);

/** The request's state: its inquiry's decision, then its live project's status (null: none). */
export function inquiryStatusState(
	inquiry: InquiryStatus,
	project: ProjectStatus | null,
): InquiryStatusState {
	if (inquiry === "new") return "received";
	if (inquiry === "declined" || project === null) return "closed";
	return PROJECT_STATES[project];
}

/**
 * The next session to tell the client about, of `sessions` (earliest first):
 * still scheduled, not ended at `now`, and confirmed. A tattoo or touch-up is
 * confirmed from booked on; before that staff may plan one, but it waits for
 * the client's yes or the deposit. A consultation needs neither. A closed
 * request has none.
 */
export function confirmedSession<
	S extends Pick<ProjectSession, "kind" | "status" | "endsAt">,
>(state: InquiryStatusState, sessions: readonly S[], now: DateTime): S | null {
	if (state === "closed") return null;
	return (
		sessions.find(
			({ kind, status, endsAt }) =>
				status === "scheduled" &&
				endsAt.toMillis() > now.toMillis() &&
				(kind === "consultation" || SETTLED.has(state)),
		) ?? null
	);
}
