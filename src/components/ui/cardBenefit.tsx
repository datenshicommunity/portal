import React from "react";

const CardBenefit = ({
  icon,
  title,
  text,
  points,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
  points: string[];
}) => (
  <div className="flex flex-col gap-4 rounded-2xl bg-card border border-secondary-300/20 p-6 md:p-8 transition-colors hover:border-secondary-300/60">
    <span className="grid place-items-center size-14 rounded-xl bg-primary-500 text-primary-50">{icon}</span>
    <div className="flex flex-col gap-1">
      <h3 className="text-h4 font-bold">{title}</h3>
      <p className="text-b2 text-primary-50/70">{text}</p>
    </div>
    <ul className="flex flex-col gap-2 border-t border-white/10 pt-4 text-b2 list-disc pl-4 marker:text-secondary-300">
      {points.map((point) => (
        <li key={point}>{point}</li>
      ))}
    </ul>
  </div>
);

export default CardBenefit;
