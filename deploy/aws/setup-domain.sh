#!/usr/bin/env bash
# ============================================================================
# QuikBoom website: install the nginx site for SITE_DOMAIN (+ SITE_ALIAS) and get
# its Let's Encrypt certificate. Run once, after the first deploy.
#
#   ./setup-domain.sh --dry-run   check DNS and validate with Let's Encrypt staging only
#   ./setup-domain.sh             do it
#
# It only creates a new site file. If another project already serves the name, it stops.
# ============================================================================
set -euo pipefail
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
# shellcheck source=./_lib.sh
source "${SCRIPT_DIR}/_lib.sh"

[[ -n "${SITE_DOMAIN}" && "${SITE_DOMAIN}" != "none" ]] || die "set SITE_DOMAIN in config.sh first"
NAMES=("${SITE_DOMAIN}")
[[ -z "${SITE_ALIAS}" ]] || NAMES+=("${SITE_ALIAS}")
AVAIL="/etc/nginx/sites-available/${SITE_DOMAIN}.conf"
ENABLED="/etc/nginx/sites-enabled/${SITE_DOMAIN}.conf"
CERT_ARGS=(--cert-name "${SITE_DOMAIN}" --non-interactive --agree-tos --account "${CERTBOT_ACCOUNT}")
for n in "${NAMES[@]}"; do CERT_ARGS+=(-d "${n}"); done

# ---- 1. Never take over a name that another site on this server already serves ------
for n in "${NAMES[@]}"; do
  for f in /etc/nginx/sites-enabled/*.conf; do
    [[ "${f}" == "${ENABLED}" ]] && continue
    if sed 's/#.*//' "${f}" | grep -E '^[[:space:]]*server_name[[:space:]]' | tr -s ' \t;' '\n' | grep -Fxq "${n}"; then
      die "${n} is already served by ${f}"
    fi
  done
done

# ---- 2. DNS must point here (a failed validation burns Let's Encrypt rate limits) ----
MY_IP="$(curl -fsS -m 8 https://checkip.amazonaws.com | tr -d '[:space:]')"
for n in "${NAMES[@]}"; do
  for r in 1.1.1.1 8.8.8.8; do
    dig +short "${n}" A "@${r}" +time=3 +tries=2 | grep -Fxq "${MY_IP}" \
      || die "DNS: ${n} does not point at ${MY_IP} (asked ${r}); add an A record and re-run"
  done
  log "DNS ok: ${n} -> ${MY_IP}"
done

if [[ "${1:-}" == "--dry-run" ]]; then
  sudo certbot certonly --webroot -w /var/www/certbot --dry-run "${CERT_ARGS[@]}"
  log "Dry run passed, nothing was changed"
  exit 0
fi

# ---- 3. nginx site (skipped when certbot already manages it) --------------------------
if [[ -f "${AVAIL}" ]] && grep -q "listen 443" "${AVAIL}"; then
  log "HTTPS site already installed for ${SITE_DOMAIN}, leaving ${AVAIL} as it is"
else
  log "Installing nginx site ${AVAIL}"
  sed -e "s|@DOMAIN@|${SITE_DOMAIN}|g" -e "s|@NAMES@|${NAMES[*]}|g" -e "s|@PORT@|${SITE_HOST_PORT}|g" \
    "${SCRIPT_DIR}/nginx/site.conf.template" | sudo tee "${AVAIL}" >/dev/null
  sudo ln -sfn "${AVAIL}" "${ENABLED}"
  # A broken file would block reloads for every other site, so unlink it again on failure.
  sudo nginx -t || { sudo rm -f "${ENABLED}"; die "nginx config test failed, site link removed"; }
  sudo systemctl reload nginx
fi

# ---- 4. Certificate + redirect to HTTPS --------------------------------------------------
sudo certbot --nginx --redirect --keep-until-expiring "${CERT_ARGS[@]}"
sudo nginx -t
sudo systemctl reload nginx

sleep 2
for n in "${NAMES[@]}"; do
  log "https://${n}/ -> HTTP $(curl -s -o /dev/null -m 15 -w '%{http_code}' "https://${n}/" || true)"
done
