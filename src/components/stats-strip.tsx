import { CountUp } from "@/components/reactbits/count-up";

/**
 * By-the-numbers strip. Four honest facts, each in its own palette colour —
 * this is where the fuller colour range first shows up on the page, and the
 * CountUp gives it life on scroll.
 */
const STATS: Array<{
  to: number;
  suffix?: string;
  prefix?: string;
  label: string;
  color: string;
}> = [
  { to: 11, label: "methods, five layers", color: "text-l1" },
  { to: 40, suffix: "+", label: "sources cited", color: "text-l3" },
  { to: 1, label: "free module, forever", color: "text-l4" },
  { to: 0, prefix: "$", label: "until you upgrade", color: "text-l2" },
];

export function StatsStrip() {
  return (
    <dl className="grid grid-cols-2 gap-4 md:grid-cols-4">
      {STATS.map((s) => (
        <div key={s.label} className="slab px-5 py-6">
          <dt className="sr-only">{s.label}</dt>
          <dd>
            <span
              className={`display tabular block text-[clamp(2.25rem,5vw,3rem)] leading-none ${s.color}`}
            >
              <CountUp to={s.to} prefix={s.prefix} suffix={s.suffix} />
            </span>
            <span className="mt-2 block text-sm leading-snug text-taupe">
              {s.label}
            </span>
          </dd>
        </div>
      ))}
    </dl>
  );
}
