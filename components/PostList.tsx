import Link from "next/link";
import { PostMeta } from "@/components/PostMeta";
import type { Post } from "@/lib/blog";

// A short list of posts: date and tags, title and summary, no body.
export function PostList({ posts }: { posts: Post[] }) {
  return (
    <ul className="post-index">
      {posts.map((post) => (
        <li key={post.slug}>
          <PostMeta post={post} />
          <Link className="post-index-title" href={`/blog/${post.slug}`}>
            {post.title}
          </Link>
          {post.summary && <p className="post-index-summary">{post.summary}</p>}
        </li>
      ))}
    </ul>
  );
}
