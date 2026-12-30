/** The blog post of the next release, with `draft: true`. */
export const nextBlogPostPath = "website/blog/next.mdx";

/** Docusaurus ignores files that start with an underscore. */
export const blogPostTemplatePath = "website/blog/_template.mdx";

export interface Release {
  version: string;
  emoji: string;
  /** For example `2027-01-11` */
  date: string;
}

export function getBlogPostPath({ version, date }: Release) {
  const [year, month, day] = date.split("-");

  return `website/blog/${year}/${month}-${day}-dso-toolkit-${version}.mdx`;
}

/** Without changes compared to the template, the release has no blog post. */
export function hasBlogPost(nextBlogPost: string, template: string) {
  return normalizeLineEndings(nextBlogPost) !== normalizeLineEndings(template);
}

/** Fills in the release and removes the draft status, so the website shows the blog post. */
export function publishBlogPost(nextBlogPost: string, { version, emoji, date }: Release) {
  return [
    { pattern: /^date: .*$/m, replacement: `date: ${date}` },
    { pattern: /^draft: true.*\r?\n/m, replacement: "" },
    { pattern: /^# DSO Toolkit v0\.0\.0$/m, replacement: `# DSO Toolkit v${version} ${emoji}` },
  ].reduce((content, { pattern, replacement }) => {
    if (!pattern.test(content)) {
      throw new Error(`${nextBlogPostPath} has no line that matches ${pattern}`);
    }

    return content.replace(pattern, replacement);
  }, nextBlogPost);
}

function normalizeLineEndings(content: string) {
  return content.replaceAll("\r\n", "\n");
}
