#!/usr/bin/env bash
# QuikBoom website: shared shell helpers, sourced by the other *.sh scripts.
set -euo pipefail
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
# shellcheck source=./config.sh
source "${SCRIPT_DIR}/config.sh"

log()  { printf '\033[1;34m[quikboom-site]\033[0m %s\n' "$*"; }
die()  { printf '\033[1;31m[quikboom-site] ERROR:\033[0m %s\n' "$*" >&2; exit 1; }

# Refuse to run before CI has produced and pinned an image.
require_image() {
  [[ -n "${SITE_IMAGE_TAG}" && "${SITE_IMAGE_TAG}" != "none" && "${ECR_REGISTRY}" != "none" ]] \
    || die "no image pinned in config.sh yet; run the repo's GitHub Actions workflow once"
}

ecr_login() {
  command -v aws >/dev/null 2>&1 || die "aws CLI not found on server"
  log "Logging in to ECR"
  aws ecr get-login-password --region "${AWS_REGION}" \
    | docker login --username AWS --password-stdin "${ECR_REGISTRY}"
}

ensure_network() {
  docker network inspect "${DOCKER_NETWORK}" >/dev/null 2>&1 \
    || docker network create "${DOCKER_NETWORK}" >/dev/null
}

remove_container() {
  if docker ps -a --format '{{.Names}}' | grep -qx "$1"; then
    log "Removing existing container: $1"
    docker rm -f "$1" >/dev/null
  fi
}
