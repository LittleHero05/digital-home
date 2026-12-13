import type { Metadata } from "next";
import Link from "next/link";
import { InnerNav } from "@/components/InnerNav";
import { PostList } from "@/components/PostList";
import { Spread } from "@/components/Spread";
import { posts } from "@/content/blog";
import { postsByYear } from "@/lib/blog";

export const metadata: Metadata = {
  title: "All posts · Blog · Digital Home",
  description: "Every post on the blog, by year.",
};

export default function BlogArchivePage() {
  const years = postsByYear(posts);

  return (
    <>
      <InnerNav path={["blog", "archive"]} />
      <Spread
        className="spread-blog"
        left={
          <>
            <p className="page-eyebrow">every post, by year</p>
            <h1 className="page-title">All posts</h1>
            <ul className="blog-years">
              {years.map(({ year, posts: list }) => (
                <li key={year}>
                  <a href={`#${year}`}>
                    {year} <span className="blog-count">({list.length})</span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="post-back">
              <Link href="/blog">← latest posts</Link>
            </p>
          </>
        }
        right={
          <div className="blog-year-list">
            {years.map(({ year, posts: list }) => (
              <section key={year} id={year} aria-labelledby={`year-${year}`}>
                <h2 id={`year-${year}`} className="blog-year">
                  {year}
                </h2>
                <PostList posts={list} />
              </section>
            ))}
          </div>
        }
      />
    </>
  );
}
