FROM cypress/included:cypress-16.2.1-node-24.22.1-chrome-156.0.8078.73-1-ff-159.0-edge-156.0.4314.50-1
RUN apt-get update && apt-get install --yes \
  apt-transport-https \
  ca-certificates \
  curl \
  gnupg2 \
  jq \
  libasound2 \
  libatk-bridge2.0-0 \
  libatk1.0-0 \
  libcups2 \
  libgtk-3-0 \
  libnss3 \
  libx11-xcb1 \
  libxcomposite1 \
  libxcursor1 \
  libxdamage1 \
  libxi6 \
  libxrandr2 \
  libxss1 \
  libxtst6 \
  lsb-release

# Azure CLI install
ARG AZ_CLI_VERSION=2.81.0-1~bookworm

RUN set -eux; \
    mkdir -p /etc/apt/keyrings; \
    curl -sLS https://packages.microsoft.com/keys/microsoft.asc | gpg --dearmor -o /etc/apt/keyrings/microsoft.gpg; \
    chmod 644 /etc/apt/keyrings/microsoft.gpg; \
    printf '%s\n' \
      'Types: deb' \
      'URIs: https://packages.microsoft.com/repos/azure-cli/' \
      'Suites: bookworm' \
      'Components: main' \
      "Architectures: $(dpkg --print-architecture)" \
      'Signed-by: /etc/apt/keyrings/microsoft.gpg' \
      > /etc/apt/sources.list.d/azure-cli.sources; \
    apt-get update; \
    apt-get install -y --no-install-recommends azure-cli=${AZ_CLI_VERSION}; \
    rm -rf /var/lib/apt/lists/*;

# AzCopy install
RUN curl -L https://github.com/Azure/azure-storage-azcopy/releases/download/v10.34.2/azcopy_linux_amd64_10.34.2.tar.gz \
  | tar --strip-components=1 -C /usr/local/bin --no-same-owner --exclude=*.txt -xzvf -

WORKDIR /usr/src/app

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml .npmrc ./
COPY patches/ ./patches/

COPY angular-workspace/package.json ./angular-workspace/package.json
COPY packages/dso-toolkit/package.json ./packages/dso-toolkit/package.json
COPY packages/react/package.json ./packages/react/package.json
COPY packages/storybook-version-switcher/package.json ./packages/storybook-version-switcher/package.json
COPY storybook/package.json ./storybook/package.json
COPY website/package.json ./website/package.json

ARG CI

RUN jq -r '.packageManager // ""' package.json | grep -q '+sha512\.' || { echo "packageManager mist +sha512.<hash>"; exit 1; }

RUN npm install -g corepack && corepack enable && corepack install && pnpm install --frozen-lockfile

COPY . .

RUN pnpm dedupe --check
RUN (pnpm audit || true)
RUN pnpm lint
RUN pnpm knip
RUN pnpm test-ci

ARG DT_VERSION
ARG DT_DEPLOY_PATH

# A branch release has no release commit, so set the version here. After `pnpm install`, because the lockfile is frozen.
ARG DT_BRANCH_RELEASE
RUN if [ "$DT_BRANCH_RELEASE" = "true" ]; then \
      pnpm release --version "$DT_VERSION" --no-changelog; \
    fi

# The packages must have the version of the release. Without this check, a git tag on the wrong commit passes the build:
# `pnpm --filter publish` silently skips a version that is already published.
RUN if [ -n "$DT_VERSION" ]; then \
      jq --exit-status --slurp --arg version "$DT_VERSION" 'all(.version == $version)' \
        packages/dso-toolkit/package.json \
        packages/react/package.json \
        angular-workspace/projects/component-library/package.json \
      || { echo "The version in the package.json files is not $DT_VERSION"; exit 1; }; \
    fi

# Runs the scripts `build`, `build-www` and `test` of all packages. In separate steps, pnpm would build the packages again in every step.
RUN pnpm --recursive run "/^(build|build-www|test)$/"

RUN pnpm exec tsc --noEmit --project tsconfig.json
RUN pnpm exec tsc --noEmit --project storybook/tsconfig.json
RUN pnpm package-check

ENTRYPOINT ["/bin/bash", "-c"]
