import rss from "@astrojs/rss";
import { getPublishedPosts } from "../lib/content";
import { siteDescription, siteTitle, siteUrl } from "../lib/site";

function toPubDate(date) {
  return date instanceof Date ? date : new Date(`${date}T00:00:00`);
}

export async function GET(context) {
  const posts = await getPublishedPosts();

  return rss({
    title: siteTitle,
    description: siteDescription,
    site: context.site ?? siteUrl,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.summary,
      pubDate: toPubDate(post.data.date),
      link: `/posts/${post.data.slug}/`,
    })),
  });
}
