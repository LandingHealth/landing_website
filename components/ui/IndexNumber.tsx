export default function IndexNumber({ index, onDark = false }: { index: number; onDark?: boolean }) {
  return (
    <span aria-hidden className={`text-base tabular-nums ${onDark ? "text-white/80" : "text-slate"}`}>
      {index + 1}
    </span>
  );
}
