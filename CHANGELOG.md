# Changelog — Encuesthik_Frontend

Todos los cambios relevantes de este proyecto se documentan aquí.
El formato sigue [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/) y el versionado es [semántico](https://semver.org/lang/es/) (MAJOR.MINOR.PATCH).

| Versión | Entrega del curso | Resumen |
|---|---|---|
| 1.2.0 | Entrega final | Pruebas con Vitest, segundo servicio de CI (CircleCI) y publicación en GHCR |
| 1.0.0 | Entrega 1 | Contenerización con Docker + Nginx y primer CI en GitHub Actions |
| 0.1.0 | — | Aplicación base (sin contenedores) |

La Entrega 2 (Jenkins) no cambió el código de este repositorio: el `Jenkinsfile` vive en `sistema-encuestas-back`, clona este repositorio, construye su imagen y verifica su comunicación con el backend. Por eso no hay una versión 1.1.0 propia.

## [1.2.0] - 2026-12-07 (Entrega final)

### Añadido
- `.circleci/config.yml`: segundo servicio de CI en la nube. Corre las pruebas, construye la imagen y la publica en GitHub Container Registry (`ghcr.io/ktalesun/encuesthik-web`) en `main` y en las etiquetas de versión.
- Pruebas unitarias con Vitest y jsdom (de 0 a 6): utilidad `cn` y `AuthService` (inicio y cierre de sesión en `localStorage`).
- GitHub Actions: nuevo job `test-frontend` que ejecuta las pruebas antes de construir la imagen.
- Script `pnpm test`, este `CHANGELOG.md` y las etiquetas de versión en GitHub.
- Sección del README que apunta al pipeline de Jenkins del backend.

## [1.0.0] - 2026-11-10 (Entrega 1)

### Añadido
- `10f76f8` Contenerización: Dockerfile multi-etapa (build con Node + servido con Nginx) y `docker-compose.yml` que se une a la red del backend.
- `35c758e` Manejo de variables de entorno para ambientes productivos.
- `021212d` Workflow de GitHub Actions que construye la imagen en cada push y pull request.
- `67eb80a` Documentación de Docker en el README.

### Corregido
- `c2b17f7` Creación de usuarios y archivo de workspace de pnpm.
- `a7d0a4e` Mapeo del `empresaId` leído desde `localStorage` en las llamadas al backend.
- `e8f6cab` URL del repositorio en el README.

## [0.1.0] - 2025-12-01 (aplicación base)

### Añadido
- `6cded6f` Primer commit del frontend (React 18 + Vite + Tailwind).
- `b26f29c`, `1e6fad2`, `757c397` Configuración de Tailwind CSS, Vite y Prettier.
- `71cd514` Contexto de autenticación y servicios.
- `439a53b`, `2d6b31e` Gestión de usuarios y enlace público de encuestas en el Dashboard.
- `d30659c` Estados de encuesta en el editor.
- `0d48482` Documentación del módulo de respuestas y reportes.
- `ded2196` Mejoras de la pantalla de Reportes.
- `8d58e4f` Compartir encuestas por WhatsApp.

### Corregido
- `48a8d9b` Opción "todas" y permisos en Reportes y en el editor.
- `a3b6956` Estructura HTML y título del `index.html`.
- `4a6a701` Importación sin uso en la encuesta pública.
