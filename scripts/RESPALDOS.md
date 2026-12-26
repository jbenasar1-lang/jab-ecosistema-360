# Respaldo de datos de JAB en Servidor360
En el plan gratuito de Supabase, mantené copias externas. Este script exporta exclusivamente las tres tablas JAB: pedidos, consultas y catálogo. No altera registros, no descarga desde una web pública, no guarda credenciales en GitHub y no borra copias antiguas.
 
## Instalación
- En Debian, instalar el cliente PostgreSQL compatible con la versión del servidor, desde paquetes oficiales. Verificar con `pg_dump --version` y confirmar que no sea anterior al servidor.
- Crear un usuario local de respaldo y un directorio privado en DATOS360 (modo 0700), fuera de carpetas Samba públicas. Mantener el disco cifrado o las copias en almacenamiento cifrado.
- Configurar el servicio local `jab360_backup` en `~/.pg_service.conf` con host, puerto, base, usuario y TLS (sslmode=require) de la conexión Session Pooler de Supabase. Obtener los datos desde Connect en el proyecto tecnologia360; **no** usar Job360. La contraseña debe estar únicamente en `~/.pgpass` (modo 0600), nunca en GitHub ni en un comando de chat. Preferir un usuario PostgreSQL de solo lectura limitado a las tres tablas, configurado y probado antes de activar el trabajo.
- Descargar este script al servidor y otorgarle permisos 0700. Ejecutarlo primero manualmente con `JAB_BACKUP_DIR=/ruta/privada/JAB ./backup-jab.sh`.
- Comprobar el resultado con `sha256sum -c archivo.dump.sha256`. Probar la restauración en una base aislada con esquema JAB compatible (nunca directamente en producción). Este es un respaldo lógico selectivo: no sustituye una copia de Auth, Storage ni de todas las funciones/configuración del proyecto.
- Después de verificar la primera copia, crear una tarea cron diaria, por ejemplo: `30 2 * * * JAB_BACKUP_DIR=/ruta/privada/JAB /ruta/privada/backup-jab.sh >> /ruta/privada/backup.log 2>&1`. Ajustá las rutas reales y mantené el registro privado.
- No se elimina ningún respaldo automáticamente; definir retención después de verificar las copias. Conservar otra copia cifrada fuera del servidor.
 
Estado: el script está disponible; la instalación, las credenciales y el primer respaldo deben verificarse en Servidor360. La exportación JSON del panel sigue disponible para el administrador.
