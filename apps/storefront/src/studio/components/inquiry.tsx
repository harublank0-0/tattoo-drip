import { SocialIcon } from "@tattoo-drip/react/social-icon";
import type { ReactNode } from "react";
import type { BookingContext } from "../../booking/booking.ts";
import type { ChallengeTheme } from "../../intake/challenge.ts";
import { Fill } from "../../intake/components/fill.tsx";
import { IntakeMount } from "../../intake/components/intake-mount.tsx";
import { studioCopy } from "../copy.ts";
import type { InquiryChannels, InquiryState } from "../inquiry.ts";
import { linkRel, requestHref } from "../links.ts";
import { BookingStrip } from "./steps.tsx";

type OpenInquiry = Extract<InquiryState, { kind: "open" }>;

/**
 * The request page's section (TAT-48, TAT-127): open, it holds the intake
 * form (TAT-57), which mounts in the browser after hydration; on the server
 * and until then, without JavaScript, and when the form can't load,
 * <InquiryFallback> shows: what is happening, and the chat links. Closed, it says so. The section keeps its id (`inquiry`) and label
 * (`inquiry-title`) in every state; its heading, the page's `h1`, says
 * "Inquiries" while closed, so it doesn't invite above a refusal.
 *
 * Open, the section is the compact "How booking works" strip (an `h2`) under
 * the heading, then the booking flow (Prompt 6), which lays out its own steps
 * and, from 60rem, its running summary beside them (the sticky "How booking
 * works" panel of TAT-105 gave way to it).
 *
 * `intro` (TAT-129) is what the request page shows right under the heading
 * and above the steps strip: the flash design asked for. Asking for a design
 * (`state.flashDesignId`) changes the heading to "Ask for this design".
 */
export function InquirySection({
	state,
	channels,
	challengeSiteKey = null,
	challengeTheme = "auto",
	intro = null,
	booking,
	headed = true,
}: {
	state: InquiryState;
	channels: InquiryChannels;
	/** The booking flow's context (Prompt 6): its artists, styles, calendar and piece. */
	booking: BookingContext;
	/**
	 * Whether the section brings its own h1 (`inquiry-title`), the steps strip
	 * and the "How booking works" panel; a theme with its own opening (Ink
	 * Noir's booking page, Prompt 6) gives the page's h1 that id and leaves
	 * them out: its flow has its own progress and summary.
	 */
	headed?: boolean;
	/** The public Turnstile site key (null: no bot check, development). */
	challengeSiteKey?: string | null;
	/** The Turnstile widget's colours: the theme's fixed scheme (challengeThemeFor), else the device's. */
	challengeTheme?: ChallengeTheme;
	intro?: ReactNode;
}) {
	return (
		<div className="section">
			<section id="inquiry" className="inquiry" aria-labelledby="inquiry-title">
				{/* An invitation only while the section offers one. */}
				{headed ? (
					<h1 id="inquiry-title" className="section-title">
						{state.kind === "open"
							? state.flashDesignId === undefined
								? studioCopy.sendIdea
								: studioCopy.flash.requestTitle
							: "Inquiries"}
					</h1>
				) : null}
				{intro}
				{headed && state.kind === "open" ? (
					<BookingStrip studioName={state.studioName} />
				) : null}
				{/* Open, the flow lays out its own column and summary (Prompt 6). */}
				<div className={state.kind === "open" ? "stack" : "stack measure"}>
					{state.kind === "open" ? (
						<IntakeMount
							state={state}
							channels={channels}
							challengeSiteKey={challengeSiteKey}
							challengeTheme={challengeTheme}
							booking={booking}
							loading={
								<InquiryFallback
									state={state}
									channels={channels}
									address={booking.address}
									status="loading"
								/>
							}
							failed={
								<InquiryFallback
									state={state}
									channels={channels}
									address={booking.address}
									status="failed"
								/>
							}
						/>
					) : null}
					{state.kind === "studio-closed" ? (
						<p>
							<Fill
								template={studioCopy.request.closedDescription}
								values={{ who: state.studioName }}
							/>
						</p>
					) : null}
					{state.kind === "artist-closed" ? (
						<>
							<p>
								<Fill
									template={studioCopy.request.closedDescription}
									values={{ who: state.artistName }}
								/>
							</p>
							{state.closedMessage ? (
								<p className="note user-text measure" dir="auto">
									{state.closedMessage}
								</p>
							) : null}
							{state.studioOpen ? (
								<a className="text-link" href={requestHref({})}>
									<span>
										Send <bdi>{state.studioName}</bdi> a general inquiry
									</span>
								</a>
							) : null}
						</>
					) : null}
				</div>
			</section>
		</div>
	);
}

/**
 * The home page's #inquiry section (TAT-127): the form lives on /request, so
 * this is an invitation with one button there. It keeps the id the hero's old
 * link and every `/#inquiry` shared before it point at, so those links still
 * land one tap from the form. Open, it invites; in any other state it says
 * the studio isn't taking inquiries and links nowhere, so it never invites
 * above a refusal.
 */
