export default function IndexNumber({ index }: { index: number }) {
  return (
    <span aria-hidden className="text-base tabular-nums text-slate">
      {index + 1}
    </span>
  );
}
