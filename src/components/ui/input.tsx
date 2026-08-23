import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Fields are wells, not boxes: cards are raised mass, inputs are recessed
 * into them. No border — the recess does the work.
 */
const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, type, ...props }, ref) => (
    <input
      type={type}
      className={cn(
        "flex h-10 w-full rounded-sm bg-[rgba(24,35,27,0.06)] px-3 py-2 text-sm text-ink transition-colors hover:bg-[rgba(24,35,27,0.09)] focus-visible:bg-[rgba(24,35,27,0.09)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      ref={ref}
      {...props}
    />
  ),
);
Input.displayName = "Input";

export { Input };
