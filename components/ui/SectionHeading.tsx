import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  text,
  className,
}: Readonly<{ eyebrow?: string; title: string; text?: string; className?: string }>) {
  return (
    <div className={cn("max-w-2xl", className)}>
      {eyebrow && (
        <p className="mb-4 text-xs font-bold tracking-[0.16em] text-[var(--primary)] uppercase">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl font-semibold tracking-[-0.04em] text-[var(--dark)] sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {text && <p className="mt-5 text-lg leading-8 text-[var(--foreground-muted)]">{text}</p>}
    </div>
  );
}
