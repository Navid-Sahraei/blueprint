"use client";

import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { activateModule } from "@/lib/modules/active-store";
import type { Method } from "@/lib/methods";

export function NotYetActiveBand({
  methods,
  showHeading = true,
}: {
  methods: Method[];
  showHeading?: boolean;
}) {
  if (methods.length === 0) return null;

  return (
    <section>
      {showHeading && (
        <>
          <h2 className="label-technical mb-3">Not yet active</h2>
          <p className="prose-serif mb-4 max-w-2xl text-[0.9375rem] text-moss">
            The rest of the system, waiting. Activate a method when
            you&rsquo;re ready to run it — nothing here affects the two bands
            above until you do.
          </p>
        </>
      )}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {methods.map((method) => (
          /* Courses not yet laid: recessed into the ground rather than raised. */
          <div
            key={method.slug}
            className="flex flex-col rounded-lg bg-field-deep/70 p-5 transition-colors hover:bg-field-deep"
          >
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-semibold leading-snug text-ink">
                {method.name}
              </h3>
              <Badge
                variant={method.freeTier ? "accent" : "quiet"}
                className="mt-0.5 shrink-0"
              >
                {method.freeTier ? "Free" : "Pro"}
              </Badge>
            </div>
            <p className="mt-2 flex-1 text-sm leading-snug text-moss">
              {method.tagline}
            </p>
            <div className="mt-5 flex items-center justify-between gap-2">
              <Link
                href={`/methods/${method.slug}`}
                className="text-sm text-moss underline-offset-4 hover:text-ink hover:underline"
              >
                About
              </Link>
              <Button size="sm" onClick={() => activateModule(method.slug)}>
                Activate
              </Button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
