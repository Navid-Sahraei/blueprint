import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { CtaBand } from "@/components/cta-band";
import { LandingDemo } from "@/components/landing-demo";
import { CountUp } from "@/components/reactbits/count-up";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { StatsStrip } from "@/components/stats-strip";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { currentYear, weekOfYear, weeksInYear } from "@/lib/dates";
import {
  LAYERS,
  METHODS,
  methodsByLayer,
  type Layer,
  type SourceKind,
} from "@/lib/methods";
import { cn } from "@/lib/utils";

/** The year bar reads from the clock, so don't serve a stale build for long. */
export const revalidate = 3600;

const LAYER_OUTCOMES: Record<Layer["id"], { tail: string; body: string }> = {
  1: {
    tail: "know what this year is actually for.",
    body: "Most years drift because nobody decided where they were going. Name your values, sketch a few possible futures, and set goals specific enough to act on.",
  },
  2: {
    tail: "do something you’ll still be telling people about.",
    body: "One hard challenge with a real chance of failure, and a handful of small adventures. The parts of the year you’ll actually remember.",
  },
  3: {
    tail: "protect the work that matters from the noise.",
    body: "A place for the deep, focused hours that move things forward — and a method for turning a vague goal into a plan you’ll follow when it gets hard.",
  },
  4: {
    tail: "end the year better at something than you started.",
    body: "One habit installed properly each quarter, and steady, feedback-driven practice toward a single skill.",
  },
  5: {
    tail: "make next year smarter than this one.",
    body: "A structured review that turns twelve months of experience into something you can actually use.",
  },
};

/** Each course steps in on the one below it. Static classes so Tailwind sees them. */
const STEP_IN = [
  "lg:ml-0",
  "lg:ml-6",
  "lg:ml-12",
  "lg:ml-[4.5rem]",
  "lg:ml-24",
] as const;

/* Each layer's signature colour, as literal utility classes so Tailwind emits
   them (a lookup of `text-l${id}` strings would be invisible to the scanner). */
const LAYER_TEXT: Record<Layer["id"], string> = {
  1: "text-l1",
  2: "text-l2",
  3: "text-l3",
  4: "text-l4",
  5: "text-l5",
};
const LAYER_SPINE: Record<Layer["id"], string> = {
  1: "bg-l1",
  2: "bg-l2",
  3: "bg-l3",
  4: "bg-l4",
  5: "bg-l5",
};
const LAYER_TINT: Record<Layer["id"], string> = {
  1: "bg-l1-tint",
  2: "bg-l2-tint",
  3: "bg-l3-tint",
  4: "bg-l4-tint",
  5: "bg-l5-tint",
};

const KIND_DOT: Record<SourceKind, string> = {
  "peer-reviewed": "bg-turquoise",
  book: "bg-violet",
  practitioner: "bg-orange",
};

/** "Lally, P., van Jaarsveld… (2010). …" → { chip: "Lally et al. 2010" } */
function sourceChips(): Array<{ chip: string; kind: SourceKind }> {
  const seen = new Set<string>();
  const chips: Array<{ chip: string; kind: SourceKind }> = [];
  for (const method of METHODS) {
    for (const source of method.sources) {
      const year = /\((\d{4})\)/.exec(source.citation)?.[1];
      const authorPart = source.citation.split("(")[0];
      const surname = authorPart.split(",")[0].trim();
      if (!year || !surname) continue;
      const etAl =
        authorPart.includes("&") || authorPart.split(",").length > 3
          ? " et al."
          : "";
      const chip = `${surname}${etAl} ${year}`;
      if (seen.has(chip)) continue;
      seen.add(chip);
      chips.push({ chip, kind: source.kind });
    }
  }
  return chips;
}

function ChipRow({ hidden }: { hidden?: boolean }) {
  return (
    <div aria-hidden={hidden || undefined} className="flex shrink-0 gap-2.5">
      {sourceChips().map(({ chip, kind }) => (
        <span
          key={chip}
          className="flex items-center gap-2 whitespace-nowrap rounded-full bg-slab px-3.5 py-1.5 text-xs font-medium text-taupe shadow-[0_1px_2px_rgba(11,19,43,0.05)]"
        >
          <i aria-hidden className={cn("size-1.5 rounded-full", KIND_DOT[kind])} />
          {chip}
        </span>
      ))}
    </div>
  );
}

const STEPS: Array<{ title: string; body: string }> = [
  {
    title: "Pick your stack",
    body: "Start with one method — most people begin with the free Habit Foundry or the Values sort. Activate more only when you want them.",
  },
  {
    title: "Run the year",
    body: "Each method gives you one honest moment per week: a habit check, a deep-work block, a plan that names its obstacle. Minutes, not evenings.",
  },
  {
    title: "Review and carry forward",
    body: "Each quarter, the review pulls a snapshot from every module you run — so next quarter starts from evidence, not from a blank page.",
  },
];

