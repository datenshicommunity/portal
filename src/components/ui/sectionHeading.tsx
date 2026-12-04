import React from "react";

const SectionHeading = ({ title, subtitle }: { title: string; subtitle?: string }) => (
  <div className="flex flex-col gap-3 text-center max-w-2xl mx-auto">
    <h2 className="text-h3 md:text-h2 font-bold leading-tight text-balance">{title}</h2>
    {subtitle && <p className="text-b2 md:text-b1 text-primary-50/70">{subtitle}</p>}
  </div>
);

export default SectionHeading;
