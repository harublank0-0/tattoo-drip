import { Link } from "@adonisjs/inertia/react";
import { cn } from "cn";

/**
 * The Tattoo Drip mark (the app icon, resources/brand/mark.svg) and name,
 * linking home, the name set in the display face.
 * `size="sm"` is the sidebar's, quieter than the studio it sits above.
 * `compact` shows only the mark below `sm`, for a header short of room.
 */
export default function Logo({
	size = "md",
	compact = false,
}: {
	size?: "sm" | "md";
	compact?: boolean;
}) {
	return (
		<Link
			route="home"
			className={cn(
				"inline-flex items-center gap-[0.4em] rounded-sm font-display leading-tight font-bold text-foreground outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
				size === "md" ? "text-xl" : "text-base",
			)}
		>
			<img src="/icons/favicon.svg" alt="" className="size-[1.3em] shrink-0" />
			<span className={cn(compact && "max-sm:sr-only")}>Tattoo Drip</span>
		</Link>
	);
}
