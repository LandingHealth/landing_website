#!/usr/bin/env bash
# The CI security scans. Each tool is pinned to a version and checked against its sha256 before it runs, and the
# landing_* repos carry this same file, so a version bump changes every copy.
#
#   secrets          gitleaks over GITLEAKS_LOG_OPTS, by default the commits HEAD adds to its first parent
#   code             Semgrep CE with the registry rulesets in SEMGREP_RULES, failing on any finding
#   deps             OSV-Scanner over every lockfile in the tree
#   image <ref>      a Syft SBOM of a local Docker image into SBOM_DIR, then Grype, failing on a fixable critical
#   lock-semgrep     rewrites semgrep-requirements.txt for SEMGREP_VERSION, with hashes
set -euo pipefail

GITLEAKS_VERSION=8.30.1
GITLEAKS_SHA256=551f6fc83ea457d62a0d98237cbad105af8d557003051f41f3e7ca7b3f2470eb
OSV_SCANNER_VERSION=2.7.1
OSV_SCANNER_SHA256=fb7dab19a8bd9bbe5c3189f09d4b7ee1820c9553a23bac202648a56efd2f6ee8
SYFT_VERSION=1.57.2
SYFT_SHA256=ad92bd3ec1b94a3df01d4d0aec199afa9c42b72e86da436ff5f837914d32706b
GRYPE_VERSION=0.122.1
GRYPE_SHA256=f1ba7e2917ee1395618de20a98da0aa7c0fb1788927797651047c50502a37538
UV_VERSION=0.13.13
UV_SHA256=f5721ccf97321af0b405ca7d615a830a332848e3dfb293bcd93e95c829ab37a9
SEMGREP_VERSION=1.188.0

here=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)
tools="${RUNNER_TEMP:-${TMPDIR:-/tmp}}/security-tools"
mkdir -p "$tools"
export PATH="$tools:$PATH"

fetch() {
  local url=$1 sha=$2 dest=$3
  curl -fsSL --retry 3 -o "$dest" "$url"
  echo "$sha  $dest" | sha256sum -c --quiet -
}

untar() {
  local url=$1 sha=$2 member=$3
  [ -x "$tools/$(basename "$member")" ] && return
  fetch "$url" "$sha" "$tools/download.tar.gz"
  tar -xzf "$tools/download.tar.gz" -C "$tools" --strip-components="$(tr -cd / <<<"$member" | wc -c)" "$member"
  rm "$tools/download.tar.gz"
}

enter_head_with_base_scan_configs() {
  local base name
  if ! printf '2.40\n%s\n' "$(git version | cut -d' ' -f3)" | sort -V -C; then
    echo "GIT_ATTR_SOURCE needs git 2.40 or later, and this runner has $(git version)" >&2
    exit 1
  fi
  # SCAN_CONFIG_BASE names the commit main was on before a push. HEAD^1 can be inside a push of several commits.
  if [ -n "${SCAN_CONFIG_BASE:-}" ]; then
    base=$(git rev-parse -q --verify "$SCAN_CONFIG_BASE^{commit}") || {
      echo "SCAN_CONFIG_BASE $SCAN_CONFIG_BASE is not a commit in this checkout, so the trusted configs are unknown." >&2
      exit 1
    }
  elif ! base=$(git rev-parse -q --verify HEAD^1); then
    case ${GITHUB_EVENT_NAME:-} in
      pull_request* | merge_group)
        echo "HEAD has no parent in this checkout, so the base branch's configs are unknown. Check out with fetch-depth 2 or more." >&2
        exit 1
        ;;
    esac
    base=$(git rev-parse HEAD)
  fi
  # git reads .gitattributes from this tree, for the checkout below and for gitleaks' git log alike.
  export GIT_ATTR_SOURCE=$base
  scan_repo=$PWD scan_tree=$(mktemp -d)
  git worktree add --quiet --detach "$scan_tree" HEAD
  trap 'cd "$scan_repo" && git worktree remove --force "$scan_tree"' EXIT
  for name in .gitignore .gitleaks.toml .gitleaksignore .semgrepignore osv-scanner.toml; do
    git -C "$scan_tree" rm --quiet --ignore-unmatch -- ":(glob)**/$name"
    git -C "$scan_tree" checkout "$base" -- ":(glob)**/$name" 2>/dev/null || true
  done
  cd "$scan_tree"
}

