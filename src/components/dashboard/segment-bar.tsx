import { cn } from "@/lib/utils";

/** A row of segments — the shape fits habits, adventures, reviews. */
export function SegmentBar({
  total,
  filled,
  partial = 0,
}: {
  total: number;
  filled: number;
  partial?: number;
}) {
  return (
    <div
      className="flex gap-1"
      role="img"
      aria-label={`${filled} of ${total} filled`}
    >
      {Array.from({ length: total }, (_, i) => {
        const state =
          i < filled ? "full" : i < filled + partial ? "partial" : "empty";
        return (
          <div
            key={i}
            className={cn(
              "h-2.5 flex-1 rounded-[2px]",
              state === "full" && "bg-bedrock",
              state === "partial" && "bg-hivis",
              state === "empty" && "bg-field-deep",
            )}
          />
        );
      })}
    </div>
  );
}

export function ProgressBar({ pct }: { pct: number }) {
  return (
    <div className="track h-2.5 w-full overflow-hidden rounded-[2px]" aria-hidden>
      <div
        className="h-full rounded-[2px] bg-bedrock"
        style={{ width: `${Math.max(0, Math.min(100, pct))}%` }}
      />
    </div>
  );
}
