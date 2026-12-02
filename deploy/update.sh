#!/usr/bin/env bash
set -Eeuo pipefail

# Se ejecuta en el checkout dedicado del servidor, con .env y .env.docker locales.
cd "$(dirname "${BASH_SOURCE[0]}")/.."
mkdir -p /var/lib/holaestereo
exec > >(tee -a /var/lib/holaestereo/deploy.log) 2>&1
echo "=== $(date -u +%FT%TZ) deploy uid=$(id -u) ==="
exec 9>/var/lock/holaestereo-deploy.lock
flock -w 900 9 || { echo 'Otro despliegue no terminó en 15 min.' >&2; exit 1; }

[[ -f .env && -f .env.docker ]] || { echo 'Faltan .env o .env.docker.' >&2; exit 1; }
[[ $(git branch --show-current) == main ]] || { echo 'El checkout debe estar en main.' >&2; exit 1; }
[[ -z $(git status --porcelain --untracked-files=no) ]] || { echo 'Hay cambios locales; se cancela el despliegue.' >&2; exit 1; }

git fetch --quiet origin main
git merge --ff-only origin/main
revision=$(git rev-parse HEAD)
config_hash=$(cat .env .env.docker | sha256sum | cut -d " " -f 1)
deployment_id="$revision $config_hash"
state_dir=/var/lib/holaestereo
state_file="$state_dir/deployed-revision"
if [[ -f "$state_file" ]] && [[ $(cat "$state_file") == "$deployment_id" ]]; then
  echo 'El sitio ya está actualizado.'
  exit 0
fi

docker compose config --quiet
docker compose build holaestereo-web
grep -Eq '^DATABASE_URL=.+' .env.docker || { echo 'Falta DATABASE_URL en .env.docker.' >&2; exit 1; }
docker compose run --rm --no-deps holaestereo-web node scripts/migrate.mjs
docker compose up -d --no-deps holaestereo-web

# Verifica el healthcheck del contenedor antes de dar el despliegue por bueno.
# No usa curl a 127.0.0.1: dentro del runner (contenedor) esa dirección no es el servidor.
health=starting
for _ in $(seq 1 60); do
  health=$(docker inspect -f '{{if .State.Health}}{{.State.Health.Status}}{{else}}none{{end}}' holaestereo-web 2>/dev/null || echo missing)
  echo "health=$health"
  [[ $health == healthy ]] && break
  sleep 3
done
[[ $health == healthy ]] || { echo "El contenedor no quedó healthy (estado: $health)." >&2; docker compose logs --tail 30 holaestereo-web >&2; exit 1; }

mkdir -p "$state_dir"
printf '%s\n' "$deployment_id" > "$state_file.tmp"
mv "$state_file.tmp" "$state_file"
echo "Desplegada la revisión $revision"