export default function LandingPage() {
  const year = currentYear();
  const week = weekOfYear();
  const weeks = weeksInYear(year);

  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        {/* ---- Hero: the claim on the left, the product on the right ---- */}
        <section className="hero-mesh">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 pt-12 sm:px-6 sm:pt-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-14 lg:pb-24">
            <div>
              <p className="label-technical mb-5">Annual planning system</p>
              <h1 className="display settle text-[clamp(2.5rem,5.5vw,4.25rem)] text-ink">
                Stop rebuilding your life system every January.
              </h1>
              <p className="prose-serif mt-6 max-w-xl text-[1.0625rem] text-taupe">
                A goals app you tried for a week. A habit tracker three phones
                ago. A planner you set up once, felt good about, and never
                opened again. Every year the same restart, and by spring
                you&rsquo;re back to managing tasks when what you wanted was to
                design a life.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/app/dashboard"
                  className={cn(buttonVariants({ variant: "accent", size: "lg" }))}
                >
                  Start your year — free
                  <ArrowRight aria-hidden />
                </Link>
                <Link
                  href="/methods"
                  className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
                >
                  Read the methods &amp; sources
                </Link>
              </div>
              <p className="mt-4 text-sm text-taupe">
                No account needed · nothing to install · every method cites its
                sources
              </p>
            </div>

            <div className="settle">
              <LandingDemo year={year} week={week} weeks={weeks} />
            </div>
          </div>
        </section>

        {/* ---- The receipts: every source, scrolling past ---- */}
        <section className="border-y border-border bg-slab/60 py-8">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <p className="label-technical">
                Built on research you can check
              </p>
              <p className="flex flex-wrap gap-x-4 text-[0.6875rem] text-taupe-faint">
                <span className="flex items-center gap-1.5">
                  <i aria-hidden className="size-1.5 rounded-full bg-turquoise" />
                  peer-reviewed
                </span>
                <span className="flex items-center gap-1.5">
                  <i aria-hidden className="size-1.5 rounded-full bg-violet" />
                  book
                </span>
                <span className="flex items-center gap-1.5">
                  <i aria-hidden className="size-1.5 rounded-full bg-orange" />
                  practitioner
                </span>
              </p>
            </div>
          </div>
          <div className="marquee mt-5">
            <div className="marquee-track">
              <ChipRow />
              <ChipRow hidden />
            </div>
          </div>
        </section>

        {/* ---- By the numbers ---- */}
        <section className="mx-auto max-w-6xl px-4 pt-14 sm:px-6 sm:pt-16">
          <StatsStrip />
        </section>

        {/* ---- Why this one holds ---- */}
        <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 sm:pt-20">
          <div className="max-w-3xl">
            <p className="label-technical mb-3">Why this one holds</p>
            <h2 className="display-sm text-[clamp(1.75rem,4vw,2.5rem)] text-ink">
              One system, <span className="gradient-text">not five apps</span>.
            </h2>
            <p className="prose-serif mt-4 text-[1.0625rem] text-taupe">
              Ten proven planning methods across five layers — from setting
              your direction to closing the loop at year&rsquo;s end — and you
              pick the ones that fit. Nothing forces you into a single
              philosophy. Every method names the research or the book behind
              it, and says plainly where the evidence is thinner than the hype.
              Your whole year, in one place, built to actually hold.
            </p>
          </div>

          {/* Bento of honest differentiators */}
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            <div className="slab relative overflow-hidden p-6 sm:col-span-2 lg:col-span-3">
              <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-l4" />
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="display-sm text-lg text-ink">
                  Honest about the limits
                </h3>
                <Badge variant="outline">The 21-day myth</Badge>
              </div>
              <p className="mt-4 flex items-baseline gap-3">
                {/* emerald — the growth layer's colour */}
                <span className="display tabular text-[3.25rem] leading-none text-l4">
                  <CountUp to={66} />
                </span>
                <span className="max-w-[24ch] text-sm leading-snug text-taupe">
                  days — the real median for a habit to become automatic
                  (range 18–254, Lally et al. 2010)
                </span>
              </p>
              <p className="prose-serif mt-4 text-[0.9375rem] text-taupe">
                Where the science is thinner than the hype — the 21-day rule,
                the 10,000-hour rule, gratitude effect sizes — Blueprint says
                so, on the page, next to the tool.
              </p>
            </div>

            <div className="slab p-6 lg:col-span-3">
              <h3 className="display-sm text-lg text-ink">Sources, not slogans</h3>
              <p className="prose-serif mt-3 text-[0.9375rem] text-taupe">
                Every method names its research — Locke &amp; Latham on goals,
                Oettingen on mental contrasting, Lally on habit formation.
                Author, year, journal. Never &ldquo;studies show.&rdquo; Books
                are labeled as books, then the research they draw on is cited
                separately.
              </p>
              <Link
                href="/methods"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
              >
                Check our work <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>

            <div className="slab relative overflow-hidden p-6 lg:col-span-2">
              <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-l1" />
              <h3 className="display-sm text-lg text-ink">Free to start</h3>
              <p className="mt-3 text-sm leading-relaxed text-taupe">
                The Habit Foundry is free forever, and every paid module shows
                its real interface with sample data before any paywall.
              </p>
            </div>

            <div className="slab relative overflow-hidden p-6 lg:col-span-2">
              <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-l3" />
              <h3 className="display-sm text-lg text-ink">Private by design</h3>
              <p className="mt-3 text-sm leading-relaxed text-taupe">
                Right now your data lives in your own browser — nothing leaves
                your machine until accounts and sync arrive.
              </p>
            </div>

            <div className="slab relative overflow-hidden p-6 lg:col-span-2">
              <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-l2" />
              <h3 className="display-sm text-lg text-ink">
                Meets your calendar
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-taupe">
                Misogi dates, adventures, and review sessions export as .ics
                events — the plan lands where your week actually happens.
              </p>
            </div>
          </div>
        </section>

        {/* ---- The stack: five layers, the full catalog ---- */}
        <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 sm:pt-20">
          <div>
            <p className="label-technical mb-3">The framework</p>
            <h2 className="display-sm max-w-[20ch] text-[clamp(1.75rem,4vw,2.5rem)] text-ink">
              Five layers. Ten methods. You build the stack.
            </h2>
            <p className="prose-serif mt-4 max-w-2xl text-[1.0625rem] text-taupe">
              A full year needs more than a to-do list. Blueprint breaks the
              work into five questions, and gives you proven methods to answer
              each one. Run all ten, or three — the system holds either way.
            </p>
          </div>

          <div className="mt-12 flex flex-col gap-4">
            {LAYERS.map((layer, index) => {
              const methods = methodsByLayer(layer.id);
              const outcome = LAYER_OUTCOMES[layer.id];
              return (
                <article
                  key={layer.id}
                  className={cn(
                    "stack-step slab relative overflow-hidden p-6 sm:p-7 lg:hover:-translate-y-0.5",
                    STEP_IN[index],
                  )}
                >
                  {/* A colour spine identifies the layer. */}
                  <span
                    aria-hidden
                    className={cn("absolute inset-y-0 left-0 w-1.5", LAYER_SPINE[layer.id])}
                  />
                  <div className="grid gap-6 pl-3 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] lg:gap-8">
                    <div className="flex gap-4 sm:gap-5">
                      <span
                        aria-hidden
                        className={cn(
                          "stack-numeral shrink-0 text-[2.875rem]",
                          LAYER_TEXT[layer.id],
                        )}
                      >
                        {String(layer.id).padStart(2, "0")}
                      </span>
                      <div>
                        <p className={cn("label-technical", LAYER_TEXT[layer.id])}>
                          {layer.name}
                        </p>
                        <h3 className="display-sm mt-1.5 text-xl text-ink">
                          {outcome.tail.charAt(0).toUpperCase() +
                            outcome.tail.slice(1)}
                        </h3>
                        <p className="prose-serif mt-3 text-[0.9375rem] text-taupe">
                          {outcome.body}
                        </p>
                      </div>
                    </div>

                    <ul className="grid gap-3 sm:grid-cols-2 lg:content-start">
                      {methods.map((method) => (
                        <li key={method.slug}>
                          <Link
                            href={`/methods/${method.slug}`}
                            className={cn(
                              "group flex h-full flex-col rounded-md p-4 transition-colors",
                              LAYER_TINT[layer.id],
                            )}
                          >
                            <span className="flex items-start justify-between gap-2">
                              <span className="font-semibold leading-snug text-ink">
                                {method.name}
                              </span>
                              {method.freeTier && (
                                <Badge variant="accent" className="mt-0.5 shrink-0">
                                  Free
                                </Badge>
                              )}
                            </span>
                            <span className="mt-1.5 text-sm leading-snug text-taupe">
                              {method.tagline}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* ---- How it works: a real sequence, numbered honestly ---- */}
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div>
            <p className="label-technical mb-3">How it works</p>
            <h2 className="display-sm text-[clamp(1.75rem,4vw,2.5rem)] text-ink">
              Three moves, repeated for a year.
            </h2>
          </div>
          <ol className="mt-10 grid gap-4 md:grid-cols-3">
            {STEPS.map((step, i) => (
              <li key={step.title} className="slab relative p-6 pt-14">
                <span
                  aria-hidden
                  className="stack-numeral absolute right-5 top-4 text-[2.5rem] text-paper-deep"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="display-sm text-lg text-ink">{step.title}</h3>
                <p className="prose-serif mt-3 text-[0.9375rem] text-taupe">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <CtaBand />
        <div className="pb-4" />
      </main>
      <SiteFooter />
    </>
  );
}
