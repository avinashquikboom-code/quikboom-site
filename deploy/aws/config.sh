#!/usr/bin/env bash
# ============================================================================
# QuikBoom website (quikboom-site): non-secret deploy settings.
# Sourced by every other *.sh script in this folder. Edit values here only.
#
# NOT synced by CI: this folder is copied to the server by hand once. CI only
# rewrites the pinned lines (ECR_REGISTRY, SITE_IMAGE_TAG) over SSH and then
# runs site.sh.
# ============================================================================
set -euo pipefail

# ---- Image (both lines pinned by CI, do not edit by hand) ----------------------
export ECR_REGISTRY="none"
export SITE_IMAGE_TAG="none"
export AWS_REGION="${AWS_REGION:-ap-south-1}"
export SITE_ECR_REPOSITORY="quikboom-site"
export SITE_IMAGE="${ECR_REGISTRY}/${SITE_ECR_REPOSITORY}:${SITE_IMAGE_TAG}"

# ---- Paths -----------------------------------------------------------------
export DEPLOY_DIR="${DEPLOY_DIR:-/var/www/quikboom-site}"

# ---- Domain / TLS ----------------------------------------------------------
# Public name of the site, and an optional second name served the same way ("" = none).
export SITE_DOMAIN="none"
export SITE_ALIAS=""
# The server has two certbot accounts; certbot stops and asks unless one is named.
export CERTBOT_ACCOUNT="${CERTBOT_ACCOUNT:-dfa9553d2c0a056bdbe52585fdadf8bd}"

# ---- Container -------------------------------------------------------------
export DOCKER_NETWORK="quikboom-site-net"
export SITE_CONTAINER="quikboom-site"
export SITE_CONTAINER_PORT="3002"         # matches the Dockerfile PORT; never 3000 (see Dockerfile)
export SITE_HOST_PORT="8130"              # nginx -> 127.0.0.1:8130, not public

# The server is small and shared: hard RAM cap, no swap, killed first if the host runs out.
export SITE_MEMORY="256m"
export SITE_MEMORY_SWAP="256m"
export SITE_NODE_HEAP_MB="160"
export SITE_OOM_SCORE_ADJ="500"
export SITE_PIDS_LIMIT="128"
export SITE_CPUS="0.75"

# ---- Runtime (non-secret) ---------------------------------------------------
export NODE_ENV="production"
# CRM API that receives the enquiry and newsletter forms (called from the server side).
export API_BASE_URL="https://api.qbapp.online/api/v1"
