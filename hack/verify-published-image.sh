#!/usr/bin/env bash
# Compare both public image payloads to the independently verified release.
set -euo pipefail

ref="${1:?usage: verify-published-image.sh IMAGE@DIGEST CONTEXT}"
context="${2:?missing staged release directory}"
[[ "$ref" =~ ^docker\.io/pgsty/silo-console@sha256:[0-9a-f]{64}$ ]]
work="$(mktemp -d)"
container=
cleanup() {
  if [[ -n "$container" ]]; then docker rm -v "$container" >/dev/null; fi
  rm -rf "$work"
}
trap cleanup EXIT
index="$(docker buildx imagetools inspect "$ref" --raw)"
export DOCKER_CONFIG="$work/anonymous"
mkdir "$DOCKER_CONFIG"
jq -e --slurpfile release "$context/release-inputs.json" '
  .annotations["org.opencontainers.image.version"] == $release[0].tag and
  .annotations["org.opencontainers.image.revision"] == $release[0].commit and
  (.manifests | length == 2)
' <<<"$index" >/dev/null
for arch in amd64 arm64; do
  # Pull child digests to support Docker stores that load one platform per tag.
  digest="$(jq -er --arg arch "$arch" '
    [.manifests[] | select(.platform.os == "linux" and .platform.architecture == $arch)]
    | select(length == 1) | .[0].digest
  ' <<<"$index")"
  [[ "$digest" =~ ^sha256:[0-9a-f]{64}$ ]]
  image="${ref%@*}@$digest"
  docker pull --platform "linux/$arch" "$image" >/dev/null
  container="$(docker create --platform "linux/$arch" --network none "$image")"
  docker cp "$container:/console" "$work/console"
  cmp "$work/console" "$context/linux/$arch/silo-console"
  for legal in LICENSE NOTICE CREDITS; do
    docker cp "$container:/usr/share/licenses/silo-console/$legal" "$work/$legal"
    cmp "$work/$legal" "$context/$legal"
  done
  docker rm -v "$container" >/dev/null
  container=
  echo "Verified public linux/$arch $digest"
done
