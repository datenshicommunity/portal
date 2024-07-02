import { type VariantProps, cva } from "class-variance-authority";
import * as React from "react";

import { cn } from "@/lib/uiUtils";
import { Slot } from "@radix-ui/react-slot";

const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-xl font-bold transition-colors disabled:opacity-50 disabled:pointer-events-none",
  {
    variants: {
      variant: {
        default:
          "bg-primary-500 text-neutral-light hover:bg-secondary-400 active:bg-primary-400 disabled:bg-neutral-mid",
        outline:
          "border border-primary-50 text-neutral-light hover:bg-primary-50 hover:text-primary-500 disabled:border-neutral-mid disabled:text-neutral-mid",
        ghost:
          "text-neutral-light hover:text-primary-200 disabled:text-neutral-mid",
      },
      size: {
        default: "py-2 px-5 rounded-xl text-b3",
        sm: "py-1.5 px-4 rounded-xl text-b3",
        lg: "py-4 px-10 rounded-[20px] text-b2",
        icon: "h-10 w-10 rounded-xl",
        smIcon: "h-8 w-8 rounded-xl",
        lgIcon: "h-14 w-14 rounded-[20px]",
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
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
