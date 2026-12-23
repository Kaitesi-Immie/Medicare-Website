export function SampleTag({ show = true }: { show?: boolean }) {
  if (!show) return null;
  return (
    <span className="inline-flex items-center rounded-full border border-ink/25 px-2 py-0.5 font-sans text-xs font-medium tracking-normal text-ink/70">
      Sample
    </span>
  );
}
