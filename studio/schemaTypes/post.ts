import type { DocumentDefinition } from "sanity";

export const post: DocumentDefinition = {
  name: "post",
  title: "Post",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Title",
      type: "string",
      validation: (rule) => rule.required().max(120),
    },
    {
      name: "slug",
      title: "Slug",
      type: "slug",
      description: "The address: datenshi.pw/blog/<slug>. Do not change it after publishing.",
      options: { source: "title", maxLength: 96 },
      validation: (rule) => rule.required(),
    },
    {
      name: "publishedAt",
      title: "Published at",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
      validation: (rule) => rule.required(),
    },
    {
      name: "description",
      title: "Description",
      type: "text",
      rows: 3,
      description: "Shown in search results and link previews. Aim for 120 to 160 characters.",
      validation: (rule) => rule.required().max(300),
    },
    {
      name: "cover",
      title: "Cover image",
      type: "image",
      options: { hotspot: true },
      fields: [{ name: "alt", title: "Alt text", type: "string" }],
      validation: (rule) => rule.required(),
    },
    { name: "author", title: "Author", type: "string", validation: (rule) => rule.required() },
    {
      name: "tags",
      title: "Tags",
      type: "array",
      of: [{ type: "string" }],
      options: { layout: "tags" },
      validation: (rule) => rule.required().min(1),
    },
    {
      name: "language",
      title: "Language",
      type: "string",
      options: {
        list: [
          { title: "Bahasa Indonesia", value: "id" },
          { title: "English", value: "en" },
        ],
        layout: "radio",
      },
      initialValue: "id",
      validation: (rule) => rule.required(),
    },
    { name: "body", title: "Body", type: "blockContent", validation: (rule) => rule.required() },
    {
      name: "forumThreadId",
      title: "Forum thread id",
      type: "number",
      readOnly: true,
      description: "Set automatically once the announcement thread exists on osu.datenshi.pw.",
    },
  ],
  orderings: [
    {
      title: "Newest first",
      name: "publishedDesc",
      by: [{ field: "publishedAt", direction: "desc" }],
    },
  ],
  preview: {
    select: { title: "title", date: "publishedAt", language: "language", media: "cover" },
    prepare: ({ title, date, language, media }: Record<string, any>) => ({
      title,
      media,
      subtitle: [
        date
          ? new Date(date).toLocaleDateString("id-ID", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })
          : "No date",
        language?.toUpperCase(),
      ]
        .filter(Boolean)
        .join(" · "),
    }),
  },
};
