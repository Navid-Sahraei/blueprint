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

const FAQ: Array<{ q: string; a: string }> = [
  {
    q: "Do I need a credit card to start?",
    a: "No. You can use Blueprint today without an account — open the dashboard, activate a method, and your work saves in your browser. Nothing to install, nothing to enter.",
  },
  {
    q: "What exactly is free?",
    a: "The Habit Foundry — the full module, forever. Every other module shows you its real interface with sample data before any paywall, so you know precisely what you'd be paying for.",
  },
  {
    q: "Why is there no monthly plan?",
    a: "Blueprint is a system for planning a year, and the pricing follows its own logic: one annual plan, billed once, cancel anytime before renewal. A year-design system that bills like a gym membership would be arguing against itself.",
  },
  {
    q: "Where does my data live?",
    a: "Right now, in your own browser — local-first, nothing leaves your machine. Accounts and cross-device sync are on the roadmap; until then, your plans are as private as your hard drive.",
  },
  {
    q: "Is this actually backed by research?",
    a: "Every method page cites its sources by author, year, and journal — and says where the evidence is thinner than the hype (the 21-day habit myth, the 10,000-hour rule). Books are labeled as books, never passed off as studies. Check our work on the Methods page.",
  },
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
                <p className="text-[0.6875rem] font-bold uppercase tracking-[0.1em] text-[#eaf0f6]/60 [font-stretch:88%]">
                  Blueprint Pro
                </p>
                <Badge variant="accent">Full system</Badge>
              </div>

              <p className="display mt-5 text-[3.5rem] text-[#eaf0f6]">
                $79
                <span className="align-baseline text-lg font-medium tracking-normal text-[#eaf0f6]/60 [font-stretch:100%]">
                  /year
                </span>
              </p>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#eaf0f6]/70">
                One annual plan — no monthly option. Blueprint is a system for
                planning a year; the pricing follows its own logic.
              </p>

              <ul className="mt-8 space-y-3">
                {PRO_FEATURES.map((feature) => (
                  <li key={feature} className="flex gap-3 text-sm text-[#eaf0f6]">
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

          {/* FAQ — native <details>, no JS. Answer the objection before it
              becomes a closed tab. */}
          <section className="mt-16 max-w-3xl">
            <h2 className="display-sm text-2xl text-ink">Common questions</h2>
            <div className="mt-6 space-y-3">
              {FAQ.map(({ q, a }) => (
                <details key={q} className="faq-item slab px-6 py-4">
                  <summary className="flex items-center justify-between gap-4 text-[0.9375rem] font-semibold text-ink">
                    {q}
                    <span
                      aria-hidden
                      className="faq-chevron shrink-0 text-xl leading-none text-accent"
                    >
                      +
                    </span>
                  </summary>
                  <p className="prose-serif pb-1 pt-3 text-[0.9375rem] text-taupe">
                    {a}
                  </p>
                </details>
              ))}
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
