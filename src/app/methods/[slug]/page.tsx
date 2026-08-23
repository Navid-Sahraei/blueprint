import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { getMethod, LAYERS, METHODS, SOURCE_KIND_LABEL } from "@/lib/methods";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return METHODS.map((method) => ({ slug: method.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const method = getMethod(slug);
  if (!method) return {};
  return { title: method.name, description: method.tagline };
}

export default async function MethodPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const method = getMethod(slug);
  if (!method) notFound();

  const layer = LAYERS.find((l) => l.id === method.layerId)!;
  const peerReviewed = method.sources.filter(
    (s) => s.kind === "peer-reviewed",
  ).length;

  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <div className="blueprint-grid">
          <div className="mx-auto max-w-6xl px-4 pb-10 pt-10 sm:px-6 sm:pt-14">
            <Link
              href="/methods"
              className="label-technical inline-block hover:text-ink"
            >
              ← All methods
            </Link>
            <p className={`label-technical mt-6 text-l${layer.id}`}>
              Layer {String(layer.id).padStart(2, "0")} · {layer.name}
            </p>
            <h1 className="display mt-3 max-w-[16ch] text-[clamp(2.25rem,5.5vw,3.75rem)] text-ink">
              {method.name}
            </h1>
            <p className="prose-serif mt-4 max-w-2xl text-[1.125rem] text-moss">
              {method.tagline}
            </p>
          </div>
        </div>

        <div className="mx-auto grid max-w-6xl gap-6 px-4 pb-8 sm:px-6 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
          {/* The argument */}
          <article className="slab p-6 sm:p-9">
            <section>
              <h2 className="label-technical mb-3">What it does</h2>
              <p className="prose-serif text-[1.0625rem] text-ink">
                {method.description}
              </p>
            </section>

            <section className="mt-10">
              <h2 className="label-technical mb-3">Why this works</h2>
              <p className="prose-serif text-[1.0625rem] text-ink">
                {method.whyItWorks}
              </p>
            </section>

            {method.honestyNote && (
              /* The accent's clearest job on the whole site: the place where
                 the product argues against its own marketing. */
              <section className="mt-10 overflow-hidden rounded-md bg-paper-deep">
                <p className="bg-accent px-5 py-2 text-[0.6875rem] font-bold uppercase tracking-[0.12em] text-accent-foreground">
                  Where the evidence runs thin
                </p>
                <p className="prose-serif px-5 py-4 text-[0.9375rem] text-ink">
                  {method.honestyNote}
                </p>
              </section>
            )}

            <section className="mt-10">
              <h2 className="label-technical mb-4">Sources</h2>
              <ul className="space-y-5">
                {method.sources.map((source) => (
                  <li key={source.citation}>
                    <Badge variant="outline" className="mb-2">
                      {SOURCE_KIND_LABEL[source.kind]}
                    </Badge>
                    <p className="prose-serif text-[0.9375rem] text-moss">
                      {source.citation}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          </article>

          {/* At a glance */}
          <aside className="flex flex-col gap-4 lg:sticky lg:top-24">
            <div className="slab p-6">
              <h2 className="label-technical mb-4">Inside the module</h2>
              <ul className="space-y-3">
                {method.features.map((feature) => (
                  <li key={feature} className="flex gap-3 text-sm text-ink">
                    <span
                      aria-hidden
                      className="mt-[0.4375rem] h-[3px] w-3 shrink-0 bg-moss-faint"
                    />
                    <span className="leading-snug">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="slab p-6">
              <dl className="space-y-3 text-sm">
                <div className="flex items-baseline justify-between gap-3">
                  <dt className="text-moss">Sources cited</dt>
                  <dd className="measure font-semibold text-ink">
                    {method.sources.length}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-3">
                  <dt className="text-moss">Peer-reviewed</dt>
                  <dd className="measure font-semibold text-ink">
                    {peerReviewed}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-3">
                  <dt className="text-moss">Tier</dt>
                  <dd>
                    <Badge variant={method.freeTier ? "accent" : "default"}>
                      {method.freeTier ? "Free" : "Pro"}
                    </Badge>
                  </dd>
                </div>
              </dl>
              <Link
                href={method.route}
                className={cn(buttonVariants({ variant: "accent" }), "mt-6 w-full")}
              >
                {method.freeTier ? "Use this method free" : "Open the module"}
              </Link>
            </div>
          </aside>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