install_uv() {
  untar "https://github.com/astral-sh/uv/releases/download/$UV_VERSION/uv-x86_64-unknown-linux-gnu.tar.gz" "$UV_SHA256" \
    uv-x86_64-unknown-linux-gnu/uv
}

secrets() {
  untar "https://github.com/gitleaks/gitleaks/releases/download/v$GITLEAKS_VERSION/gitleaks_${GITLEAKS_VERSION}_linux_x64.tar.gz" \
    "$GITLEAKS_SHA256" gitleaks
  enter_head_with_base_scan_configs
  # Always name the config, so no other .gitleaks.* file in the branch can replace the built-in rules.
  local config=.gitleaks.toml
  if [ ! -f "$config" ]; then
    config=$tools/gitleaks-default.toml
    printf '[extend]\nuseDefault = true\n' >"$config"
  fi
  gitleaks git --config "$config" --log-opts="${GITLEAKS_LOG_OPTS:-HEAD^1..HEAD}" --ignore-gitleaks-allow --redact --no-banner --verbose .
}

code() {
  if [ ! -x "$tools/semgrep/bin/semgrep" ]; then
    install_uv
    uv venv --quiet --python python3 "$tools/semgrep"
    uv pip install --quiet --python "$tools/semgrep/bin/python" --require-hashes --no-deps -r "$here/semgrep-requirements.txt"
  fi
  local rules=() rule
  for rule in ${SEMGREP_RULES:?set SEMGREP_RULES to the registry rulesets, like p/default p/typescript}; do
    rules+=(--config "$rule")
  done
  enter_head_with_base_scan_configs
  # The default output prints the matched source line, so a secret would reach the job log. --vim prints the place, rule and message.
  "$tools/semgrep/bin/semgrep" scan --metrics=off --disable-version-check --error --vim "${rules[@]}" .
}

deps() {
  fetch "https://github.com/google/osv-scanner/releases/download/v$OSV_SCANNER_VERSION/osv-scanner_linux_amd64" \
    "$OSV_SCANNER_SHA256" "$tools/osv-scanner"
  chmod +x "$tools/osv-scanner"
  enter_head_with_base_scan_configs
  local config=()
  [ -f osv-scanner.toml ] && config=(--config osv-scanner.toml)
  # The resolver cannot look up a local version such as torch's +cu124, and every requirements file is fully pinned.
  osv-scanner scan source "${config[@]}" --no-resolve --recursive .
}

image() {
  local ref=${1:?image needs a local image reference}
  local out=${SBOM_DIR:-sbom}
  local name=${ref//[:\/]/-}
  untar "https://github.com/anchore/syft/releases/download/v$SYFT_VERSION/syft_${SYFT_VERSION}_linux_amd64.tar.gz" "$SYFT_SHA256" syft
  untar "https://github.com/anchore/grype/releases/download/v$GRYPE_VERSION/grype_${GRYPE_VERSION}_linux_amd64.tar.gz" "$GRYPE_SHA256" grype
  mkdir -p "$out"
  SYFT_CHECK_FOR_APP_UPDATE=false syft scan "docker:$ref" --quiet \
    -o "syft-json=$out/$name.syft.json" -o "cyclonedx-json=$out/$name.cdx.json"
  GRYPE_CHECK_FOR_APP_UPDATE=false grype "sbom:$out/$name.syft.json" --only-fixed --fail-on critical
}

lock_semgrep() {
  install_uv
  echo "semgrep==$SEMGREP_VERSION" | uv pip compile - --quiet --generate-hashes --python-version 3.12 \
    --python-platform x86_64-manylinux_2_28 --exclude-newer "$(date -u -d '7 days ago' +%Y-%m-%dT%H:%M:%SZ)" --custom-compile-command ".github/security-scan.sh lock-semgrep" \
    -o "$here/semgrep-requirements.txt"
}

case "${1:-}" in
  secrets) secrets ;;
  code) code ;;
  deps) deps ;;
  image) image "${2:-}" ;;
  lock-semgrep) lock_semgrep ;;
  *) sed -n '2,10p' "$0" >&2; exit 2 ;;
esac
