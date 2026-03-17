/**
 * Mock for astro:content - used when running tests outside Astro.
 * getCollection returns empty array since we only test formatDate and postTypes.
 */
export async function getCollection() {
  return [];
}
