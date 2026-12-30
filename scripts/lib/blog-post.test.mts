import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { describe, it } from "node:test";

import { blogPostTemplatePath, getBlogPostPath, hasBlogPost, publishBlogPost } from "./blog-post.mts";

const release = { version: "67.0.0", emoji: "😍", date: "2024-11-14" };

const nextBlogPost = `---
authors: [maintainer]
date: 2099-01-01
draft: true # Comment
---

# DSO Toolkit v0.0.0

The date: 2099-01-01 and draft: true stay in the text.
`;

const publishedBlogPost = `---
authors: [maintainer]
date: 2024-11-14
---

# DSO Toolkit v67.0.0 😍

The date: 2099-01-01 and draft: true stay in the text.
`;

describe("getBlogPostPath", () => {
  it("consists of the date and the version", () => {
    assert.equal(getBlogPostPath(release), "website/blog/2024/11-14-dso-toolkit-67.0.0.mdx");
  });
});

describe("hasBlogPost", () => {
  it("ignores a blog post that equals the template", () => {
    assert.equal(hasBlogPost(nextBlogPost, nextBlogPost), false);
    assert.equal(hasBlogPost(nextBlogPost, nextBlogPost.replaceAll("\n", "\r\n")), false);
  });

  it("detects a changed blog post", () => {
    assert.equal(hasBlogPost(`${nextBlogPost}\nMore text.\n`, nextBlogPost), true);
  });
});

describe("publishBlogPost", () => {
  it("fills in the release and removes the draft status", () => {
    assert.equal(publishBlogPost(nextBlogPost, release), publishedBlogPost);
  });

  it("keeps Windows line endings", () => {
    assert.equal(
      publishBlogPost(nextBlogPost.replaceAll("\n", "\r\n"), release),
      publishedBlogPost.replaceAll("\n", "\r\n"),
    );
  });

  it("rejects a blog post without a line to fill in", () => {
    for (const line of ["date: 2099-01-01\n", "draft: true # Comment\n", "# DSO Toolkit v0.0.0\n"]) {
      assert.throws(() => publishBlogPost(nextBlogPost.replace(line, ""), release), /has no line that matches/);
    }
  });

  it("supports the template", async () => {
    const template = await readFile(blogPostTemplatePath, "utf-8");

    assert.match(publishBlogPost(template, release), /^# DSO Toolkit v67\.0\.0 😍$/m);
  });
});
