import { describe, it, expect } from "vitest";
import { siteTitle, siteDescription, siteUrl, withBase } from "../../src/lib/site";

describe("site.ts", () => {
  describe("siteTitle", () => {
    it("equals 'M. Martello'", () => {
      expect(siteTitle).toBe("M. Martello");
    });
  });

  describe("siteDescription", () => {
    it("is defined and non-empty", () => {
      expect(siteDescription).toBeDefined();
      expect(siteDescription.length).toBeGreaterThan(0);
    });
  });

  describe("siteUrl", () => {
    it("contains 'martello-ai-research'", () => {
      expect(siteUrl).toContain("martello-ai-research");
    });
  });

  describe("withBase", () => {
    it("returns the base URL for empty string", () => {
      expect(withBase("")).toBe("/martello-ai-research/");
    });

    it("returns base + 'about' for 'about'", () => {
      expect(withBase("about")).toBe("/martello-ai-research/about");
    });

    it("strips leading slash and returns base + 'about' for '/about'", () => {
      expect(withBase("/about")).toBe("/martello-ai-research/about");
    });

    it("returns base + 'posts/my-post' for 'posts/my-post'", () => {
      expect(withBase("posts/my-post")).toBe(
        "/martello-ai-research/posts/my-post",
      );
    });
  });
});
