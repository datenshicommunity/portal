import React from "react";
import { cn } from "@/lib/uiUtils";

/** Two gold rails down the left of a page, like on the home page of osu.datenshi.pw. From `md` up. */
export function Ladder({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("relative", className)}>
      <span aria-hidden className="absolute inset-y-0 left-0 hidden w-px bg-halo/30 md:block" />
      <span aria-hidden className="absolute inset-y-0 left-10 hidden w-px bg-halo/30 md:block" />
      {children}
    </div>
  );
}

/** A section that hangs a rung off the rails. */
export function Rung({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <section className={cn("relative md:pl-20", className)}>
      <span aria-hidden className="absolute left-0 top-5 hidden h-px w-10 bg-halo/70 md:block" />
      {children}
    </section>
  );
}
