import Link from "next/link";
import { tagSlug, type Post } from "@/lib/blog";
import { formatNotebookDate } from "@/lib/dates";

// "Sun · 13.12.2026 ~ how-to  meta": the date and the post's tags as links.
export function PostMeta({ post }: { post: Post }) {
  return (
    <p className="post-meta">
      <time dateTime={post.date}>{formatNotebookDate(post.date)}</time>
      {post.tags.length > 0 && (
        <>
          <span aria-hidden="true"> ~ </span>
          <span className="post-tags">
            {post.tags.map((tag) => (
              <Link key={tag} href={`/blog/tags/${tagSlug(tag)}`}>
                {tag}
              </Link>
            ))}
          </span>
        </>
      )}
      {post.sample && <span className="post-sample">sample post</span>}
    </p>
  );
}
