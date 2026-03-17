import rss from "@astrojs/rss";
import { getPublishedPosts, parsePostDate } from "../lib/content";
import { siteDescription, siteTitle, siteUrl } from "../lib/site";

export async function GET(context) {
  const posts = await getPublishedPosts();

  return rss({
    title: siteTitle,
    description: siteDescription,
    site: context.site ?? siteUrl,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.summary,
      pubDate: parsePostDate(post.data.date),
      link: `/posts/${post.data.slug}/`,
    })),
  });
}
