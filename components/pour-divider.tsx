import { cn } from "@/lib/utils";

/**
 * Signature element: a slow, viscous "pour" line that runs beneath key
 * sections, evoking a ribbon of ghee being poured from a clay pot.
 * Kept quiet everywhere except where it's the hero of the moment.
 */
export function PourDivider({
  flip = false,
  tone = "surface",
  className,
}: {
  flip?: boolean;
  tone?: "surface" | "background" | "primary";
  className?: string;
}) {
  const fill =
    tone === "surface" ? "#FFFFFF" : tone === "primary" ? "#355E3B" : "#FFF8ED";

  return (
    <div
      className={cn("pour-divider", flip && "rotate-180", className)}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        className="w-full h-full"
      >
        <path
          d="M0,40 C240,90 420,0 720,30 C1020,60 1200,10 1440,45 L1440,90 L0,90 Z"
          fill={fill}
        />
        <path
          d="M660,26 C690,40 700,58 690,70 C682,80 665,80 660,68 C656,58 664,52 672,55"
          stroke="#D4AF37"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          opacity="0.6"
        />
      </svg>
    </div>
  );
}
