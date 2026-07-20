export function FormProgress({ current, total }: Readonly<{ current: number; total: number }>) {
  return (
    <div className="flex items-center gap-2" aria-label={`Schritt ${current} von ${total}`}>
      {Array.from({ length: total }, (_, index) => (
        <span
          key={index}
          className={`h-1.5 flex-1 rounded-full ${index < current ? "bg-[var(--primary)]" : "bg-[var(--border)]"}`}
        />
      ))}
    </div>
  );
}
