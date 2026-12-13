import type { Metadata } from "next";
import Link from "next/link";
import { CuriosityTracker } from "@/components/CuriosityTracker";
import { InnerNav } from "@/components/InnerNav";
import { Spread } from "@/components/Spread";
import { archiveBlurb, archiveItems } from "@/content/archive";

export const metadata: Metadata = {
  title: "Archive · Digital Home",
  description: archiveBlurb,
};

export default function ArchivePage() {
  return (
    <>
      <InnerNav path={["archive"]} />
      <Spread
        className="spread-archive"
        left={
          <>
            <p className="page-eyebrow">tucked away</p>
            <h1 className="page-title">Archive</h1>
            <p className="page-blurb">{archiveBlurb}</p>
          </>
        }
        right={
          <ul className="archive-list">
            {archiveItems.map((item) => (
              <li key={item.href} className="archive-item">
                <span className="archive-tape" aria-hidden="true" />
                <p className="archive-since">{item.since}</p>
                <h2 className="archive-title">
                  <Link href={item.href}>{item.title}</Link>
                </h2>
                <p className="archive-note">{item.note}</p>
                {item.href === "/archive/sudoku" && <CuriosityTracker />}
              </li>
            ))}
          </ul>
        }
      />
    </>
  );
}