export function RequestInvite({ state }: { state: InquiryState }) {
	const open = state.kind === "open";
	return (
		<section
			id="inquiry"
			className="section request-invite"
			aria-labelledby="inquiry-title"
		>
			<h2 id="inquiry-title" className="section-title">
				{open ? studioCopy.request.inviteTitle : "Inquiries"}
			</h2>
			{open ? (
				<div className="stack">
					<p className="measure">
						<Fill
							template={studioCopy.request.inviteLine}
							values={{ studio: state.studioName }}
						/>
					</p>
					<div className="actions">
						<a className="action action-primary" href={requestHref({})}>
							{studioCopy.sendIdea}
						</a>
					</div>
				</div>
			) : (
				<p className="measure">
					<Fill
						template={studioCopy.request.closedDescription}
						values={{ who: state.studioName }}
					/>
				</p>
			)}
		</section>
	);
}

/**
 * The open section while there is no form: on the server, before hydration
 * and while the form's chunk loads (`loading`), and when it can't load
 * (`failed`). It says which, with a way to try again, and always offers the
 * inquiry by WhatsApp or email with a prefilled message, else by Instagram.
 * The intake form replaces it in the browser. Exported for the tests.
 */
export function InquiryFallback({
	state,
	channels,
	address,
	status,
}: {
	state: OpenInquiry;
	channels: InquiryChannels;
	/** The page's own address as it was asked for: where Try again leads. */
	address: string;
	status: "loading" | "failed";
}) {
	return (
		<>
			{status === "loading" ? (
				<FormLoading address={address} />
			) : (
				<FormFailed
					address={address}
					flash={state.flashDesignId !== undefined}
				/>
			)}
			<MessageInstead state={state} channels={channels} />
		</>
	);
}

/**
 * Try again: the page's own address (requestAddress), so the flash design, the
 * artist and the piece asked about stay picked, as a plain link, so it works
 * when no script does. It loads the page anew rather than the chunk alone: a
 * deploy may have renamed the chunk, and nothing was typed yet.
 */
function TryAgain({
	address,
	className,
}: {
	address: string;
	className: string;
}) {
	return (
		<a className={className} href={address}>
			{studioCopy.request.form.retry}
		</a>
	);
}

/**
 * The form is on its way. `intake-wait-slow` is revealed by the sheet after a
 * while, not by a script: the page's own script may be what never arrives.
 * Without JavaScript the form never comes, so the line gives way to that.
 */
function FormLoading({ address }: { address: string }) {
	const words = studioCopy.request.form;
	return (
		<>
			<div className="intake-wait">
				<output className="intake-wait-line">{words.loading}</output>
				<p className="intake-wait-slow">
					{words.slow} <TryAgain address={address} className="text-link" />
				</p>
			</div>
			<noscript>
				<style>{".intake-wait{display:none}"}</style>
				<p>{words.noScript}</p>
			</noscript>
		</>
	);
}

function FormFailed({ address, flash }: { address: string; flash: boolean }) {
	const words = studioCopy.request.form;
	return (
		<div className="intake-alert" role="alert">
			<p className="intake-alert-title">{words.failed}</p>
			<p>
				{words.failedHint}
				{flash ? ` ${words.designKept}` : null}
			</p>
			<TryAgain address={address} className="action action-primary" />
		</div>
	);
}

/** The inquiry by message: what to say, and the studio's chat links. */
function MessageInstead({
	state,
	channels,
}: {
	state: OpenInquiry;
	channels: InquiryChannels;
}) {
	const { whatsapp, email, instagram } = channels;
	if (!whatsapp && !email && !instagram) {
		return (
			<p>
				<bdi>{state.studioName}</bdi> hasn't added contact details yet.
			</p>
		);
	}
	return (
		<>
			<p>
				{state.start ? (
					<>
						Ask <bdi>{state.studioName}</bdi> for <bdi>{state.start.idea}</bdi>:
						say where it goes and the dates that suit you.
					</>
				) : state.preferredArtist ? (
					<>
						Send <bdi>{state.studioName}</bdi> your idea for{" "}
						<bdi>{state.preferredArtist.name}</bdi>: the placement and size, and
						the dates that suit you.
					</>
				) : (
					<>
						Send <bdi>{state.studioName}</bdi> your idea, the placement and
						size, and the dates that suit you.
					</>
				)}
			</p>
			<div className="actions">
				{whatsapp ? (
					<a
						className="action action-primary"
						href={whatsapp}
						rel={linkRel(whatsapp)}
					>
						<SocialIcon platform="whatsapp" />
						Message on WhatsApp
					</a>
				) : null}
				{email ? (
					<a
						className={
							whatsapp ? "action action-secondary" : "action action-primary"
						}
						href={email}
					>
						Send an email
					</a>
				) : null}
				{instagram ? (
					<a
						className="action action-primary"
						href={instagram}
						rel={linkRel(instagram)}
					>
						<SocialIcon platform="instagram" />
						Message on Instagram
					</a>
				) : null}
			</div>
		</>
	);
}
