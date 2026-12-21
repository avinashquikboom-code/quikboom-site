#!/usr/bin/env bash
# QuikBoom website: deploy the image pinned in config.sh. Called by CI.
# By hand:  cd /var/www/quikboom-site && ./site.sh
# The image is pulled first, so a failed pull leaves the running site alone.
set -euo pipefail
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
# shellcheck source=./_lib.sh
source "${SCRIPT_DIR}/_lib.sh"

require_image
ecr_login
log "Pulling ${SITE_IMAGE}"
docker pull -q "${SITE_IMAGE}"
bash "${SCRIPT_DIR}/start-site.sh"

for _ in $(seq 1 20); do
  if curl -fsS -m 5 -o /dev/null "http://127.0.0.1:${SITE_HOST_PORT}/"; then
    log "Deployed: ${SITE_IMAGE}"
    docker image prune -f >/dev/null || true
    exit 0
  fi
  sleep 2
done
docker logs --tail 60 "${SITE_CONTAINER}" || true
die "${SITE_CONTAINER} does not answer on 127.0.0.1:${SITE_HOST_PORT}"
