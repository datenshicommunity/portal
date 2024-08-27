import React from "react";

const CardBenefit = ({ children }: { children?: React.ReactNode }) => {
  return (
    <div className="relative overflow-hidden p-6 gap-4 rounded-2xl flex flex-col items-center border border-secondary-300/50 bg-primary-500 bg-[radial-gradient(circle_at_top,var(--tw-gradient-stops))] to-primary-300/40 from-primary-500/20 transition-all group">
      <span className="absolute pointer-events-none -top-1/2 -left-1/2 group-hover:left-[150%] group-hover:transition-all group-hover:duration-1000 group-hover:delay-500 w-10 h-[200%] rotate-[30deg] bg-white blur-3xl mix-blend-overlay" />
      {children}
    </div>
  );
};
export default CardBenefit;
