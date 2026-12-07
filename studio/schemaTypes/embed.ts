import type { ObjectDefinition } from "sanity";

// An iframe in the post body: YouTube videos, Desmos graphs, Google Docs.
export const embed: ObjectDefinition = {
  name: "embed",
  title: "Embed",
  type: "object",
  fields: [
    {
      name: "url",
      title: "Embed URL",
      type: "url",
      description: "The iframe address, e.g. https://www.youtube.com/embed/<id>.",
      validation: (rule) => rule.required().uri({ scheme: ["https"] }),
    },
    { name: "title", title: "Title", type: "string", description: "Read by screen readers." },
  ],
  preview: { select: { title: "title", subtitle: "url" } },
};
