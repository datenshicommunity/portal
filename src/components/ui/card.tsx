import React from "react";

interface CardProps {
  title: string;
  date: Date;
  description?: string;
  tags?: string[];
  contained?: boolean;
}

const Card: React.FC<CardProps> = ({
  title,
  date,
  description = "",
  tags = [],
  contained = false,
}) => {
  return (
    <div
      className={`w-full flex flex-col rounded-2xl ${contained ? "p-4 bg-[#1E1E1E]" : ""}`}
    >
      <div className="aspect-video bg-gray-500 w-full rounded-lg" />
      <div className="p-4 flex flex-col gap-4">
        <h4 className="text-h4 font-bold">{title}</h4>
        <p className="text-text-sm">
          {date.toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>
        <p className="text-sm">{description}</p>
        <div className="flex gap-2 flex-wrap">
          {tags.map((tag) => (
            <div
              key={tag}
              className="text-white/80 hover:text-white px-4 py-1 text-sm font-bold rounded-full border-2 border-white hover:bg-primary-500 cursor-pointer transition-colors"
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
