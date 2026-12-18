import { test } from "@japa/runner";
import { DateTime } from "luxon";
import {
	confirmedSession,
	inquiryStatusState,
} from "#modules/inquiries/inquiry_status";
import type { SessionKind } from "#modules/scheduling/models/project_session";

const NOW = DateTime.fromISO("2026-12-18T06:00:00Z");
const session = (
	kind: SessionKind,
	hours: number,
	status: "scheduled" | "completed" | "cancelled" | "no_show" = "scheduled",
) => ({
	kind,
	status,
	startsAt: NOW.plus({ hours }),
	endsAt: NOW.plus({ hours: hours + 2 }),
});

test.group("inquiryStatusState", () => {
	test("says where the request stands, and only 'closed' however it was closed", ({
		assert,
	}) => {
		assert.equal(inquiryStatusState("new", null), "received");
		assert.equal(inquiryStatusState("declined", null), "closed");
		for (const [status, state] of [
			["reviewing", "reviewing"],
			["quoted", "quoted"],
			["on_hold", "on_hold"],
			["deposit_pending", "deposit_pending"],
			["booked", "booked"],
			["in_progress", "in_progress"],
			["healing_check", "healing"],
			["completed", "completed"],
			["declined", "closed"],
			["cancelled", "closed"],
		] as const) {
			assert.equal(inquiryStatusState("accepted", status), state, status);
		}
		assert.equal(inquiryStatusState("accepted", null), "closed");
	});
});

test.group("confirmedSession", () => {
	test("a tattoo or touch-up time shows only once the request is booked", ({
		assert,
	}) => {
		for (const kind of ["tattoo", "touch_up"] as const) {
			const sessions = [session(kind, 24)];
			for (const state of [
				"received",
				"reviewing",
				"quoted",
				"on_hold",
				"deposit_pending",
				"closed",
			] as const) {
				assert.isNull(confirmedSession(state, sessions, NOW), state);
			}
			for (const state of [
				"booked",
				"in_progress",
				"healing",
				"completed",
			] as const) {
				assert.equal(
					confirmedSession(state, sessions, NOW),
					sessions[0],
					state,
				);
			}
		}
	});

	test("a consultation shows before booking too, even behind a tentative tattoo time, but never once closed", ({
		assert,
	}) => {
		const tattoo = session("tattoo", 24);
		const consultation = session("consultation", 48);

		assert.equal(
			confirmedSession("reviewing", [tattoo, consultation], NOW),
			consultation,
		);
		assert.equal(
			confirmedSession("booked", [tattoo, consultation], NOW),
			tattoo,
		);
		assert.isNull(confirmedSession("closed", [consultation], NOW));
	});

	test("it is the next one: past, done and cancelled sessions never show, one under way does", ({
		assert,
	}) => {
		const underWay = session("tattoo", -1);
		const next = session("tattoo", 72);

		assert.equal(
			confirmedSession(
				"in_progress",
				[
					session("tattoo", -48),
					session("tattoo", 1, "completed"),
					session("tattoo", 2, "cancelled"),
					session("tattoo", 3, "no_show"),
					next,
				],
				NOW,
			),
			next,
		);
		assert.equal(
			confirmedSession("in_progress", [underWay, next], NOW),
			underWay,
		);
	});
});
