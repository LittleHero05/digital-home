import Link from "next/link";
import { PostMeta } from "@/components/PostMeta";
import type { Post } from "@/lib/blog";

// One post shown in full: the date and tags, the title, then the post itself.
export function PostEntry({ post }: { post: Post }) {
  const { Body } = post;
  return (
    <article className="post-entry">
      <PostMeta post={post} />
      <h2 className="post-entry-title">
        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
      </h2>
      <div className="post-body">
        <Body />
      </div>
    </article>
  );
}
