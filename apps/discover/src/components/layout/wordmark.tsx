import { Link } from "@tanstack/react-router";
import { cn } from "#/lib/utils";

/**
 * The Tattoo Drip mark (the favicon) and name in the display face, linking
 * home: the brand's wordmark, as in Studio OS. Never redrawn as a different
 * logo.
 */
export function Wordmark({
	className,
	size = "md",
}: {
	className?: string;
	size?: "md" | "lg";
}) {
	return (
		<Link
			to="/"
			className={cn(
				"inline-flex min-h-11 items-center gap-[0.4em] font-display font-bold tracking-tight",
				size === "md" ? "text-xl" : "text-display-md",
				className,
			)}
		>
			<img
				src="/favicon.svg"
				alt=""
				width={26}
				height={26}
				className="size-[1.3em] shrink-0"
			/>
			Tattoo Drip
		</Link>
	);
}
