set -euo pipefail

# Without index.html, `azcopy sync` empties the website.
ls ./website/www/index.html

SAS_TOKEN=$(az storage container generate-sas --name "$DT_AZURE_STORAGE_CONTAINER" --permissions acdlrw --expiry "$(date --utc --date '+1 hour' +"%Y-%m-%dT%H:%M:%SZ")" --account-name "$DT_AZURE_STORAGE_ACCOUNT_NAME" --account-key "$DT_AZURE_STORAGE_ACCOUNT_KEY" | jq -r)

# https://docs.github.com/en/actions/using-workflows/workflow-commands-for-github-actions#masking-a-value-in-a-log
echo "::add-mask::$SAS_TOKEN"

# The versions are in dso-toolkit.nl/www/, so this sync cannot delete them.
# `--include-directory-stub` also deletes the directories that are no longer in the build. The server returns a 403 for an
# empty directory instead of the 404 page.
azcopy sync --from-to=LocalBlob --delete-destination=true --mirror-mode=true --include-directory-stub=true ./website/www/ "https://${DT_AZURE_STORAGE_HOST}/${DT_AZURE_STORAGE_CONTAINER}/dso-toolkit.nl/website/?${SAS_TOKEN}"
