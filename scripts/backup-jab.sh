#!/usr/bin/env bash
# Backup de datos de JAB. Ejecutar en un servidor privado, no en Pages/GitHub Actions.
set -Eeuo pipefail
umask 077
: "${JAB_BACKUP_DIR:?Definí JAB_BACKUP_DIR con una ruta privada existente}"
: "${PGSERVICE:=jab360_backup}"
export PGSERVICE
export PGCONNECT_TIMEOUT=15
for cmd in pg_dump pg_restore sha256sum flock mktemp; do command -v "$cmd" >/dev/null || { echo "Falta $cmd" >&2; exit 1; }; done
[[ -d "$JAB_BACKUP_DIR" && -w "$JAB_BACKUP_DIR" ]] || { echo "Directorio no disponible" >&2; exit 1; }
cd -- "$JAB_BACKUP_DIR"
# El usuario del respaldo debe ser el único con permiso de acceso a esta carpeta.
[[ "$(stat -c '%a' .)" == 700 ]] || { echo "El directorio debe tener permisos 0700" >&2; exit 1; }
exec 9>.jab-backup.lock
flock -n 9 || { echo "Ya hay un respaldo en ejecución" >&2; exit 1; }
stamp="$(date -u +%Y%m%dT%H%M%SZ)"
final="jab360-${stamp}.dump"
tmp="$(mktemp .jab360.XXXXXXXX)"
trap 'rm -f -- "$tmp"' EXIT
pg_dump --no-password --format=custom --no-owner --no-privileges --enable-row-security \
  --table=public.jab_pedidos --table=public.jab_consultas --table=public.jab_catalogo --table=public.jab_caja --table=public.jab_inventario --table=public.jab_costos --table=public.jab_stock_historial \
  --file="$tmp"
[[ -s "$tmp" ]]
# Verificar lista de objetos y legibilidad (no restaura ni modifica producción).
listing="$(pg_restore --list "$tmp")"
for table in jab_pedidos jab_consultas jab_catalogo jab_caja jab_inventario jab_costos jab_stock_historial; do
  grep -q "TABLE DATA public $table " <<<"$listing" || { echo "Falta tabla $table" >&2; exit 1; }
done
pg_restore --data-only --file=/dev/null "$tmp"
mv -- "$tmp" "$final"
sha256sum "$final" >"$final.sha256"
echo "Respaldo JAB completado: $final"
