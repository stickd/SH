import { cn } from "@/lib/utils";

export function Select({ className, ...props }: React.ComponentProps<"select">) {
  return (
    <select
      className={cn(
        "min-h-12 w-full rounded-[var(--radius-sm)] border bg-white px-4 text-base",
        className,
      )}
      {...props}
    />
  );
}
