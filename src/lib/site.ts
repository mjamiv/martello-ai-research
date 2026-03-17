export const siteTitle = "M. Martello";
export const siteDescription =
  "Research papers, essays, notes, and working ideas in one stream.";
export const siteUrl = "https://mjamiv.github.io/martello-ai-research/";
const baseUrl = import.meta.env.BASE_URL;

export function withBase(path: string) {
  const normalizedBase = baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`;
  const trimmedPath = path.startsWith("/") ? path.slice(1) : path;
  return `${normalizedBase}${trimmedPath}`;
}
