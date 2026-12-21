#!/usr/bin/env bash
# QuikBoom website: start (or restart) the container from the pinned image.
# No env file and no secrets. Published on 127.0.0.1:${SITE_HOST_PORT} only.
set -euo pipefail
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
# shellcheck source=./_lib.sh
source "${SCRIPT_DIR}/_lib.sh"

require_image
ensure_network
remove_container "${SITE_CONTAINER}"

log "Starting ${SITE_CONTAINER} (mem=${SITE_MEMORY}, no swap) on 127.0.0.1:${SITE_HOST_PORT}"
docker run -d \
  --name "${SITE_CONTAINER}" \
  --network "${DOCKER_NETWORK}" \
  --restart unless-stopped \
  --memory "${SITE_MEMORY}" \
  --memory-swap "${SITE_MEMORY_SWAP}" \
  --oom-score-adj "${SITE_OOM_SCORE_ADJ}" \
  --pids-limit "${SITE_PIDS_LIMIT}" \
  --cpus "${SITE_CPUS}" \
  --log-driver json-file --log-opt max-size=10m --log-opt max-file=3 \
  --health-cmd "node -e \"require('http').get('http://127.0.0.1:'+process.env.PORT+'/',r=>process.exit(r.statusCode<400?0:1)).on('error',()=>process.exit(1))\"" \
  --health-interval 30s --health-timeout 5s --health-retries 3 --health-start-period 20s \
  -p "127.0.0.1:${SITE_HOST_PORT}:${SITE_CONTAINER_PORT}" \
  -e NODE_ENV="${NODE_ENV}" \
  -e NODE_OPTIONS="--max-old-space-size=${SITE_NODE_HEAP_MB}" \
  -e PORT="${SITE_CONTAINER_PORT}" \
  -e HOSTNAME="0.0.0.0" \
  -e API_BASE_URL="${API_BASE_URL}" \
  "${SITE_IMAGE}" >/dev/null
