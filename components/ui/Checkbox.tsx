export function Checkbox(props: React.ComponentProps<"input">) {
  return (
    <input type="checkbox" className="mt-1 size-5 shrink-0 accent-[var(--primary)]" {...props} />
  );
}
