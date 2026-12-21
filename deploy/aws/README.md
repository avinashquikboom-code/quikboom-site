# QuikBoom website: hosting (`/var/www/quikboom-site`)

Runs on the shared QuikBoom AWS server, with the same layout as the other projects there.

| What | Where |
|------|-------|
| Website (Next.js standalone) | container `quikboom-site`, `127.0.0.1:8130 -> 3002` |
| Image | ECR (ap-south-1) repository `quikboom-site`, one tag per commit |
| Public entry | nginx, site file `<SITE_DOMAIN>.conf`, certificate from Let's Encrypt (renews itself) |
| Database, secrets | none |

The enquiry and newsletter forms post to the CRM API (`api.qbapp.online`) from the server side
(`API_BASE_URL` in `config.sh`).

## Deploy

Push to `main`. GitHub Actions builds the image, pushes it to ECR, writes the new tag into `config.sh` on the
server and runs `./site.sh`. The job fails if the site does not answer afterwards.

## Roll back

On the server, set `SITE_IMAGE_TAG` in `config.sh` to an older commit, then run `./site.sh`.

## First-time setup

1. Create the ECR repository `quikboom-site`, and copy this folder to `/var/www/quikboom-site` on the server.
2. Add the repository secrets listed at the top of `.github/workflows/deploy.yml`.
3. Push to `main` (or run the workflow by hand) and wait for it to pass.
4. Set `SITE_DOMAIN` in `config.sh` on the server and point its DNS A record at the server.
5. Run `./setup-domain.sh --dry-run`, then `./setup-domain.sh`.

CI does not copy this folder to the server. After changing a script here, copy it by hand, but keep the server's
`config.sh`: CI writes the image tag into it.

## Useful commands

```bash
docker ps --filter name=quikboom-site
docker logs --tail 100 quikboom-site
```
