import type { Metadata } from "next";
import { ComingSoon } from "@/components/ComingSoon";
import { InnerNav } from "@/components/InnerNav";
import { Spread } from "@/components/Spread";
import { libraryBlurb } from "@/content/library";
import { sectionsReady } from "@/content/site";

export const metadata: Metadata = {
  title: "Library · Digital Home",
  description: libraryBlurb,
};

// Placeholder for now. The shelves (from the Goodreads export) and reading stats
// (from KOReader) come later; flip sectionsReady.library when they're in.
export default function LibraryPage() {
  return (
    <>
      <InnerNav path={["library"]} />
      <Spread
        className="spread-library"
        left={
          <>
            <p className="page-eyebrow">shelves & reading log</p>
            <h1 className="page-title">Library</h1>
            <p className="page-blurb">{libraryBlurb}</p>
          </>
        }
        right={sectionsReady.library ? null : <ComingSoon section="the library" title="still filling these shelves" />}
      />
    </>
  );
}
