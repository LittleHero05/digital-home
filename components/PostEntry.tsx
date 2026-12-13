import Link from "next/link";
import { PostMeta } from "@/components/PostMeta";
import type { Post } from "@/lib/blog";

// One post shown in full: the title, a line with the date and tags, then the post itself.
export function PostEntry({ post }: { post: Post }) {
  const { Body } = post;
  return (
    <article className="post-entry">
      <h2 className="post-entry-title">
        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
      </h2>
      <PostMeta post={post} />
      <div className="post-body">
        <Body />
      </div>
    </article>
  );
}
