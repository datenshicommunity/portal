import { type VariantProps, cva } from "class-variance-authority";
import * as React from "react";

import { cn } from "@/lib/uiUtils";
import Image from "next/image";

const loadingVariants = cva("inline-block animate-bouncyy origin-bottom", {
  variants: {
    variant: {
      default: "",
      ghost:
        "text-neutral-light hover:text-primary-200 disabled:text-neutral-mid",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof loadingVariants> {
  as?: React.ElementType<any>;
}

const Loading = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, as, ...props }, ref) => {
    const Comp = as || "div";
    return (
      <Comp
        className={cn(loadingVariants({ variant, className }))}
        ref={ref}
        {...props}
      >
        <p className="absolute left-5 -top-5 font-bold">待って!</p>
        <Image
          src="/static/images/yohane-load.webp"
          alt="loading"
          width={200}
          height={200}
        />
      </Comp>
    );
  },
);
Loading.displayName = "Loading";

export { Loading, loadingVariants };
