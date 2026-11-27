import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  index: string;
  label: string;
  title: string;
  description?: string;
  note?: string;
  dark?: boolean;
}

export function SectionHeading({
  index,
  label,
  title,
  description,
  note,
  dark = false,
}: SectionHeadingProps) {
  return (
    <header className="mb-10 md:mb-14">
      <div
        className={cn(
          "flex items-baseline justify-between gap-6 border-b pb-4",
          dark ? "border-night-line" : "border-line",
        )}
      >
        <span
          className={cn(
            "font-mono text-[11px] uppercase tracking-[0.18em]",
            dark ? "text-night-muted" : "text-ink-muted",
          )}
        >
          {index} | {label}
        </span>
        {note ? (
          <span
            className={cn(
              "hidden font-mono text-[11px] uppercase tracking-[0.18em] sm:block",
              dark ? "text-night-muted" : "text-ink-muted",
            )}
          >
            {note}
          </span>
        ) : null}
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-12 md:gap-8">
        <h2
          className={cn(
            "text-balance text-3xl font-medium leading-[1.1] tracking-[-0.03em] md:col-span-7 md:text-[2.6rem]",
            dark ? "text-night-text" : "text-ink",
          )}
        >
          {title}
        </h2>
        {description ? (
          <p
            className={cn(
              "max-w-md text-sm leading-relaxed md:col-span-5 md:pt-1.5",
              dark ? "text-night-muted" : "text-ink-muted",
            )}
          >
            {description}
          </p>
        ) : null}
      </div>
    </header>
  );
}
