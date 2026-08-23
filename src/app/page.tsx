import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { YearBar } from "@/components/year-bar";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { currentYear, weekOfYear, weeksInYear } from "@/lib/dates";
import { LAYERS, methodsByLayer, type Layer } from "@/lib/methods";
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

export default function LandingPage() {
  const year = currentYear();
  const week = weekOfYear();
  const weeks = weeksInYear(year);

  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        {/* Hero — the thesis is the year itself, not an illustration of one. */}
        <section className="blueprint-grid">
          <div className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-20">
            <p className="label-technical mb-6">Annual planning system</p>

            <h1 className="display settle max-w-[16ch] text-[clamp(2.75rem,7.5vw,5.5rem)] text-ink">
              Stop rebuilding your life system every January.
            </h1>

            <div className="mt-8 max-w-2xl">
              <div className="prose-serif space-y-4 text-[1.0625rem] text-moss">
                <p>
                  A goals app you tried for a week. A habit tracker three
                  phones ago. A planner you set up once, felt good about, and
                  never opened again. Every year the same restart, and by
                  spring you&rsquo;re back to managing tasks when what you
                  wanted was to design a life.
                </p>
                <p>
                  Blueprint is one system instead of five. Ten proven planning
                  methods across five layers — from setting your direction to
                  closing the loop at year&rsquo;s end — and you pick the ones
                  that fit. Nothing forces you into a single philosophy. Every
                  method names the research or the book behind it, and says
                  plainly where the evidence is thinner than the hype. Your
                  whole year, in one place, built to actually hold.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/app/dashboard"
                  className={cn(buttonVariants({ variant: "accent", size: "lg" }))}
                >
                  Start your year
                  <ArrowRight aria-hidden />
                </Link>
                <Link
                  href="/methods"
                  className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
                >
                  Read the methods &amp; sources
                </Link>
              </div>
            </div>

            {/* The plinth the hero stands on: this year, actually measured. */}
            <div className="slab mt-10 p-6 sm:p-8">
              <YearBar year={year} week={week} weeks={weeks} />
            </div>
          </div>
        </section>

        {/* The stack — five courses, each stepping in on the one below it. */}
        <section className="mx-auto max-w-6xl px-4 pb-8 pt-4 sm:px-6 sm:pt-10">
          <p className="label-technical mb-3">The framework</p>
          <h2 className="display-sm max-w-[20ch] text-[clamp(1.75rem,4vw,2.75rem)] text-ink">
            Five layers. Ten methods. You build the stack.
          </h2>
          <p className="prose-serif mt-4 max-w-2xl text-[1.0625rem] text-moss">
            A full year needs more than a to-do list. Blueprint breaks the work
            into five questions, and gives you proven methods to answer each
            one. Run all ten, or three — the system holds either way.
          </p>

          <div className="mt-12 flex flex-col gap-4">
            {LAYERS.map((layer, index) => {
              const methods = methodsByLayer(layer.id);
              const outcome = LAYER_OUTCOMES[layer.id];
              return (
                <article
                  key={layer.id}
                  className={cn(
                    "stack-step slab p-6 sm:p-7 lg:hover:-translate-y-0.5",
                    STEP_IN[index],
                  )}
                >
                  <div className="grid gap-6 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] lg:gap-8">
                    <div className="flex gap-4 sm:gap-5">
                      <span
                        aria-hidden
                        className="stack-numeral shrink-0 text-[2.875rem] text-field-deep"
                      >
                        {String(layer.id).padStart(2, "0")}
                      </span>
                      <div>
                        <p className="label-technical">{layer.name}</p>
                        {/* The promise leads; the layer's name is just its address. */}
                        <h3 className="display-sm mt-1.5 text-xl text-ink">
                          {outcome.tail.charAt(0).toUpperCase() +
                            outcome.tail.slice(1)}
                        </h3>
                        <p className="prose-serif mt-3 text-[0.9375rem] text-moss">
                          {outcome.body}
                        </p>
                      </div>
                    </div>

                    <ul className="grid gap-3 sm:grid-cols-2 lg:content-start">
                      {methods.map((method) => (
                        <li key={method.slug}>
                          <Link
                            href={`/methods/${method.slug}`}
                            className="group flex h-full flex-col rounded-md bg-field p-4 transition-colors hover:bg-field-deep"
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
                            <span className="mt-1.5 text-sm leading-snug text-moss">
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

        {/* Evidence — the reason to trust any of the above. */}
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <p className="label-technical mb-6">Why you can check our work</p>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="slab p-6">
              <h3 className="display-sm text-lg text-ink">Sources, not slogans</h3>
              <p className="prose-serif mt-3 text-[0.9375rem] text-moss">
                Every method names its research — Locke &amp; Latham on goals,
                Oettingen on mental contrasting, Lally on how habits actually
                form. Author, year, journal. Never &ldquo;studies show.&rdquo;
              </p>
            </div>
            <div className="slab p-6">
              <h3 className="display-sm text-lg text-ink">
                Honest about the limits
              </h3>
              <p className="prose-serif mt-3 text-[0.9375rem] text-moss">
                The 21-day habit rule is a myth (the real median is 66 days).
                The 10,000-hour rule is a simplification its own researcher
                disputed. Where the science is thinner than the hype, Blueprint
                says so.
              </p>
            </div>
            <div className="slab p-6">
              <h3 className="display-sm text-lg text-ink">
                Books labeled as books
              </h3>
              <p className="prose-serif mt-3 text-[0.9375rem] text-moss">
                Deep Work, The Comfort Crisis, and Designing Your Life are
                practitioner frameworks, not peer-reviewed findings. We cite the
                book, then separately cite the research it draws on.
              </p>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
