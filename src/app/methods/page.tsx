import type { Metadata } from "next";
import Link from "next/link";

import { CtaBand } from "@/components/cta-band";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Badge } from "@/components/ui/badge";
import { LAYERS, methodsByLayer } from "@/lib/methods";

export const metadata: Metadata = {
  title: "Methods & sources",
  description:
    "The eleven methods inside Blueprint, organized in five layers — each with the research and practitioner sources behind it, cited by author, year, and publication.",
};

export default function MethodsPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <div className="blueprint-grid">
          <div className="mx-auto max-w-6xl px-4 pb-12 pt-12 sm:px-6 sm:pt-16">
            <p className="label-technical mb-5">Methods &amp; sources</p>
            <h1 className="display max-w-[15ch] text-[clamp(2.25rem,6vw,4.25rem)] text-ink">
              Eleven methods. Every one shows its work.
            </h1>
            <p className="prose-serif mt-6 max-w-2xl text-[1.0625rem] text-moss">
              Blueprint separates two kinds of grounding and labels them
              honestly: peer-reviewed research, cited by author, year, and
              journal — and practitioner frameworks from named books, which are
              valuable but are not studies. Where popular claims outrun the
              evidence, the method page says so.
            </p>
          </div>
        </div>

        <div className="mx-auto max-w-6xl space-y-4 px-4 pb-8 sm:px-6">
          {LAYERS.map((layer) => (
            <section
              key={layer.id}
              className="slab relative overflow-hidden p-6 sm:p-7"
            >
              <span
                aria-hidden
                className={`absolute inset-y-0 left-0 w-1.5 bg-l${layer.id}`}
              />
              <div className="flex items-start gap-4 pl-3 sm:gap-5">
                <span
                  aria-hidden
                  className={`stack-numeral shrink-0 text-[2.875rem] text-l${layer.id}`}
                >
                  {String(layer.id).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <p className={`label-technical text-l${layer.id}`}>
                    {layer.name}
                  </p>
                  <h2 className="display-sm mt-1 text-xl text-ink">
                    {layer.question}
                  </h2>
                </div>
              </div>

              <ul className="mt-6 grid gap-3 pl-3 sm:grid-cols-2 lg:grid-cols-3">
                {methodsByLayer(layer.id).map((method) => (
                  <li key={method.slug}>
                    <Link
                      href={`/methods/${method.slug}`}
                      className={`flex h-full flex-col rounded-md p-4 transition-colors bg-l${layer.id}-tint`}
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
                      <span className="measure mt-auto pt-4 text-xs text-moss-faint">
                        {method.sources.length} source
                        {method.sources.length === 1 ? "" : "s"} cited
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <div className="pt-8">
          <CtaBand />
        </div>
        <div className="pb-4" />
      </main>
      <SiteFooter />
    </>
  );
}
