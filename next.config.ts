import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
  // The sudoku moved into the archive; keep old links working.
  async redirects() {
    return [{ source: "/sudoku", destination: "/archive/sudoku", permanent: true }];
  },
};

const withMDX = createMDX({});

export default withMDX(nextConfig);
