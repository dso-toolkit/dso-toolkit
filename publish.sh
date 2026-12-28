set -euo pipefail

: "${DT_DIST_TAG:?}"

pnpm --filter dso-toolkit publish --tag "$DT_DIST_TAG" --access public --no-git-checks
pnpm --filter @dso-toolkit/react publish --tag "$DT_DIST_TAG" --access public --no-git-checks

# @dso-toolkit/angular must be built first by ng-packagr before it can be published.
# Unlike the other packages, the source cannot be published directly — only the compiled dist/ can.
# Because dist/ doesn't exist until after the build, it can't be added to pnpm-workspace.yaml
# (pnpm reads that file during install, before any build has run).
# So that's why we publish directly from the compiled dist/ folder here.
# The build itself happens in the Dockerfile via `pnpm build` (nx run-many --target=build).
#
# `pnpm --filter` skips a version that is already published, but publishing a folder fails. So check it here, otherwise a
# second run of a failed release cannot succeed.
DT_ANGULAR_VERSION=$(node --print "require('./angular-workspace/dist/component-library/package.json').version")

if [[ -z $(pnpm view "@dso-toolkit/angular@$DT_ANGULAR_VERSION" version 2>/dev/null) ]]
then
  pnpm publish angular-workspace/dist/component-library --tag "$DT_DIST_TAG" --no-git-checks
else
  echo "@dso-toolkit/angular@$DT_ANGULAR_VERSION is already published"
fi
