import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

/**
 * Buttons are small masses, not outlined boxes. `accent` is hi-vis marking
 * yellow under near-black type — the palette's only loud note, so it marks
 * exactly one action per screen.
 */
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-sm font-medium transition-[background-color,color,transform] active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-40 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-oxblood text-primary-foreground hover:bg-oxblood-lift",
        accent: "bg-accent text-accent-foreground hover:bg-raspberry-deep",
        outline:
          "bg-transparent text-ink shadow-[inset_0_0_0_1.5px_rgba(36,27,28,0.26)] hover:bg-secondary",
        ghost: "text-ink hover:bg-secondary",
        link: "text-accent underline underline-offset-4 decoration-[1.5px] decoration-raspberry-bright hover:decoration-accent",
        destructive: "bg-destructive text-destructive-foreground hover:opacity-90",
      },
      size: {
        default: "h-10 px-5 text-sm",
        sm: "h-8 px-3 text-[0.8125rem]",
        lg: "h-12 px-7 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      className={cn(buttonVariants({ variant, size, className }))}
      ref={ref}
      {...props}
    />
  ),
);
Button.displayName = "Button";

export { Button, buttonVariants };
