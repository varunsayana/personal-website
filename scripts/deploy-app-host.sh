#!/usr/bin/env bash
set -euo pipefail

cd "$(git rev-parse --show-toplevel)"
archive=$(mktemp)
trap 'rm -f "$archive"' EXIT

git ls-files -co --exclude-standard -z |
  perl -0ne 'print if -f substr($_, 0, -1)' |
  COPYFILE_DISABLE=1 tar -czf "$archive" --null -T -

scp "$archive" main@app-host:portfolio-source.tgz
ssh -t main@app-host 'sudo sh -ec "
  cd /srv/portfolio/app
  tar -xzf /home/main/portfolio-source.tgz
  docker compose up -d --build --wait
"'
