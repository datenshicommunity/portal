import { defineCliConfig } from "sanity/cli";

export default defineCliConfig({
  api: {
    projectId: process.env.SANITY_STUDIO_PROJECT_ID,
    dataset: process.env.SANITY_STUDIO_DATASET || "production",
  },
  // Hosted at https://datenshi.sanity.studio
  deployment: { appId: "te0qkcn6gsdi4fk11bw59uak" },
});
