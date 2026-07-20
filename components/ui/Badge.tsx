export function Badge({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <span className="inline-flex rounded-full bg-[#d8e8e5] px-3 py-1 text-xs font-semibold text-[var(--primary)]">
      {children}
    </span>
  );
}
