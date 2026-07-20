import { cn } from "@/lib/utils";

export function Input({ className, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      className={cn(
        "min-h-12 w-full rounded-[var(--radius-sm)] border bg-white px-4 text-base placeholder:text-[#7c8582]",
        className,
      )}
      {...props}
    />
  );
}
