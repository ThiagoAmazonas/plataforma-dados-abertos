#!/usr/bin/env sh
set -eu

OUTPUT_DIR="${BACKUP_DIR:-./backups}"
STAMP="$(date -u +%Y%m%dT%H%M%SZ)"
mkdir -p "$OUTPUT_DIR"

docker compose exec -T postgres \
  pg_dump -U dados -d dados_abertos --format=custom \
  > "$OUTPUT_DIR/dados-abertos-$STAMP.dump"

echo "$OUTPUT_DIR/dados-abertos-$STAMP.dump"
