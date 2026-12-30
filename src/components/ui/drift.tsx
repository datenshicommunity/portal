import React, { useEffect, useRef } from "react";
import { subscribeInView } from "@/lib/scene";

/** Moves its content a little against the scroll, so things that overlap get depth. */
export default function Drift({ by, className, children }: { by: number; className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const outer = ref.current!;
    const inner = outer.firstElementChild as HTMLElement;
    return subscribeInView(outer, ({ still }) => {
      if (still) {
        inner.style.transform = "";
        return;
      }
      const box = outer.getBoundingClientRect();
      const way = (box.top + box.height / 2) / window.innerHeight - 0.5;
      inner.style.transform = `translate3d(0,${way * by}px,0)`;
    });
  }, [by]);

  return (
    <div ref={ref} className={className}>
      <div>{children}</div>
    </div>
  );
}
