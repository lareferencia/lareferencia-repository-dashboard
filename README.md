# LA Referencia Repository Dashboard

Interfaz React de solo lectura para consultar redes, cosechas, validaciones
y estadísticas a través del adaptador `/api/v5/dashboard`. Usa la sesión local de
Harvester y `/api/v5/me`; las cuentas y permisos se administran desde Admin Web.
La API del Dashboard requiere rol ADMIN o DASHBOARD, según la autorización del
backend. Para el resumen y las frecuencias filtradas y el XML histórico, usar el harvester del lock de plataforma (cambio `8d5575d`). Las pruebas de portada y diagnósticos están en [las evidencias del dashboard](https://github.com/lareferencia/lareferencia-repository-dashboard/tree/5746371fa79d12d3aa9e386244ae2a72fe1a116a/docs/evidencias/).

## Compilación

Desde la raíz del workspace de plataforma, después de `githelper init`:

```bash
mvn -pl lareferencia-repository-dashboard package
# Alternativa con Node 22 dentro de Docker:
./build-dashboard.sh
```

El POM hereda la versión de `lareferencia-parent`, instala Node 22.14.0/npm 10.9.2,
sincroniza los archivos npm y ejecuta `npm ci` y `npm run build` en `web/`.
Publica las variantes en `lareferencia-lrharvester-app/dashboard-static/{en,es,pt}/`.
El JavaScript compartido se publica en `dashboard-static/assets/`. El código de Angular se conserva en `angular/` como referencia histórica.

En Docker de desarrollo, `./Docker/docker-dev.sh build dashboard` publica los estáticos que sirve el harvester. Para generar un ZIP aislado, usar el perfil Maven `-Pdashboard-react`.

El build completo `./build.sh lareferencia` incluye también Admin React y Java.
Los directorios estáticos de Admin y Dashboard son independientes.

## Acceso

Consulta cómo [activar o desactivar los módulos](docs/CONFIGURATION.md#enable-or-disable-modules), [configurar las estadísticas de uso](docs/CONFIGURATION.md#usage-statistics) y [asignar acceso a repositorios](docs/CONFIGURATION.md#accounts-and-api-access) en la guía de configuración en inglés.

Para trabajar en el código, la revisión técnica reúne los puntos de entrada, los cambios de mantenimiento y las pruebas de regresión. [Revisión del dashboard React](docs/CODE_REVIEW.md)

Harvester sirve el Dashboard bajo `/dashboard/` (redirige a `/dashboard/es/`).
En Compose normal se accede por `http://localhost:8090/dashboard/es/`; en Docker
Dev aislado por `http://localhost:8190/dashboard/es/` o por el gateway
`http://dashboard.localhost:8188/dashboard/es/`. El gateway permite solo las rutas
de autenticación y lectura necesarias; no ofrece el API administrativo de React.

Referencias: [Docker Dev](../docs/DOCKER_DEV.md),
[autenticación](../docs/AUTHENTICATION.md), [workspace](../githelper.md).

## Publicación

Las releases se coordinan desde el repositorio de plataforma. Este repositorio
ejecuta CI en los PR y en main, usando el lockfile de `web/`, las pruebas Vitest y el build de Vite; guarda
el build como artefacto de Actions y no crea releases independientes al mergear
cambios de documentación o numeración.
