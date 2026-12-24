import { Link } from "@adonisjs/inertia/react";
import { cn } from "cn";

/**
 * The Tattoo Drip name, linking home, set in the display face. The name
 * stands alone: the mark (resources/brand/mark.svg) is only the app icon.
 * `size="sm"` is the sidebar's, quieter than the studio it sits above.
 */
export default function Logo({ size = "md" }: { size?: "sm" | "md" }) {
	return (
		<Link
			route="home"
			className={cn(
				"rounded-sm font-display leading-tight font-bold text-foreground outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
				size === "md" ? "text-xl" : "text-base",
			)}
		>
			Tattoo Drip
		</Link>
	);
}
