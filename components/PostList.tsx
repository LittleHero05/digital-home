import Link from "next/link";
import { PostMeta } from "@/components/PostMeta";
import type { Post } from "@/lib/blog";

// A short list of posts: title, date and tags, then the summary. No body.
export function PostList({ posts }: { posts: Post[] }) {
  return (
    <ul className="post-index">
      {posts.map((post) => (
        <li key={post.slug}>
          <Link className="post-index-title" href={`/blog/${post.slug}`}>
            {post.title}
          </Link>
          <PostMeta post={post} />
          {post.summary && <p className="post-index-summary">{post.summary}</p>}
        </li>
      ))}
    </ul>
  );
}
