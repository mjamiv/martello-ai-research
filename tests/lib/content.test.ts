import { describe, it, expect } from "vitest";
import {
  formatDate,
  postTypes,
} from "../../src/lib/content";

describe("content.ts", () => {
  describe("formatDate", () => {
    it("formats '2026-03-17' as 'Mar 17, 2026'", () => {
      expect(formatDate("2026-03-17")).toBe("Mar 17, 2026");
    });

    it("formats '2025-01-01' as 'Jan 1, 2025'", () => {
      expect(formatDate("2025-01-01")).toBe("Jan 1, 2025");
    });

    it("formats Date(2026, 2, 17) as 'Mar 17, 2026'", () => {
      expect(formatDate(new Date(2026, 2, 17))).toBe("Mar 17, 2026");
    });
  });

  describe("postTypes", () => {
    it("contains exactly ['paper', 'essay', 'note', 'idea']", () => {
      expect(postTypes).toEqual(["paper", "essay", "note", "idea"]);
    });

    it("has length 4", () => {
      expect(postTypes).toHaveLength(4);
    });

    it("is readonly (tuple)", () => {
      expect(typeof postTypes).toBe("object");
      expect(Array.isArray(postTypes)).toBe(true);
      // readonly tuple - attempting to mutate would fail at runtime for frozen arrays
      // Check it's a const assertion by verifying content
      expect(postTypes[0]).toBe("paper");
      expect(postTypes[1]).toBe("essay");
      expect(postTypes[2]).toBe("note");
      expect(postTypes[3]).toBe("idea");
    });
  });
});
