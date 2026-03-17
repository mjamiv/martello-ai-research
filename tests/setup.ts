import { vi } from "vitest";

// Stub BASE_URL before any modules that use it are imported.
// Vitest 4.x no longer respects the base config for import.meta.env.BASE_URL.
vi.stubEnv("BASE_URL", "/martello-ai-research/");
