// Ported from Uiverse.io by ClawHack1 (MIT).
const colors = ["bg-brand", "bg-deep", "bg-ink", "bg-mute"] as const;
const stagger = 250;

export default function LoadingDots() {
  return (
    <div aria-hidden="true" className="flex gap-4">
      {colors.map((color, i) => (
        <span
          key={color}
          className={`size-7 rounded-full motion-safe:animate-loading-dot ${color}`}
          style={{ animationDelay: `${i * stagger}ms` }}
        />
      ))}
    </div>
  );
}
