import { type VariantProps, cva } from "class-variance-authority";
import * as React from "react";

import { cn } from "@/lib/uiUtils";
import { Slot } from "@radix-ui/react-slot";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-[14px] font-bold transition-colors disabled:opacity-50 disabled:pointer-events-none",
  {
    variants: {
      variant: {
        default:
          "bg-white text-[#241052] hover:bg-[#EFE6FF] active:bg-primary-100 disabled:bg-neutral-mid",
        outline:
          "bg-white/[0.07] text-neutral-light ring-1 ring-inset ring-white/25 hover:bg-white/15 disabled:text-neutral-mid",
        ghost: "text-neutral-light hover:text-primary-200 disabled:text-neutral-mid",
      },
      size: {
        default: "py-2.5 px-5 text-sm",
        sm: "py-1.5 px-4 text-[13px]",
        lg: "py-4 px-7 text-[17px] leading-6",
        icon: "h-10 w-10",
        smIcon: "h-8 w-8",
        lgIcon: "h-14 w-14",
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
      <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
