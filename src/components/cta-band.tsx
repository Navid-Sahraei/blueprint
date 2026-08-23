import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * The closing argument. Every scrolled-to-the-end visitor gets one clear
 * next step — and three honest reasons the step is safe to take.
 */
const ASSURANCES = [
  "Free to start — no account, no card",
  "Every method cites its sources",
  "Your data stays in this browser",
];

export function CtaBand() {
  return (
    <section className="mx-auto max-w-6xl px-4 sm:px-6">
      <div className="mass relative overflow-hidden px-6 py-12 sm:px-12 sm:py-16">
        {/* A turquoise thread of the year bar, as texture */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 flex h-2 gap-[3px] opacity-60"
        >
          {Array.from({ length: 52 }, (_, i) => (
            <span
              key={i}
              className={cn("flex-1", i === 33 ? "bg-turquoise" : "bg-[#eaf0f6]/15")}
            />
          ))}
        </div>

        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_auto]">
          <div>
            <h2 className="display text-[clamp(1.875rem,4.5vw,3rem)] text-[#eaf0f6]">
              The year is already running.
            </h2>
            <p className="prose-serif mt-3 max-w-xl text-[1.0625rem] text-[#eaf0f6]/75">
              Pick one method and start this week — the rest of the system will
              be there when you want it.
            </p>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
              {ASSURANCES.map((a) => (
                <li key={a} className="flex items-center gap-2 text-sm text-[#eaf0f6]/85">
                  <Check className="size-4 shrink-0 text-turquoise" aria-hidden />
                  {a}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <Link
              href="/app/dashboard"
              className={cn(buttonVariants({ variant: "accent", size: "lg" }))}
            >
              Start free
              <ArrowRight aria-hidden />
            </Link>
            <Link
              href="/pricing"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "text-[#eaf0f6] shadow-[inset_0_0_0_1.5px_rgba(234,240,246,0.35)] hover:bg-[#eaf0f6]/10",
              )}
            >
              See pricing
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
