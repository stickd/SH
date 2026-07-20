import { cn } from "@/lib/utils";

export function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      className={cn(
        "min-h-32 w-full rounded-[var(--radius-sm)] border bg-white px-4 py-3 text-base placeholder:text-[#7c8582]",
        className,
      )}
      {...props}
    />
  );
}
