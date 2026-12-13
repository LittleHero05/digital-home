import type { Metadata } from "next";
import Link from "next/link";
import { InnerNav } from "@/components/InnerNav";
import { Spread } from "@/components/Spread";
import { posts } from "@/content/blog";
import { tagCounts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Tags · Blog · Digital Home",
  description: "Every tag on the blog.",
};

export default function TagsPage() {
  const tags = tagCounts(posts);

  return (
    <>
      <InnerNav path={["blog", "tags"]} />
      <Spread
        className="spread-blog"
        left={
          <>
            <p className="page-eyebrow">the blog, sorted</p>
            <h1 className="page-title">Tags</h1>
            <p className="page-blurb">
              {tags.length} {tags.length === 1 ? "tag" : "tags"} across {posts.length}{" "}
              {posts.length === 1 ? "post" : "posts"}.
            </p>
            <p className="post-back">
              <Link href="/blog">← all posts</Link>
            </p>
          </>
        }
        right={
          <ul className="tag-index">
            {tags.map(({ tag, slug, count }) => (
              <li key={slug}>
                <Link className="tag-index-row" href={`/blog/tags/${slug}`}>
                  <span className="tag-index-label">{tag}</span>
                  <span className="index-leader" aria-hidden="true" />
                  <span className="tag-index-count">
                    {count} {count === 1 ? "post" : "posts"}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        }
      />
    </>
  );
}
