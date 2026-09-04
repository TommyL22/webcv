import { glob } from "astro/loaders";
import { defineCollection, z } from "astro:content";

const portfolio = defineCollection({
  // Load Markdown and MDX files in the `src/content/portfolio/` directory.
  loader: glob({ base: "./src/content/portfolio", pattern: "**/*.{md,mdx}" }),
  // Type-check frontmatter using a schema
  schema: z.object({
    title: z.string(),
    description: z.string(),
    // Transform string to Date object
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    heroImage: z.string().optional(),
    // Optional, so nothing existing breaks.
    tags: z.array(z.string()).optional(),
    kind: z.enum(["tool", "site", "game", "doc", "app"]).optional(),
    // `contain` letterboxes art that isn't 2:1 instead of stretching it.
    heroFit: z.enum(["cover", "contain"]).default("cover"),
  }),
});

export const collections = { portfolio };
