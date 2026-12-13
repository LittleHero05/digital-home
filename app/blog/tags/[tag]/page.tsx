import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { InnerNav } from "@/components/InnerNav";
import { PostList } from "@/components/PostList";
import { Spread } from "@/components/Spread";
import { posts } from "@/content/blog";
import { sortPosts, tagCounts, tagSlug } from "@/lib/blog";

type TagPageProps = { params: Promise<{ tag: string }> };

// A page exists for every tag that a post uses, and no others.
export const dynamicParams = false;

export function generateStaticParams() {
  return tagCounts(posts).map(({ slug }) => ({ tag: slug }));
}

function findTag(slug: string) {
  return tagCounts(posts).find((item) => item.slug === slug);
}

export async function generateMetadata({ params }: TagPageProps): Promise<Metadata> {
  const found = findTag((await params).tag);
  return found ? { title: `${found.tag} · Blog · Digital Home` } : {};
}

export default async function TagPage({ params }: TagPageProps) {
  const { tag: slug } = await params;
  const found = findTag(slug);
  if (!found) notFound();
  const tagged = sortPosts(posts).filter((post) => post.tags.some((tag) => tagSlug(tag) === slug));

  return (
    <>
      <InnerNav path={["blog", "tags", slug]} />
      <Spread
        className="spread-blog"
        left={
          <>
            <p className="page-eyebrow">posts tagged</p>
            <h1 className="page-title">{found.tag}</h1>
            <p className="page-blurb">
              {found.count} {found.count === 1 ? "post" : "posts"}
            </p>
            <p className="post-back">
              <Link href="/blog/tags">← all tags</Link>
            </p>
          </>
        }
        right={<PostList posts={tagged} />}
      />
    </>
  );
}
