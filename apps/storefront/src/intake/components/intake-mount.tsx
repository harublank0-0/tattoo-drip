import {
	Component,
	lazy,
	type ReactNode,
	Suspense,
	useSyncExternalStore,
} from "react";
import type { IntakeFormProps } from "./intake-form.tsx";

/*
 * Where the intake form goes (TAT-57, spec ruling 2): only in the browser,
 * after hydration, from its own chunk. On the server, before hydration,
 * without JavaScript and while the chunk loads, `loading` shows instead, so
 * nobody types into a form React doesn't own yet, and the page's first load
 * stays light; if the chunk can't load, `failed` does. Both hold TAT-48's
 * chat links.
 */

const LazyIntakeForm = lazy(() =>
	import("./intake-form.tsx").then((module) => ({
		default: module.IntakeForm,
	})),
);

const subscribe = () => () => {};

/** False on the server and while hydrating, true after. */
function useHydrated(): boolean {
	return useSyncExternalStore(
		subscribe,
		() => true,
		() => false,
	);
}

/**
 * Which form this is: the artist it is for (none: the general form). The form
 * seeds its fields from `preferredArtist` when it mounts and TanStack Form
 * re-seeds only while nothing was touched, so moving between `/request?artist=
 * sita` and `/request` (back and forward, a header link) would otherwise keep
 * a touched form on the old artist under a heading that names the new one. A
 * different key mounts a fresh form (TAT-127). A flash request (TAT-129) is its
 * design's own form, so moving between a design and the same artist's custom
 * request mounts a fresh one too.
 */
export function intakeFormKey(state: IntakeFormProps["state"]): string {
	return state.flashDesignId !== undefined
		? `flash:${state.flashDesignId}`
		: (state.preferredArtist?.id ?? "");
}

export function IntakeMount({
	loading,
	failed,
	...props
}: IntakeFormProps & { loading: ReactNode; failed: ReactNode }) {
	const hydrated = useHydrated();
	if (!hydrated) return loading;
	return (
		<FallbackOnError fallback={failed}>
			<Suspense fallback={loading}>
				<LazyIntakeForm
					key={`${intakeFormKey(props.state)}|${props.booking.artwork?.id ?? ""}`}
					{...props}
				/>
			</Suspense>
		</FallbackOnError>
	);
}

/** A chunk that can't load (a dropped connection) says so and keeps the chat links, not a broken page. */
class FallbackOnError extends Component<
	{ fallback: ReactNode; children: ReactNode },
	{ failed: boolean }
> {
	state = { failed: false };

	static getDerivedStateFromError() {
		return { failed: true };
	}

	render() {
		return this.state.failed ? this.props.fallback : this.props.children;
	}
}
