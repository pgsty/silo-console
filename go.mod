module github.com/minio/console

go 1.27.5

tool github.com/go-swagger/go-swagger/cmd/swagger

// Supported module policy (see README.md and docs/Embedding.md):
//   - the maintained SILO graph directly requires pgsty/silo-pkg and copies the single pgsty/mc replacement into the SILO embedder;
//   - omitting that replacement is tested by upstream-pkg-compat only as a best-effort compatibility signal, never as a release dependency floor;
//   - minio-go resolves upstream by policy; the retired silo-go and minio/pkg replacement graph is unsupported.
//
// `go run ./hack/replacements check` keeps this comment, README.md and the
// single maintained directive in agreement; `update` regenerates the README block.

replace github.com/olekukonko/tablewriter => github.com/olekukonko/tablewriter v0.0.5 // needed for github.com/minio/mc

// v0.0.31 changes widths of existing Latin and Indic text in Console's mc
// dependency. Preserve the verified terminal layout until that change is intended.
replace github.com/mattn/go-runewidth => github.com/mattn/go-runewidth v0.0.29

// Use Pigsty's maintained mc fork while preserving upstream imports.
replace github.com/minio/mc => github.com/pgsty/mc v0.0.0-20261226025856-d0f8ffa4ded5

// v22.7.0 does not compile on NetBSD because its unix implementation uses
// CLOCK_MONOTONIC, which is unavailable there. Keep the last portable release
// until go-systemd ships the upstream fix.
replace github.com/coreos/go-systemd/v22 => github.com/coreos/go-systemd/v22 v22.6.0

require (
	github.com/blang/semver/v4 v4.0.0
	github.com/cheggaaa/pb/v3 v3.3.0
	github.com/dustin/go-humanize v1.1.1-0.20261013030903-212246793da0
	github.com/fatih/color v1.19.0
	github.com/go-openapi/errors v0.23.0
	github.com/go-openapi/loads v0.27.0
	github.com/go-openapi/runtime v0.36.0
	github.com/go-openapi/spec v1.0.4
	github.com/go-openapi/strfmt v0.28.2
	github.com/go-openapi/swag v0.31.0
	github.com/go-openapi/swag/cmdutils v0.31.0
	github.com/go-openapi/swag/conv v0.31.0
	github.com/go-openapi/swag/jsonutils v0.31.0
	github.com/go-openapi/swag/stringutils v0.31.0
	github.com/go-openapi/swag/typeutils v0.31.0
	github.com/go-openapi/validate v1.1.0
	github.com/golang-jwt/jwt/v4 v4.5.2
	github.com/google/uuid v1.6.0
	github.com/jackc/pgx/v5 v5.14.0
	github.com/jessevdk/go-flags v1.6.1
	github.com/klauspost/compress v1.21.0
	github.com/minio/cli v1.24.2
	github.com/minio/highwayhash v1.0.4
	github.com/minio/kes v0.24.0
	github.com/minio/madmin-go/v3 v3.0.110
	github.com/minio/mc v0.0.0-20251106162529-77f82e18b540
	// Verified upstream commit adds multipart, read/seek and batch-delete fixes after v7.4.1.
	github.com/minio/minio-go/v7 v7.4.2-0.20261224194505-a625da073cc5
	github.com/minio/selfupdate v0.6.0
	github.com/minio/websocket v1.6.0
	github.com/mitchellh/go-homedir v1.1.0
	github.com/pgsty/silo-pkg/v3 v3.17.6
	github.com/rs/xid v1.6.0
	github.com/secure-io/sio-go v0.3.1
	github.com/stretchr/testify v1.12.1
	github.com/unrolled/secure v1.18.0
	// Includes the GO-2026-5932 openpgp carve-out fix.
	golang.org/x/crypto v0.62.0
	// Includes the GO-2026-6860 and GO-2026-6866 HTML parser fixes.
	golang.org/x/net v0.65.0
	golang.org/x/oauth2 v0.38.0
)

