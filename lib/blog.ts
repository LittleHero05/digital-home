import type { ComponentType } from "react";

export type PostMeta = {
  title: string;
  date: string; // YYYY-MM-DD
  tags: string[];
  summary?: string;
  // Sample posts get a "sample" label so they're easy to spot and remove.
  sample?: boolean;
};

export type Post = PostMeta & {
  slug: string;
  Body: ComponentType;
};

type PostModule = { default: ComponentType; meta?: Partial<PostMeta> };

// Turns an imported .mdx file into a post, and fails the build if its `meta` is missing a field.
export function definePost(slug: string, mdxModule: unknown): Post {
  const { default: Body, meta } = mdxModule as PostModule;
  if (!meta?.title || !meta.date || !Array.isArray(meta.tags)) {
    throw new Error(`content/posts/${slug}.mdx needs \`export const meta = { title, date, tags }\``);
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(meta.date)) {
    throw new Error(`content/posts/${slug}.mdx: date should look like 2026-12-31`);
  }
  return {
    slug,
    Body,
    title: meta.title,
    date: meta.date,
    tags: meta.tags.map((tag) => tag.trim().toLowerCase()).filter(Boolean),
    summary: meta.summary,
    sample: Boolean(meta.sample),
  };
}

// "Reading Log" -> "reading-log", used in /blog/tags/<tag>.
export function tagSlug(tag: string) {
  return tag
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function sortPosts(posts: Post[]) {
  return [...posts].sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
}

export type TagCount = { tag: string; slug: string; count: number };

// Every tag in use with how many posts have it, most used first.
export function tagCounts(posts: Post[]): TagCount[] {
  const counts = new Map<string, number>();
  for (const post of posts) for (const tag of post.tags) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  return [...counts]
    .map(([tag, count]) => ({ tag, slug: tagSlug(tag), count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}

export function postsByYear(posts: Post[]) {
  const years = new Map<string, Post[]>();
  for (const post of sortPosts(posts)) {
    const year = post.date.slice(0, 4);
    years.set(year, [...(years.get(year) ?? []), post]);
  }
  return [...years].map(([year, list]) => ({ year, posts: list }));
}
