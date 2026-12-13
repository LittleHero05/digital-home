import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlogSidebar } from "@/components/BlogSidebar";
import { InnerNav } from "@/components/InnerNav";
import { PostMeta } from "@/components/PostMeta";
import { Spread } from "@/components/Spread";
import { posts } from "@/content/blog";

type PostPageProps = { params: Promise<{ slug: string }> };

// Only the posts listed in content/blog.ts exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((item) => item.slug === slug);
  return post ? { title: `${post.title} · Digital Home`, description: post.summary } : {};
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = posts.find((item) => item.slug === slug);
  if (!post) notFound();
  const { Body } = post;

  return (
    <>
      <InnerNav path={["blog", slug]} />
      <Spread
        className="spread-blog spread-post"
        left={
          <>
            <p className="page-eyebrow">from the blog</p>
            <p className="post-back">
              <Link href="/blog">← all posts</Link>
            </p>
            <BlogSidebar />
          </>
        }
        right={
          <article>
            <h1 className="post-page-title">{post.title}</h1>
            <PostMeta post={post} />
            <div className="post-body">
              <Body />
            </div>
          </article>
        }
      />
    </>
  );
}
