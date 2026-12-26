# Embedding Console in a SILO server

The current Console source uses Go 1.27.5, silo-pkg v3.17.6 and upstream
minio-go `v7.4.2-0.20261224194505-a625da073cc5`. The module selects
`golang.org/x/net v0.65.0` and `golang.org/x/crypto v0.62.0`. Copy the README
replacement block from the Console revision being embedded.

The mcli main commit `4c699ba8031656b90d00740fe0a7a76c407f61a9` (for
`RELEASE.2026-12-26T00-00-00Z`) is selected by Go as
`v0.0.0-20261226023446-4c699ba80316`. The dependency record uses
`source_commit` (update `go.mod`, `hack/deps-release.json`, and the README
replacement block together when advancing to a newer mc revision). Console
2.8.8 selects silo-pkg v3.17.6 (`ee7ff87f1f34d4d9d07b2735caf4907c19711900`).
[Dependency record](../hack/deps-release.json).

Console v2.7.2 used silo-pkg v3.16.1 and mcli 20261112.
[Tagged go.mod](https://github.com/pgsty/silo-console/blob/v2.7.2/go.mod).
Published Console v2.7.0 used silo-pkg v3.16.0 and mcli 20261109; Console v2.6.0
used silo-pkg v3.15.2 and mcli 20261026; each release retains its own
[dependency record](https://github.com/pgsty/silo-console/blob/v2.7.0/hack/deps-release.json)
at its tag.

Console keeps go-swagger v0.36.8 because v0.37.0 and v0.38.0 rename the
KMS operations package from `k_m_s` to `kms`. The runtime and server-middleware
use v0.36.0. Generated validators reject `null` entries in arrays of objects.
For example, a bulk delete request with a null second entry reports an error
at `files.1` before the handler runs. The default generated
API documentation at `/api/v1/docs` loads Redoc 3 as an ES module from
`cdn.jsdelivr.net`; its specification is served at `/swagger.json`.
This concerns the API documentation middleware, not the bundled Console UI.
Embedders with a custom documentation template or a Redoc 2 asset override
should review the runtime's `RedocV2` / `WithRedocV2` option.

SILO embeds this module (`github.com/minio/console`) as a Go dependency.
Console directly requires `github.com/pgsty/silo-pkg/v3`; that requirement is
inherited normally and needs no downstream replacement. Console has one
maintained replacement for the exact `pgsty/mc` source commit. Go ignores
replacements declared by dependency modules, so an embedding server must copy
that one directive from the authoritative README block between the
`silo-replacements` markers.

## Supported module graphs

| Module graph | Status |
| :-- | :-- |
| The single `pgsty/mc` replacement from the README | Supported. `downstream-embedder-compat` builds a minimal embedder from the published block and checks both the replacement and the inherited `pgsty/silo-pkg` v3.17.6 requirement |
| No mc replacement | Best-effort compatibility probe, tested by the non-blocking `upstream-pkg-compat` job; this is not the released SILO graph and does not constrain maintained dependency versions |
| The retired `minio/pkg => silo-pkg` or `minio-go => silo-go` replacements | Unsupported. silo-pkg v3.13.0 and later own `github.com/pgsty/silo-pkg/v3`, and minio-go now resolves upstream |

SILO keeps inexpensive source and wire compatibility where practical, but the
supported release graph is the coordinated PGSTY stack. A failure found only in
an unmodified upstream MinIO or mc graph is advisory: investigate and document
it, but do not downgrade `silo-pkg` or duplicate its APIs to make that graph
compile. `minio-go` is the explicit exception and resolves upstream by policy.

## Keeping the block in sync

- `go run ./hack/replacements check` (part of `make verifiers`) fails when the
  README block, the one `go.mod` directive, or the contract comment disagree.
- `go run ./hack/replacements update` regenerates the README block after a
  dependency bump.
- `go run ./hack/replacements readme-block` prints the published block; the CI
  embedder job feeds exactly that text into a scratch module.

## Own-module-path migration

This Console line has completed the migration described by silo-pkg v3.13.0:
its source imports `github.com/pgsty/silo-pkg/v3`, and `go.mod` requires the
v3.17.6 directly. A SILO server adopting this Console revision must make the same source
import migration. Keeping old `github.com/minio/pkg/v3`
imports while replacing that path with silo-pkg v3.13.0 or later produces
`used for two different module paths`. Update the embedding server's imports
and module graph when it adopts this Console revision.

The indirect `github.com/minio/pkg/v3` remains only because
`github.com/minio/colorjson` imports it. It is separate from the maintained
shared implementation; do not add a `minio/pkg => silo-pkg` replacement.

The single maintained-component replacement is separate from compatibility
pins: go-systemd remains v22.6.0 for NetBSD, Console retains tablewriter
v0.0.5 for the MC API it imports, and go-runewidth remains v0.0.29 to preserve
the terminal widths of existing Latin and Indic text. Inspect the root module's
full effective graph; Go does not inherit these other replacements either.
