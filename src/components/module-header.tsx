import type { ReactNode } from "react";

/**
 * Shared module header: layer label, settling title, right-aligned
 * measurement line, intro paragraph.
 */
export function ModuleHeader({
  layer,
  title,
  meta,
  children,
}: {
  layer: string;
  title: string;
  meta?: string;
  children?: ReactNode;
}) {
  return (
    <header>
      <p className="label-technical mb-2">{layer}</p>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h1 className="display draft-in text-[clamp(1.875rem,4vw,2.75rem)] text-ink">
          {title}
        </h1>
        {meta && <p className="measure text-sm text-moss">{meta}</p>}
      </div>
      {children && (
        <p className="prose-serif mt-3 max-w-2xl text-[1rem] text-moss">
          {children}
        </p>
      )}
    </header>
  );
}
