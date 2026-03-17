import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const posts = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/posts" }),
  schema: z.object({
    title: z.string(),
    date: z.string(),
    summary: z.string(),
    type: z.enum(["paper", "essay", "note", "idea"]),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    slug: z.string(),
  }),
});

export const collections = { posts };
