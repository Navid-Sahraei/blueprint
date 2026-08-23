import { cn } from "@/lib/utils";

/**
 * The year bar — Blueprint's signature mark.
 *
 * Every week of the year as a bar, grouped by quarter, with the week you are
 * standing in flagged in hi-vis. It is the whole product argument in one
 * object: the year is finite, most of it is already spent or already spoken
 * for, and there is exactly one place you can act from.
 *
 * Rendered on the server — no client JS, no hydration seam.
 */
export function YearBar({
  year,
  week,
  weeks,
  tone = "light",
  className,
}: {
  year: number;
  /** 1-based ISO week you are currently in. */
  week: number;
  /** 52 or 53. */
  weeks: number;
  /** `light` sits on the page ground; `mass` sits on a bedrock surface. */
  tone?: "light" | "mass";
  className?: string;
}) {
  const quarters = [
    { label: "Q1", start: 1, end: 13 },
    { label: "Q2", start: 14, end: 26 },
    { label: "Q3", start: 27, end: 39 },
    { label: "Q4", start: 40, end: weeks },
  ];

  const spent = tone === "mass" ? "bg-[#eaf0f6]/70" : "bg-bedrock";
  const left = tone === "mass" ? "bg-[#eaf0f6]/18" : "bg-field-deep";
  const quiet = tone === "mass" ? "text-[#eaf0f6]/45" : "text-moss";
  const loud = tone === "mass" ? "text-[#eaf0f6]" : "text-ink";

  const remaining = Math.max(0, weeks - week);

  return (
    <figure className={cn("w-full", className)}>
      <figcaption className="mb-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <span className={cn("measure text-sm font-semibold", loud)}>
          Week {week} of {year}
        </span>
        <span className={cn("text-sm", quiet)}>
          {remaining === 0
            ? "last week of the year"
            : `${remaining} week${remaining === 1 ? "" : "s"} left`}
        </span>
      </figcaption>

      <div className="flex items-end gap-2 sm:gap-3">
        {quarters.map((q) => (
          <div key={q.label} className="flex-1">
            <div className="flex h-12 items-end gap-[2px]">
              {Array.from({ length: q.end - q.start + 1 }, (_, i) => {
                const w = q.start + i;
                const isNow = w === week;
                return (
                  <span
                    key={w}
                    className={cn(
                      "flex-1 rounded-[1.5px]",
                      isNow ? "h-12 bg-hivis" : "h-7",
                      isNow ? "" : w < week ? spent : left,
                    )}
                  />
                );
              })}
            </div>
            <p
              className={cn(
                "mt-2 text-[0.6875rem] font-bold uppercase tracking-[0.1em] [font-stretch:88%]",
                week >= q.start && week <= q.end ? loud : quiet,
              )}
            >
              {q.label}
            </p>
          </div>
        ))}
      </div>
    </figure>
  );
}
