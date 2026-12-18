import { useInquiryStatus } from "@tattoo-drip/react";
import type { InquiryStatus } from "@tattoo-drip/sdk";
import { type ReactNode, useState, useSyncExternalStore } from "react";
import { CopyButton } from "../../deposit/components/copy-button.tsx";
import {
	formatReceived,
	formatSessionStart,
} from "../../deposit/view-model.ts";
import { Fill } from "../../intake/components/fill.tsx";
import {
	ContactLinks,
	ReviewFrame,
	ReviewLoading,
	ReviewProblem,
} from "../../review/components/review-page.tsx";
import type { LoadProblem } from "../../review/problems.ts";
import { copy } from "../copy.ts";
import type { RequestStatusShell } from "../loader.ts";
import { readInquiryToken, requestStatusHref } from "../token.ts";
import { problemOf, requestStatusView } from "../view.ts";

/*
 * The status page: the review page's frame and blocks, with the request's own
 * words. No link here starts with "#": following one would replace the token
 * in the address bar.
 */

const subscribeToHash = (onChange: () => void) => {
	window.addEventListener("hashchange", onChange);
	return () => window.removeEventListener("hashchange", onChange);
};

/**
 * The page's address, in the browser only: undefined on the server (which
 * never receives the fragment) and while hydrating, so both render the same
 * shell.
 */
function useAddress(): string | undefined {
	return useSyncExternalStore(
		subscribeToHash,
		() => window.location.href,
		() => undefined,
	);
}

export function RequestStatusScreen({ shell }: { shell: RequestStatusShell }) {
	return <RequestStatusAt address={useAddress()} shell={shell} />;
}

/** The screen for an address (`undefined` on the server and while hydrating). Exported for the render tests. */
export function RequestStatusAt({
	address,
	shell,
}: {
	address: string | undefined;
	shell: RequestStatusShell;
}) {
	if (address === undefined) {
		return (
			<Frame shell={shell}>
				<ReviewLoading />
				<noscript>
					<p className="deposit-note">
						<Fill
							template={copy.noScript}
							values={{ studio: shell.studioName }}
						/>
					</p>
				</noscript>
				<ContactLinks studioName={shell.studioName} contact={shell.contact} />
			</Frame>
		);
	}
	const { hash, origin } = new URL(address);
	const token = readInquiryToken(hash);
	if (token === null) return <Problem problem="dead" shell={shell} />;
	return (
		<RequestStatusLoaded
			key={token}
			token={token}
			// The link alone: whatever a chat app added to the address stays out.
			link={`${origin}${requestStatusHref(token)}`}
			shell={shell}
		/>
	);
}

function RequestStatusLoaded({
	token,
	link,
	shell,
}: {
	token: string;
	link: string;
	shell: RequestStatusShell;
}) {
	const query = useInquiryStatus(token);
	const [retrying, setRetrying] = useState(false);
	const problem = problemOf(query);
	if (problem) {
		return (
			<Problem
				problem={problem}
				shell={shell}
				retrying={retrying}
				onRetry={() => {
					setRetrying(true);
					const done = () => setRetrying(false);
					void query.refetch().then(done, done);
				}}
			/>
		);
	}
	return (
		<Frame shell={shell}>
			{query.data ? (
				<Status status={query.data} link={link} shell={shell} />
			) : (
				<ReviewLoading />
			)}
		</Frame>
	);
}

function Frame({
	shell,
	heading = copy.heading,
	children,
}: {
	shell: RequestStatusShell;
	heading?: string;
	children: ReactNode;
}) {
	return (
		<ReviewFrame
			studioName={shell.studioName}
			logo={shell.logo}
			heading={heading}
		>
			{children}
		</ReviewFrame>
	);
}

function Problem({
	problem,
	shell,
	retrying,
	onRetry,
}: {
	problem: LoadProblem;
	shell: RequestStatusShell;
	retrying?: boolean;
	onRetry?: () => void;
}) {
	const heading = {
		dead: copy.headingDead,
		limited: copy.headingLimited,
		failed: copy.headingFailed,
	}[problem];
	return (
		<Frame shell={shell} heading={heading}>
			<ReviewProblem
				problem={problem}
				message={problem === "dead" ? copy.dead : undefined}
				studioName={shell.studioName}
				contact={shell.contact}
				retrying={retrying}
				onRetry={onRetry}
			/>
		</Frame>
	);
}

function Status({
	status,
	link,
	shell,
}: {
	status: InquiryStatus;
	link: string;
	shell: RequestStatusShell;
}) {
	const { studioName, timezone } = shell;
	const view = requestStatusView(status);
	const values = { studio: studioName };
	const sent = formatReceived(status.submittedAt, timezone);
	const session = status.nextSession;
	// Null when this browser doesn't know the zone: no time beats a wrong one.
	const sessionStart = formatSessionStart(session?.startsAt ?? null, timezone);
	return (
		<>
			<div className="deposit-live" aria-live="polite">
				<div className="deposit-state">
					<p className="deposit-state-title">
						<Fill template={view.words.title} values={values} />
					</p>
					{session && sessionStart ? (
						<dl className="deposit-details">
							<dt>{copy.sessions[session.kind] ?? copy.sessions.tattoo}</dt>
							<dd>
								<time dateTime={session.startsAt}>{sessionStart}</time>
							</dd>
							{session.artistName ? (
								<>
									<dt>{copy.artist}</dt>
									<dd dir="auto">{session.artistName}</dd>
								</>
							) : null}
						</dl>
					) : null}
					<p>
						<Fill template={view.words.next} values={values} />
					</p>
				</div>
			</div>
			{view.milestones.length > 0 ? (
				<ol className="status-steps" aria-label={copy.milestonesLabel}>
					{view.milestones.map(({ label, step }) => (
						<li
							key={label}
							className="status-step"
							data-step={step}
							aria-current={step === "now" ? "step" : undefined}
						>
							<span>{label}</span>
							<span className="deposit-muted">{copy.step[step]}</span>
						</li>
					))}
				</ol>
			) : null}
			<section className="deposit-block" aria-labelledby="request-details">
				<h2 id="request-details">{copy.details}</h2>
				<dl className="deposit-details">
					<dt>{copy.reference}</dt>
					<dd>
						<strong className="deposit-number" translate="no">
							{status.reference}
						</strong>
						<CopyButton
							text={status.reference}
							label={copy.copyReference}
							visible={copy.copy}
						/>
					</dd>
					{sent ? (
						<>
							<dt>{copy.sent}</dt>
							<dd>
								<time dateTime={status.submittedAt}>{sent}</time>
							</dd>
						</>
					) : null}
					{status.artistName ? (
						<>
							<dt>{copy.artist}</dt>
							<dd dir="auto">{status.artistName}</dd>
						</>
					) : null}
					{view.preferredDates ? (
						<>
							<dt>{copy.dates}</dt>
							<dd className="user-text" dir="auto">
								{view.preferredDates}
							</dd>
						</>
					) : null}
				</dl>
				{view.preferredDates ? (
					<p className="deposit-muted">
						<Fill template={copy.datesPending} values={values} />
					</p>
				) : null}
			</section>
			<section className="deposit-block" aria-labelledby="request-keep">
				<h2 id="request-keep">{copy.keep.title}</h2>
				<p>{copy.keep.body}</p>
				<div className="deposit-code-row">
					<CopyButton
						text={link}
						label={copy.keep.copyLink}
						visible={copy.keep.copyLink}
						failed={copy.keep.copyFailed}
					/>
				</div>
			</section>
			<ContactLinks studioName={studioName} contact={shell.contact} />
		</>
	);
}
