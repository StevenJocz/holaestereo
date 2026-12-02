#!/usr/bin/env bash
set -Eeuo pipefail

# Se ejecuta en el checkout dedicado del servidor, con .env y .env.docker locales.
cd "$(dirname "${BASH_SOURCE[0]}")/.."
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

# Verifica que el sitio responde antes de dar el despliegue por bueno.
set -a; . ./.env; set +a
code=000
for _ in $(seq 1 45); do
  code=$(curl -s -o /dev/null -m 5 -w '%{http_code}' "http://127.0.0.1:${HOLAESTEREO_PORT:-3310}/" || true)
  [[ $code =~ ^[23] ]] && break
  sleep 2
done
[[ $code =~ ^[23] ]] || { echo "El sitio no responde tras el despliegue (HTTP $code)." >&2; docker compose logs --tail 30 holaestereo-web >&2; exit 1; }

mkdir -p "$state_dir"
printf '%s\n' "$deployment_id" > "$state_file.tmp"
mv "$state_file.tmp" "$state_file"
echo "Desplegada la revisión $revision"