require (
	aead.dev/mem v0.2.0 // indirect
	aead.dev/minisign v0.4.0 // indirect
	dario.cat/mergo v1.0.2 // indirect
	github.com/Masterminds/goutils v1.1.1 // indirect
	github.com/Masterminds/semver/v3 v3.5.0 // indirect
	github.com/Masterminds/sprig/v3 v3.3.0 // indirect
	github.com/SladkyCitron/slogcolor v1.9.0 // indirect
	github.com/VividCortex/ewma v1.2.0 // indirect
	github.com/acarl005/stripansi v0.0.0-20180116102854-5a71ef0e047d // indirect
	github.com/aymanbagabas/go-osc52/v2 v2.0.1 // indirect
	github.com/beorn7/perks v1.0.1 // indirect
	github.com/cespare/xxhash/v2 v2.3.0 // indirect
	github.com/charmbracelet/bubbles v1.0.1 // indirect
	github.com/charmbracelet/bubbletea v1.3.11 // indirect
	github.com/charmbracelet/colorprofile v0.4.3 // indirect
	github.com/charmbracelet/lipgloss v1.1.1 // indirect
	github.com/charmbracelet/x/ansi v0.12.2 // indirect
	github.com/charmbracelet/x/cellbuf v0.0.15 // indirect
	github.com/charmbracelet/x/term v0.2.2 // indirect
	github.com/cheggaaa/pb v1.0.30 // indirect
	github.com/clipperhouse/displaywidth v0.11.0 // indirect
	github.com/clipperhouse/uax29/v2 v2.7.0 // indirect
	github.com/coreos/go-semver v0.3.1 // indirect
	github.com/coreos/go-systemd/v22 v22.7.0 // indirect
	github.com/creack/pty v1.1.24 // indirect
	github.com/decred/dcrd/dcrec/secp256k1/v4 v4.4.1 // indirect
	github.com/docker/go-units v0.5.0 // indirect
	github.com/erikgeiser/coninput v0.0.0-20211004153227-1c3628e74d0f // indirect
	github.com/fatih/structs v1.1.0 // indirect
	github.com/felixge/httpsnoop v1.1.0 // indirect
	github.com/fsnotify/fsnotify v1.10.1 // indirect
	github.com/go-ole/go-ole v1.3.0 // indirect
	github.com/go-openapi/analysis v1.0.5 // indirect
	github.com/go-openapi/codegen/mangling v0.0.12 // indirect
	github.com/go-openapi/codescan v0.36.10 // indirect
	github.com/go-openapi/core/json v0.0.5 // indirect
	github.com/go-openapi/go-yaml v0.0.8 // indirect
	github.com/go-openapi/inflect v1.0.1 // indirect
	github.com/go-openapi/jsonpointer v1.0.4 // indirect
	github.com/go-openapi/jsonreference v1.0.4 // indirect
	github.com/go-openapi/runtime/server-middleware v0.36.0 // indirect
	github.com/go-openapi/swag/fileutils v0.31.0 // indirect
	github.com/go-openapi/swag/loading v0.31.0 // indirect
	github.com/go-openapi/swag/mangling v0.31.0 // indirect
	github.com/go-openapi/swag/netutils v0.31.0 // indirect
	github.com/go-openapi/swag/pools v0.31.0 // indirect
	github.com/go-openapi/swag/yamlutils v0.31.0 // indirect
	github.com/go-swagger/go-swagger v0.36.8 // indirect
	github.com/go-viper/mapstructure/v2 v2.6.0 // indirect
	github.com/goccy/go-json v0.12.0 // indirect
	github.com/golang/protobuf v1.5.4 // indirect
	github.com/google/shlex v0.0.0-20191202100458-e7afc7fbc510 // indirect
	github.com/gorilla/handlers v1.5.2 // indirect
	github.com/grafana/regexp v0.0.0-20261125153703-2a302228d4e4 // indirect
	github.com/grpc-ecosystem/grpc-gateway/v2 v2.35.0 // indirect
	github.com/hashicorp/errwrap v1.1.0 // indirect
	github.com/hashicorp/go-multierror v1.1.1 // indirect
	github.com/huandu/xstrings v1.6.12 // indirect
	github.com/inconshreveable/mousetrap v1.1.0 // indirect
	github.com/jackc/pgpassfile v1.0.0 // indirect
	github.com/jackc/pgservicefile v0.0.0-20240606120523-5a60cdf6a761 // indirect
	github.com/jackc/puddle/v2 v2.2.4 // indirect
	github.com/jedib0t/go-pretty/v6 v6.10.0 // indirect
	github.com/klauspost/cpuid/v2 v2.4.2 // indirect
	github.com/klauspost/crc32 v1.3.0 // indirect
	github.com/kr/pretty v0.3.1 // indirect
	github.com/kr/text v0.2.0 // indirect
	github.com/lestrrat-go/blackmagic v1.0.4 // indirect
	github.com/lestrrat-go/dsig v1.5.0 // indirect
	github.com/lestrrat-go/dsig-secp256k1 v1.0.0 // indirect
	github.com/lestrrat-go/httpcc v1.0.1 // indirect
	github.com/lestrrat-go/httprc/v3 v3.0.6 // indirect
	github.com/lestrrat-go/jwx/v3 v3.5.2 // indirect
	github.com/lestrrat-go/option/v2 v2.0.0 // indirect
	github.com/lucasb-eyer/go-colorful v1.5.0 // indirect
	github.com/lufia/plan9stats v0.0.0-20261101121723-be84dd9509a0 // indirect
	github.com/mattn/go-colorable v0.1.16 // indirect
	github.com/mattn/go-ieproxy v0.0.12 // indirect
	github.com/mattn/go-isatty v0.0.24 // indirect
	github.com/mattn/go-localereader v0.0.1 // indirect
	github.com/mattn/go-runewidth v0.0.34 // indirect
	github.com/matttproud/golang_protobuf_extensions v1.0.4 // indirect
	github.com/minio/colorjson v1.0.8 // indirect
	github.com/minio/crc64nvme v1.1.1 // indirect
	github.com/minio/filepath v1.0.1-0.20261013083817-ecb35e3eaabe // indirect
	github.com/minio/kms-go/kes v0.3.1 // indirect
	github.com/minio/md5-simd v1.1.2 // indirect
	// Legacy path reached only through minio/colorjson; maintained Console code
	// imports github.com/pgsty/silo-pkg/v3 directly.
	github.com/minio/pkg/v3 v3.11.0 // indirect
	github.com/mitchellh/copystructure v1.2.0 // indirect
	github.com/mitchellh/reflectwalk v1.0.2 // indirect
	github.com/muesli/ansi v0.0.0-20230316100256-276c6243b2f6 // indirect
	github.com/muesli/cancelreader v0.2.2 // indirect
	github.com/muesli/reflow v0.3.0 // indirect
	github.com/muesli/termenv v0.16.0 // indirect
	github.com/munnerz/goautoneg v0.0.0-20191010083416-a7dc8b61c822 // indirect
	github.com/oklog/ulid/v2 v2.1.2 // indirect
	github.com/olekukonko/tablewriter v0.0.5 // indirect
	github.com/pandatix/go-abnf v0.6.0 // indirect
	github.com/pelletier/go-toml/v2 v2.4.3 // indirect
	github.com/philhofer/fwd v1.2.1 // indirect
	github.com/pkg/xattr v0.4.12 // indirect
	github.com/posener/complete v1.2.3 // indirect
	github.com/power-devops/perfstat v0.0.0-20260916203055-22a1a467d9f0 // indirect
	github.com/prometheus/client_golang v1.25.0 // indirect
	github.com/prometheus/client_model v0.6.3 // indirect
	github.com/prometheus/common v0.75.0 // indirect
	github.com/prometheus/procfs v0.23.0 // indirect
	github.com/prometheus/prom2json v1.5.0 // indirect
	github.com/prometheus/prometheus v0.317.0 // indirect
	github.com/rivo/uniseg v0.4.7 // indirect
	github.com/rjeczalik/notify v0.9.3 // indirect
	github.com/rogpeppe/go-internal v1.16.0 // indirect
	github.com/safchain/ethtool v0.7.0 // indirect
	github.com/sagikazarmark/locafero v0.12.0 // indirect
	github.com/segmentio/asm v1.2.1 // indirect
	github.com/shirou/gopsutil/v3 v3.24.5 // indirect
	github.com/shoenig/go-m1cpu v0.2.4 // indirect
	github.com/shopspring/decimal v1.6.0 // indirect
	github.com/spf13/afero v1.16.1 // indirect
	github.com/spf13/cast v1.11.0 // indirect
	github.com/spf13/pflag v1.1.0 // indirect
	github.com/spf13/viper v1.21.0 // indirect
	github.com/subosito/gotenv v1.6.0 // indirect
	github.com/tinylib/msgp v1.6.5 // indirect
	github.com/tklauser/go-sysconf v0.4.0 // indirect
	github.com/tklauser/numcpus v0.12.0 // indirect
	github.com/toqueteos/webbrowser v1.2.1 // indirect
	github.com/valyala/fastjson v1.6.10 // indirect
	github.com/vbauerster/cupwriter v0.0.6 // indirect
	github.com/vbauerster/mpb/v8 v8.17.1 // indirect
	github.com/xo/terminfo v1.3.2 // indirect
	github.com/yusufpapurcu/wmi v1.2.4 // indirect
	github.com/zeebo/xxh3 v1.2.1 // indirect
	go.etcd.io/etcd/api/v3 v3.7.5 // indirect
	go.etcd.io/etcd/client/pkg/v3 v3.7.5 // indirect
	go.etcd.io/etcd/client/v3 v3.7.5 // indirect
	go.uber.org/multierr v1.11.0 // indirect
	go.uber.org/zap v1.28.0 // indirect
	go.yaml.in/yaml/v2 v2.4.5 // indirect
	go.yaml.in/yaml/v3 v3.0.6 // indirect
	golang.org/x/mod v0.44.0 // indirect
	golang.org/x/sync v0.25.0 // indirect
	golang.org/x/sys v0.51.0 // indirect
	golang.org/x/term v0.49.0 // indirect
	// Added to include security fix for
	// https://github.com/golang/go/issues/56152
	golang.org/x/text v0.45.0 // indirect
	golang.org/x/time v0.16.0 // indirect
	golang.org/x/tools v0.54.0 // indirect
	google.golang.org/genproto/googleapis/api v0.0.0-20261221170044-6871568f69e5 // indirect
	google.golang.org/genproto/googleapis/rpc v0.0.0-20261221170044-6871568f69e5 // indirect
	google.golang.org/grpc v1.86.0 // indirect
	google.golang.org/protobuf v1.36.12 // indirect
	gopkg.in/ini.v1 v1.68.0 // indirect
	gopkg.in/yaml.v2 v2.4.0 // indirect
)
