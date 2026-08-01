"use client";

/**
 * The site's signature device: a repeating tongue-and-groove "click-lock" edge,
 * the same joint profile used to fit two laminate boards together. Used between
 * sections instead of a plain straight line, so the seams of the page itself
 * read like a floor being laid.
 */
export default function PlankDivider({
  flip = false,
  tone = "text-cream",
  className = "",
}: {
  flip?: boolean;
  tone?: string;
  className?: string;
}) {
  return (
    <div
      className={`plank-joint ${tone} ${className}`}
      style={{ transform: flip ? "scaleY(-1)" : undefined }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 400 16" preserveAspectRatio="none">
        <path
          d="M0,0 L0,10 L20,10 L24,16 L28,10 L48,10 L48,0
             L52,0 L52,10 L72,10 L76,16 L80,10 L100,10 L100,0
             L104,0 L104,10 L124,10 L128,16 L132,10 L152,10 L152,0
             L156,0 L156,10 L176,10 L180,16 L184,10 L204,10 L204,0
             L208,0 L208,10 L228,10 L232,16 L236,10 L256,10 L256,0
             L260,0 L260,10 L280,10 L284,16 L288,10 L308,10 L308,0
             L312,0 L312,10 L332,10 L336,16 L340,10 L360,10 L360,0
             L364,0 L364,10 L384,10 L388,16 L392,10 L400,10 L400,0 Z"
          fill="currentColor"
        />
      </svg>
    </div>
  );
}
