import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { table } from "@sanity/table";
import { schemaTypes } from "./schemaTypes/index.ts";

export default defineConfig({
  name: "default",
  title: "Datenshi News",
  projectId: process.env.SANITY_STUDIO_PROJECT_ID!,
  dataset: process.env.SANITY_STUDIO_DATASET || "production",
  plugins: [
    structureTool({
      // Newest posts first, which is what editors look for.
      structure: (S) =>
        S.list()
          .title("Content")
          .items([
            S.listItem()
              .title("Posts")
              .schemaType("post")
              .child(
                S.documentTypeList("post")
                  .title("Posts")
                  .defaultOrdering([{ field: "publishedAt", direction: "desc" }]),
              ),
          ]),
    }),
    table(),
    visionTool(),
  ],
  schema: { types: schemaTypes },
});
