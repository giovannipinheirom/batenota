/** A small coin, from the Batenota mark. It replaces bullets on the site. */
export function Facet({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`inline-block size-[11px] shrink-0 rounded-full bg-via-amarela ${className}`}
    />
  );
}
