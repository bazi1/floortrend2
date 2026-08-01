export default function WoodPlaceholder({
  tone = "from-oak-light to-oak-dark",
  className = "",
  label,
}: {
  tone?: string;
  className?: string;
  label?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br ${tone} ${className}`}
      role="img"
      aria-label={label || "Laminate flooring sample"}
    >
      <div
        className="absolute inset-0 opacity-[0.18] mix-blend-overlay"
        style={{
          backgroundImage:
            "repeating-linear-gradient(100deg, rgba(0,0,0,0.5) 0px, rgba(0,0,0,0.5) 1px, transparent 1px, transparent 5px, rgba(255,255,255,0.3) 5px, rgba(255,255,255,0.3) 6px, transparent 6px, transparent 14px)",
        }}
      />
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 20% 30%, rgba(255,255,255,0.25), transparent 55%), radial-gradient(ellipse at 80% 75%, rgba(0,0,0,0.25), transparent 55%)",
        }}
      />
    </div>
  );
}
