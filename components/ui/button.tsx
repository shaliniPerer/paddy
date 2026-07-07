import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "focus-ring inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-none px-5 py-3 text-sm font-semibold transition duration-300 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-forest-900 text-sand-50 shadow-soft hover:bg-forest-800 hover:shadow-luxury",
        gold:
          "bg-gold-600 text-forest-950 shadow-soft hover:bg-gold-500 hover:shadow-luxury",
        outline:
          "border border-forest-900/25 bg-transparent text-forest-950 hover:border-forest-900 hover:bg-forest-900 hover:text-sand-50",
        ghost:
          "text-forest-900 hover:bg-forest-900/8"
      },
      size: {
        sm: "min-h-9 px-4 py-2 text-xs",
        md: "min-h-11 px-5 py-3",
        lg: "min-h-12 px-7 py-3.5"
      }
    },
    defaultVariants: {
      variant: "primary",
      size: "md"
    }
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
