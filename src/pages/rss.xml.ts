import rss, { type RSSFeedItem } from "@astrojs/rss";
import { getCollection } from "astro:content";
import type { APIContext } from "astro";
import { kUrlBase, kSiteTitle, kSiteDescription, kEnableArchive } from "$consts";

export async function GET(context: APIContext) {
  if (!context.site) {
    throw new Error("No site URL found");
  }

  // Exclude unfinished drafts so links like cyd-gameboy never 404 in RSS readers.
  const blogPosts = (await getCollection("blog"))
    .filter((item) => !item.data.draft)
    .map(
      (item): RSSFeedItem => ({
        title: item.data.title,
        description: item.data.description,
        pubDate: item.data.date,
        categories: item.data.tags,
        link: `${kUrlBase}/article/${item.id}/`,
      })
    );

  const archiveItems = kEnableArchive
    ? (await getCollection("archive")).map(
        (item): RSSFeedItem => ({
          title: item.data.title,
          description: item.data.description,
          pubDate: item.data.date,
          categories: item.data.tags,
          link: `${kUrlBase}/archive/${item.id}.pdf`,
        })
      )
    : [];

  return rss({
    title: kSiteTitle,
    description: kSiteDescription,
    site: context.site,
    items: [...blogPosts, ...archiveItems].sort(
      (a, b) => (b.pubDate?.valueOf() ?? 0) - (a.pubDate?.valueOf() ?? 0)
    ),
  });
}
