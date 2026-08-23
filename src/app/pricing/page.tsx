import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Start free with the Habit Foundry and method previews. Blueprint Pro unlocks all eleven methods, the cross-module dashboard, and data export.",
};

const FREE_FEATURES = [
  "Habit Foundry — the full module, free forever",
  "Read-only previews of all other modules (real UI, sample data)",
  "Annual reflection template (light version)",
  "All eleven method pages with full source citations",
];

const PRO_FEATURES = [
  "All eleven modules across all five layers",
  "Cross-module dashboard — your year at a glance",
  "Quarterly review auto-populated from every module",
  "Data export (CSV / JSON) for every module",
  "Calendar export for Misogi, adventures, and reviews",
  "Unlimited historical years and archives",
];

export default function PricingPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <div className="blueprint-grid">
          <div className="mx-auto max-w-6xl px-4 pb-12 pt-12 sm:px-6 sm:pt-16">
            <p className="label-technical mb-5">Pricing</p>
            <h1 className="display max-w-[16ch] text-[clamp(2.25rem,6vw,4.25rem)] text-ink">
              Start free. Upgrade when the system earns it.
            </h1>
            <p className="prose-serif mt-6 max-w-2xl text-[1.0625rem] text-moss">
              No dark patterns: paid modules show you their real interface with
              sample data before any paywall, and cancelling is as easy as
              signing up.
            </p>
          </div>
        </div>

        <div className="mx-auto max-w-6xl px-4 pb-8 sm:px-6">
          <div className="grid gap-4 md:grid-cols-2 md:items-start">
            {/* Free — a slab. */}
            <div className="slab p-7 sm:p-8">
              <p className="label-technical">Free</p>
              <p className="display mt-5 text-[3.5rem] text-ink">$0</p>
              <p className="mt-1 text-sm text-moss">forever</p>

              <ul className="mt-8 space-y-3">
                {FREE_FEATURES.map((feature) => (
                  <li key={feature} className="flex gap-3 text-sm text-ink">
                    <Check className="mt-0.5 size-4 shrink-0 text-moss" aria-hidden />
                    <span className="leading-snug">{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                href="/app/dashboard"
                className={cn(buttonVariants({ variant: "outline" }), "mt-8 w-full")}
              >
                Create a free account
              </Link>
            </div>

            {/* Pro — the heavier structure, so it is built out of heavier stuff. */}
            <div className="mass p-7 sm:p-8">
              <div className="flex items-center justify-between gap-3">
                <p className="text-[0.6875rem] font-bold uppercase tracking-[0.1em] text-[#f2f4ef]/60 [font-stretch:88%]">
                  Blueprint Pro
                </p>
                <Badge variant="accent">Full system</Badge>
              </div>

              <p className="display mt-5 text-[3.5rem] text-[#f2f4ef]">
                $79
                <span className="align-baseline text-lg font-medium tracking-normal text-[#f2f4ef]/60 [font-stretch:100%]">
                  /year
                </span>
              </p>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#f2f4ef]/70">
                One annual plan — no monthly option. Blueprint is a system for
                planning a year; the pricing follows its own logic.
              </p>

              <ul className="mt-8 space-y-3">
                {PRO_FEATURES.map((feature) => (
                  <li key={feature} className="flex gap-3 text-sm text-[#f2f4ef]">
                    <Check className="mt-0.5 size-4 shrink-0 text-accent-bright" aria-hidden />
                    <span className="leading-snug">{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                href="/app/dashboard"
                className={cn(buttonVariants({ variant: "accent" }), "mt-8 w-full")}
              >
                Start your year
              </Link>
            </div>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <p className="prose-serif text-[0.9375rem] text-moss">
              Billed once a year, cancel anytime before renewal — no monthly
              plan, because a system for designing your year shouldn&apos;t bill
              you like a gym membership.
            </p>
            <p className="prose-serif text-[0.9375rem] text-moss">
              Prefer paper?{" "}
              <a
                href="#pdf-coming-soon"
                className="font-medium text-ink underline decoration-accent decoration-[2px] underline-offset-4 hover:decoration-ink"
              >
                Get the printable planner
              </a>
              . Live in Notion?{" "}
              <a
                href="#notion-coming-soon"
                className="font-medium text-ink underline decoration-accent decoration-[2px] underline-offset-4 hover:decoration-ink"
              >
                Use it in Notion
              </a>
              .
            </p>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
