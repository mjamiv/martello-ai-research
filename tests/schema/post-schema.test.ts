import { describe, it, expect } from "vitest";
import { z } from "zod";

// Exact mirror of the Zod schema in src/content.config.ts
const postSchema = z.object({
  title: z.string().min(1),
  date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Date must be YYYY-MM-DD format"),
  summary: z.string().min(1),
  type: z.enum(["paper", "essay", "note", "idea"]),
  tags: z.array(z.string().min(1)).default([]),
  draft: z.boolean().default(false),
  slug: z.string().min(1),
});

describe("post schema", () => {
  it("validates complete post data", () => {
    const valid = {
      title: "Test Post",
      date: "2026-03-17",
      summary: "A test summary",
      type: "paper" as const,
      tags: ["ai", "research"],
      draft: false,
      slug: "test-post",
    };
    const result = postSchema.safeParse(valid);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data).toEqual(valid);
    }
  });

  it("validates post with defaults (no tags, no draft) and applies defaults", () => {
    const valid = {
      title: "Minimal Post",
      date: "2026-01-01",
      summary: "Minimal summary",
      type: "note" as const,
      slug: "minimal-post",
    };
    const result = postSchema.safeParse(valid);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.tags).toEqual([]);
      expect(result.data.draft).toBe(false);
    }
  });

  it("fails when title is missing", () => {
    const invalid = {
      date: "2026-03-17",
      summary: "A test summary",
      type: "paper",
      slug: "test-post",
    };
    const result = postSchema.safeParse(invalid);
    expect(result.success).toBe(false);
  });

  it("fails when title is empty string", () => {
    const invalid = {
      title: "",
      date: "2026-03-17",
      summary: "A test summary",
      type: "paper",
      slug: "test-post",
    };
    const result = postSchema.safeParse(invalid);
    expect(result.success).toBe(false);
  });

  it("fails when date is missing", () => {
    const invalid = {
      title: "Test Post",
      summary: "A test summary",
      type: "paper",
      slug: "test-post",
    };
    const result = postSchema.safeParse(invalid);
    expect(result.success).toBe(false);
  });

  it("fails when date format is invalid", () => {
    const invalid = {
      title: "Test Post",
      date: "March 17, 2026",
      summary: "A test summary",
      type: "paper",
      slug: "test-post",
    };
    const result = postSchema.safeParse(invalid);
    expect(result.success).toBe(false);
  });

  it("fails when summary is missing", () => {
    const invalid = {
      title: "Test Post",
      date: "2026-03-17",
      type: "paper",
      slug: "test-post",
    };
    const result = postSchema.safeParse(invalid);
    expect(result.success).toBe(false);
  });

  it("fails when summary is empty string", () => {
    const invalid = {
      title: "Test Post",
      date: "2026-03-17",
      summary: "",
      type: "paper",
      slug: "test-post",
    };
    const result = postSchema.safeParse(invalid);
    expect(result.success).toBe(false);
  });

  it("fails when type is invalid (e.g. 'blog')", () => {
    const invalid = {
      title: "Test Post",
      date: "2026-03-17",
      summary: "A test summary",
      type: "blog",
      slug: "test-post",
    };
    const result = postSchema.safeParse(invalid);
    expect(result.success).toBe(false);
  });

  it("fails when tags is a string instead of array", () => {
    const invalid = {
      title: "Test Post",
      date: "2026-03-17",
      summary: "A test summary",
      type: "paper",
      tags: "ai",
      slug: "test-post",
    };
    const result = postSchema.safeParse(invalid);
    expect(result.success).toBe(false);
  });

  it("fails when tags contain empty strings", () => {
    const invalid = {
      title: "Test Post",
      date: "2026-03-17",
      summary: "A test summary",
      type: "paper",
      tags: ["ai", ""],
      slug: "test-post",
    };
    const result = postSchema.safeParse(invalid);
    expect(result.success).toBe(false);
  });

  it("fails when slug is empty string", () => {
    const invalid = {
      title: "Test Post",
      date: "2026-03-17",
      summary: "A test summary",
      type: "paper",
      slug: "",
    };
    const result = postSchema.safeParse(invalid);
    expect(result.success).toBe(false);
  });

  it("validates post with draft: true", () => {
    const valid = {
      title: "Draft Post",
      date: "2026-03-17",
      summary: "A draft summary",
      type: "essay" as const,
      draft: true,
      slug: "draft-post",
    };
    const result = postSchema.safeParse(valid);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.draft).toBe(true);
    }
  });
});
