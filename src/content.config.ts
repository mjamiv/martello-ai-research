import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const posts = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/posts" }),
  schema: z.object({
    title: z.string().min(1),
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Date must be YYYY-MM-DD format"),
    summary: z.string().min(1),
    type: z.enum(["paper", "essay", "note", "idea"]),
    tags: z.array(z.string().min(1)).default([]),
    draft: z.boolean().default(false),
    slug: z.string().min(1),
  }),
});

export const collections = { posts };
