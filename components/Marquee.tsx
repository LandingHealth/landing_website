export default function Marquee({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`group flex gap-(--gap) overflow-hidden p-2 [--duration:40s] [--gap:1rem] motion-reduce:overflow-x-auto motion-reduce:[mask-image:linear-gradient(to_right,transparent,black_1.5rem,black_calc(100%-1.5rem),transparent)] motion-reduce:[scrollbar-width:none] ${className}`}>
      {Array.from({ length: 4 }, (_, index) => (
        <ul
          key={index}
          aria-hidden={index > 0 || undefined}
          className={`flex shrink-0 flex-row justify-around gap-(--gap) motion-safe:animate-marquee motion-safe:group-hover:[animation-play-state:paused]${index > 0 ? " motion-reduce:hidden" : ""}`}
        >
          {children}
        </ul>
      ))}
    </div>
  );
}
