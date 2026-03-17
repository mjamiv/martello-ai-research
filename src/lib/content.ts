import { getCollection } from "astro:content";

export const postTypes = ["paper", "essay", "note", "idea"] as const;

export function parsePostDate(date: string | Date) {
  if (date instanceof Date) {
    return date;
  }

  return new Date(`${date}T00:00:00`);
}

export async function getPublishedPosts() {
  const posts = await getCollection("posts", ({ data }) => !data.draft);

  return posts.sort(
    (left, right) =>
      parsePostDate(right.data.date).getTime() -
      parsePostDate(left.data.date).getTime(),
  );
}

export async function getAllTags() {
  const posts = await getPublishedPosts();
  const tags = new Set<string>();

  for (const post of posts) {
    for (const tag of post.data.tags) {
      tags.add(tag);
    }
  }

  return [...tags].sort((left, right) => left.localeCompare(right));
}

export function formatDate(date: string | Date) {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(parsePostDate(date));
}
