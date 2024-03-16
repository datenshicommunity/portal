import React from "react";

interface CardProps {
  title: string;
  date: Date;
  description?: string;
  tags?: string[];
  contained?: boolean;
  type?: string;
}

const Card: React.FC<CardProps> = ({
  title,
  date,
  description = "",
  tags = [],
  type = "",
  contained = false,
}) => {
  return (
    <div
      className={`w-full flex flex-col hover:bg-[#2E2E2E] cursor-pointer transition-colors rounded-2xl p-4 ${contained ? "bg-[#1E1E1E]" : ""}`}
    >
      <div className="aspect-video bg-gray-500 w-full rounded-lg" />
      <div className="p-4 flex flex-col gap-4">
        <h4 className="text-h4 font-bold">{title}</h4>
        <div className="flex flex-row gap-2">
          <p className="text-b3">
            {date.toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
          <p className="text-b3 text-primary-200 uppercase">{type}</p>
        </div>
        <p className="text-b2">{description}</p>
        <div className="flex gap-2 flex-wrap">
          {tags.map((tag) => (
            <div
              key={tag}
              className="text-white/80 hover:text-white px-4 py-1 text-b3 font-bold rounded-full border-2 border-white hover:bg-primary-500 cursor-pointer transition-colors"
            >
              #{tag}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Card;
