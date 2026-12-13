// The blog's posts. Each post is an .mdx file in content/posts/ that starts with
// `export const meta = { title, date, tags, summary }` (see any post in content/posts/).
//
// To add a post:
//   1. write content/posts/<slug>.mdx (the file name becomes /blog/<slug>)
//   2. import it below and add it to `posts` with its slug
// Order doesn't matter: the pages sort posts newest first.

import { definePost } from "@/lib/blog";
import * as craftingAsABreak from "./posts/crafting-as-a-break.mdx";

export const blogBlurb = "Big and small posts, notes and how-tos. Mostly things I wanted to remember.";

export const posts = [
  definePost("crafting-as-a-break", craftingAsABreak),
];
