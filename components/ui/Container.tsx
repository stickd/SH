import { cn } from "@/lib/utils";

export function Container({
  className,
  children,
}: Readonly<{ className?: string; children: React.ReactNode }>) {
  return (
    <div className={cn("mx-auto w-full max-w-[1280px] px-5 md:px-8 xl:px-12", className)}>
      {children}
    </div>
  );
}
