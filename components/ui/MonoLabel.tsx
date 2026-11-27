import { cn } from "@/lib/utils";

export function MonoLabel({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted",
        className,
      )}
    >
      {children}
    </span>
  );
}
