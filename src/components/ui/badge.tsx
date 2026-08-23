import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-2.5 py-0.5 text-[0.6875rem] font-bold uppercase tracking-[0.09em] [font-stretch:88%] transition-colors",
  {
    variants: {
      variant: {
        default: "bg-oxblood text-primary-foreground",
        secondary: "bg-secondary text-secondary-foreground",
        outline: "bg-paper-deep text-taupe",
        quiet:
          "bg-transparent text-taupe shadow-[inset_0_0_0_1.5px_rgba(36,27,28,0.2)]",
        accent: "bg-accent text-accent-foreground",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
