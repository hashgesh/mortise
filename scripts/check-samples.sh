#!/usr/bin/env bash
# Runs the lesson samples through real compilers. Languages that are not installed are skipped.
# Usage: check-samples.sh [java|cs|ts|py|go|cpp|rs]   (all in parallel if omitted)
cd "$(dirname "$0")/.." || exit 1
if [ -z "$1" ]; then
  pids=(); fail=0
  for e in java cs ts py go cpp rs; do bash "scripts/check-samples.sh" "$e" & pids+=($!); done
  for p in "${pids[@]}"; do wait "$p" || fail=1; done
  exit $fail
fi
root=$PWD; tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT; bad=0; declare -A count
export DOTNET_CLI_TELEMETRY_OPTOUT=1 DOTNET_NOLOGO=1
if [ "$1" = cs ] && command -v dotnet >/dev/null; then (cd "$tmp" && dotnet new classlib -o cs >/dev/null && rm cs/Class1.cs); fi
for f in src/content/samples/*/*."$1".txt; do
  src=${f%.txt}; ext=${src##*.}; d=$tmp/work; rm -rf "$d"; mkdir "$d"
  file=$d/sample.$ext; cp "$f" "$file"
  case $ext in
    java) tool=javac; run() { javac -d "$d/out" "$file" 2>&1 | grep -v '^Picked up'; return "${PIPESTATUS[0]}"; } ;;
    go) tool=go; run() { (cd "$d" && printf 'module sample\ngo 1.21\n' > go.mod && go vet . && test -z "$(gofmt -l .)"); } ;;
    cpp) tool=g++; run() { g++ -std=c++17 -Wall -fsyntax-only "$file"; } ;;
    rs) tool=rustc; run() { rustc --edition 2021 --crate-type lib --emit=metadata --out-dir "$d" -D warnings -A dead_code "$file"; } ;;
    py) tool=python3; run() { python3 -I "$file"; } ;;
    ts) tool=npx; run() { (echo 'export {};' >> "$file"; cp "$file" "$root/.sample.ts"; npx tsc --noEmit --strict --target es2022 --module nodenext --types node "$root/.sample.ts"; r=$?; rm "$root/.sample.ts"; exit $r); } ;;
    cs) tool=dotnet; run() { cp "$file" "$tmp/cs/s.cs"; (cd "$tmp/cs" && dotnet build -v q --nologo); } ;;
  esac
  command -v $tool >/dev/null || { echo "$ext: $tool not found, skipped"; break; }
  if out=$(run 2>&1); then count[$ext]=$((${count[$ext]:-0} + 1)); else echo "FAILED $f"; echo "$out" | head -8; bad=1; fi
done
for k in "${!count[@]}"; do echo "$k: ${count[$k]} samples passed"; done
exit $bad
