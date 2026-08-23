import Link from "next/link";

import { thisWeekCard, type Tone } from "@/lib/dashboard/module-stats";
import type { AllModuleData } from "@/lib/dashboard/use-all-data";
import type { Method } from "@/lib/methods";
import { cn } from "@/lib/utils";

const TONE_TEXT: Record<Tone, string> = {
  default: "text-ink",
  accent: "text-ink",
  warning: "text-destructive",
};

export function ThisWeekBand({
  methods,
  data,
}: {
  methods: Method[];
  data: AllModuleData;
}) {
  if (methods.length === 0) return null;

  return (
    <section>
      <h2 className="label-technical mb-3">This week</h2>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {methods.map((method) => {
          const card = thisWeekCard(method.slug, data);
          return (
            <Link
              key={method.slug}
              href={method.route}
              className="slab relative overflow-hidden p-4 transition-transform hover:-translate-y-0.5"
            >
              {/* Hi-vis edge marks the cards that want you today. */}
              {card.tone === "accent" && (
                <span aria-hidden className="absolute inset-y-0 left-0 w-1 bg-hivis" />
              )}
              <p className="label-technical truncate">{method.name}</p>
              <p
                className={cn(
                  "measure mt-1.5 text-sm font-semibold",
                  TONE_TEXT[card.tone],
                )}
              >
                {card.text}
              </p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
