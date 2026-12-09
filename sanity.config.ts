import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { heroBanner } from "./sanity/schemas/heroBanner";
import { product } from "./sanity/schemas/product";

const projectId = process.env.SANITY_STUDIO_PROJECT_ID?.trim();
const dataset = process.env.SANITY_STUDIO_DATASET?.trim();

if (!projectId || !dataset) {
  throw new Error(
    "Sanity Studio needs SANITY_STUDIO_PROJECT_ID and SANITY_STUDIO_DATASET. " +
      "Create a Sanity project and dataset, then set both values in your local .env file. " +
      "See the Sanity setup section in README.md.",
  );
}

export default defineConfig({
  name: "default",
  title: "2Audi Digital Printing",
  projectId,
  dataset,
  plugins: [structureTool()],
  schema: {
    types: [product, heroBanner],
  },
});
