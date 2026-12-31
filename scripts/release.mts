import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

import minimist from "minimist";
import * as prettier from "prettier";

import {
  Release,
  blogPostTemplatePath,
  getBlogPostPath,
  hasBlogPost,
  nextBlogPostPath,
  publishBlogPost,
} from "./lib/blog-post.mts";

interface Args {
  version: string | undefined;
  emoji: string | undefined;
  changelog: boolean | undefined;
}

const args = minimist<Args>(process.argv.slice(2));

main(args.version, args.emoji, args.changelog).catch((error) => {
  console.error(error);

  process.exit(1);
});

async function main(version: string | undefined, emoji: string | undefined, changelog = true) {
  if (!version) {
    throw new Error("No version provided");
  }

  if (changelog && !emoji) {
    throw new Error("No emoji provided");
  }

  await updatePackageJsons(version);

  if (changelog && emoji) {
    const release = { version, emoji, date: new Date().toISOString().slice(0, 10) };

    await updateChangelog(release);
    await updateBlogPost(release);
  }
}

async function updatePackageJsons(version: string) {
  const packagePaths = ["packages/dso-toolkit", "packages/react", "angular-workspace/projects/component-library"];

  for (const packagePath of packagePaths) {
    const packageJson = JSON.parse(await readFile(`${packagePath}/package.json`, "utf-8"));

    packageJson.version = version;

    if (packageJson.peerDependencies?.["dso-toolkit"]) {
      packageJson.peerDependencies["dso-toolkit"] = version;
    }

    await writeFile(
      `${packagePath}/package.json`,
      await format(JSON.stringify(packageJson, null, 2), `${packagePath}/package.json`),
    );
  }
}

async function updateChangelog({ version, emoji, date }: Release) {
  const changelog = await readFile("CHANGELOG.md", "utf-8");

  const lines = changelog.split("\n");

  const releasePlaceholderIndex = lines.findIndex((line) => line.startsWith("## Next"));

  if (releasePlaceholderIndex === -1) {
    throw new Error("No release placeholder found");
  }

  lines.splice(releasePlaceholderIndex + 2, 0, `## ${emoji} Release ${version} - ${date}`, "");

  await writeFile("CHANGELOG.md", lines.join("\n"));
}

async function updateBlogPost(release: Release) {
  const nextBlogPost = await readFile(nextBlogPostPath, "utf-8");

  if (!hasBlogPost(nextBlogPost, await readFile(blogPostTemplatePath, "utf-8"))) {
    console.info(`No blog post: ${nextBlogPostPath} equals the template`);

    return;
  }

  const blogPostPath = getBlogPostPath(release);
  const blogPost = publishBlogPost(nextBlogPost, release);

  await mkdir(dirname(blogPostPath), { recursive: true });
  await writeFile(blogPostPath, blogPost);
  await copyFile(blogPostTemplatePath, nextBlogPostPath);

  console.info(`Blog post: ${blogPostPath}`);
}

async function format(content: string, filepath: string) {
  return prettier.format(content, {
    ...(await prettier.resolveConfig(filepath)),
    filepath,
  });
}
