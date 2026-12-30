# Website

This website is built using [Docusaurus](https://docusaurus.io/), a modern static website generator.

### Installation

```
$ pnpm install
```

### Local Development

```
$ pnpm start
```

This command starts a local development server and opens up a browser window. Most changes are reflected live without having to restart the server.

### Build

```
$ pnpm build-www
```

This command generates static content into the `www` directory.

### Deployment

The workflow [Website](../.github/workflows/website.yml) puts the website online on https://www.dso-toolkit.nl after a push to `master` with changes in this directory. Is another change needed on the website, for example a dependency update? Then start the workflow by hand with "Run workflow" in GitHub.
