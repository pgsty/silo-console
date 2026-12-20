# Release procedure

Pushing a signed `v*` tag starts `.github/workflows/release.yaml`. It creates
a GitHub draft and verifies the checksums, signatures and provenance.
After publishing the draft, use the two manual image workflows in order
to publish the versioned Docker Hub image and promote its digest to `latest`.

The official image is `docker.io/pgsty/silo-console`. Create that public
Docker Hub repository and configure the Actions secrets `DOCKERHUB_USERNAME`
and `DOCKERHUB_TOKEN` with push access before running a publishing workflow.

The separate image publication steps apply from v2.8.5. Older assets do not acquire the new verification
contract retroactively; see [release-contract.md](release-contract.md).

## 1. Prepare one candidate commit

1. Land the release changes on `main`.
2. Make the metadata change the last release-scope change: finalize the
   CHANGELOG heading, set `web-app/package.json`, and regenerate the embedded
   assets.
3. Require a clean worktree and record the exact candidate SHA.

## 2. Validate that exact SHA

The candidate must have successful runs of:

- `jobs.yaml`, including its `Required matrix` summary job; and
- `vulncheck.yaml`, including its `Required vulnerability checks` summary job.

The release workflow looks up those two successful summary jobs by exact SHA.
It does not accept a run from a parent commit. If the candidate has no runs,
dispatch both workflows from a temporary branch that points at it:

```sh
git switch -c release/vX.Y.Z <candidate-sha>
git push origin release/vX.Y.Z
gh workflow run jobs.yaml --ref release/vX.Y.Z
gh workflow run vulncheck.yaml --ref release/vX.Y.Z
```

Record and watch the run IDs. Rerun a failed job only for an infrastructure
failure; fix a product failure in a new commit and validate the new SHA.

The tag preflight also runs `hack/deps-release-check.sh online`. It verifies the
maintained dependencies recorded in `hack/deps-release.json` against the public
Go proxy, the checksum database, and `go.sum`. Library tags must resolve to the
recorded commit. MC may select either a published calendar release or an
immutable `source_commit`: that commit must have landed on main, and its latest
main-push runs of Go, Crosscompile, VulnCheck and Test Release Pipeline must all
have succeeded. This validates the source embedded by Console even while
the standalone mcli release is still a draft.

## 3. Tag and build

Tag the validated commit, not merely the current checkout:

```sh
git tag -s vX.Y.Z <candidate-sha> -m "vX.Y.Z"
git push origin vX.Y.Z
```

Before GoReleaser runs, the tag workflow checks:

- the exact-SHA matrix and vulnerability summaries;
- that the tag resolves to the checked-out commit;
- that the CHANGELOG and generated frontend version match the tag;
- that the maintained dependency tags or accepted MC source remain available; and
- that rebuilding `web-app/build` and `src/version.tsx` produces no diff.

GoReleaser uploads archives, packages, SBOMs, checksums and legal files to a
**draft** GitHub release. The tag workflow skips Docker publication.

## 4. Review and publish the draft

Check the generated notes and asset list. Verify the signed checksums and
exercise the downloaded binaries before publishing the draft in GitHub.
If an upload fails, retry only while the release is a draft. The workflow
refuses to overwrite a published release.

### Publish an image for an existing signed release

`publish-image.yaml` packages the already-published Linux amd64/arm64 binaries
into the tagged source's scratch image. It verifies the original checksum signature, GitHub provenance and
source commit, checks the binaries and legal files, then signs and attests the
new image. Binary, package, source and checksum assets retain their original
bytes and tag. The image SBOM is updated to describe the Docker Hub image;
an existing versioned image is never overwritten.

```sh
gh workflow run publish-image.yaml --repo pgsty/silo-console --ref main -f tag=vX.Y.Z
# Wait for successful publication and verification, then promote the same tag.
gh workflow run promote-image.yaml --repo pgsty/silo-console --ref main -f tag=vX.Y.Z
```

If GitHub publication stops after the image and its SPDX attestation
have been signed, pass `-f resume_digest=sha256:…` with the original tag to
`publish-image.yaml`. Use the digest from the original build. The workflow
checks the published index, signatures and release payloads before attaching
provenance and the image SBOM. See the [release contract](release-contract.md#publication-on-docker-hub).

The image's signing identity is `publish-image.yaml@refs/heads/main`; the
original binaries retain `release.yaml@refs/tags/vX.Y.Z`. Image provenance
records both the packaging workflow commit and the signed release inputs.
See [release-contract.md](release-contract.md) for verification commands.

## 5. Version metadata

The release version has no `v` prefix in `web-app/package.json` or
`web-app/src/version.tsx`. The newest CHANGELOG heading uses the tag form:

```text
## Release vX.Y.Z
```

Regenerate the frontend with the release commands:

```sh
cd web-app
corepack enable
yarn install --immutable
yarn build
./optimize-embed.sh
git diff --exit-code -- build src/version.tsx
```

`web-app/e2e/version-metadata.unit.ts` enforces the three-way version match.

## 6. Release contents

Every release artifact carries `LICENSE`, `NOTICE`, and `CREDITS`:

- bare executables embed them for `console license|notice|credits`;
- archives place them next to the executable;
- DEB, RPM, and APK packages install them under `/usr/share`; and
- container images include them under `/usr/share/licenses/silo-console` and
  carry the exact version, revision, license, and source labels.

`hack/verify-release-artifacts.sh snapshot` exercises the GoReleaser matrix in
CI. The tag workflow relies on the exact-SHA result rather than rebuilding the
same snapshot a second time.
