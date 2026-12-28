/** The full name of the Docker image. */
export function getImage(tag: string) {
  return `ghcr.io/dso-toolkit/dso-toolkit:${tag}`;
}
