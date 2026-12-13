import type { Metadata } from "next";
import { BlogSidebar } from "@/components/BlogSidebar";
import { ComingSoon } from "@/components/ComingSoon";
import { InnerNav } from "@/components/InnerNav";
import { PostEntry } from "@/components/PostEntry";
import { Spread } from "@/components/Spread";
import { blogBlurb, posts } from "@/content/blog";
import { sectionsReady } from "@/content/site";
import { sortPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog · Digital Home",
  description: blogBlurb,
};

// How many of the newest posts the blog page shows in full.
const LATEST = 5;

export default function BlogPage() {
  const latest = sortPosts(posts).slice(0, LATEST);
  const ready = sectionsReady.blog && latest.length > 0;

  return (
    <>
      <InnerNav path={["blog"]} />
      <Spread
        className="spread-blog"
        left={
          <>
            <p className="page-eyebrow">notes</p>
            <h1 className="page-title">Blog</h1>
            <p className="page-blurb">{blogBlurb}</p>
            {ready && <BlogSidebar />}
          </>
        }
        right={
          ready ? (
            <>
              <div className="post-stack">
                {latest.map((post) => (
                  <PostEntry key={post.slug} post={post} />
                ))}
              </div>
            </>
          ) : (
            <ComingSoon section="the first post" />
          )
        }
      />
    </>
  );
}
