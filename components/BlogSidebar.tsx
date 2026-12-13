import Link from "next/link";
import { posts } from "@/content/blog";
import { postsByYear, sortPosts, tagCounts } from "@/lib/blog";

const RECENT = 5;

// The blog's margin: recent posts, tags and the archive by year.
export function BlogSidebar() {
  const recent = sortPosts(posts).slice(0, RECENT);
  const tags = tagCounts(posts);
  const years = postsByYear(posts);

  return (
    <nav className="blog-sidebar" aria-label="Blog">
      <section>
        <h2 className="blog-sidebar-title">recent posts</h2>
        <ul>
          {recent.map((post) => (
            <li key={post.slug}>
              <Link href={`/blog/${post.slug}`}>{post.title}</Link>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2 className="blog-sidebar-title">
          <Link href="/blog/tags">tags</Link>
        </h2>
        <ul className="blog-sidebar-tags">
          {tags.map(({ tag, slug, count }) => (
            <li key={slug}>
              <Link href={`/blog/tags/${slug}`}>
                {tag} <span className="blog-count">({count})</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2 className="blog-sidebar-title">
          <Link href="/blog/archive">archive</Link>
        </h2>
        <ul>
          {years.map(({ year, posts: list }) => (
            <li key={year}>
              <Link href={`/blog/archive#${year}`}>
                {year} <span className="blog-count">({list.length})</span>
              </Link>
            </li>
          ))}
          <li>
            <Link href="/blog/archive">all</Link>
          </li>
        </ul>
      </section>
    </nav>
  );
}
