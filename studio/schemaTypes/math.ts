import type { ObjectDefinition } from "sanity";

// A LaTeX formula shown on its own line, rendered with KaTeX. Inside a table cell, write $...$ instead.
export const math: ObjectDefinition = {
  name: "math",
  title: "Formula",
  type: "object",
  fields: [
    {
      name: "tex",
      title: "LaTeX",
      type: "text",
      rows: 4,
      description: "KaTeX syntax, without the surrounding $ signs.",
      validation: (rule) => rule.required(),
    },
  ],
  preview: {
    select: { title: "tex" },
    prepare: ({ title }: Record<string, any>) => ({ title, subtitle: "Formula" }),
  },
};
