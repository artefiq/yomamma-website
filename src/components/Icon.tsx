/** One of the app's flat illustrations from `public/icons`, used in place of emoji. Decorative by default. */
export function Icon({ name, className = "h-6 w-6", label }: { name: string; className?: string; label?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/icons/${name}.svg`}
      alt={label ?? ""}
      aria-hidden={label ? undefined : true}
      className={`inline-block shrink-0 object-contain ${className}`}
      draggable={false}
    />
  );
}
