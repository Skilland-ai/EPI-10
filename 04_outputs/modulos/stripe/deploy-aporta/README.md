# Portada y web de compra del entorno de Aporta

Dos piezas del entorno de uso diario de EPI10 que viven en este repo. El resto del entorno (orquestador, generador, puerta, Caddy y Odoo) está en `Skilland-ai/epi10-orquestador` y `Skilland-ai/epi10-odoo-pruebas`, y su manual es `deploy/aporta/README.md` del orquestador.

| Pieza | Dirección | Qué es | Código |
| --- | --- | --- | --- |
| Portada | `https://aporta-epi10.com` | La página de inicio del equipo: botones a Odoo, al generador y a la guía rápida. HTML, CSS y JS estáticos, sin compilar | `portada/`, `portada.caddy` |
| Web de compra | `https://compra.aporta-epi10.com` | La compra de prueba de «NutriWell · DEMO» con el **sandbox** de Stripe. Next.js 16 (React 19) en Node 22, con Redis para el registro de compras | `../app/`, `Dockerfile`, `compose.yaml`, `compra.caddy`, `configurar-webhook.mjs` |

**Estado (29 nov 2026):** en uso en el VPS de Skilland. Stripe va **solo en modo prueba**: `vps.sh` se niega a arrancar con una clave que no empiece por `sk_test_`. Cuando el entorno pase a la cuenta de AWS de EPI10 y Stripe a la cuenta de EPI10 (CON-20), la web de compra se sustituye por la web de la fase 2; la portada se mantiene con el dominio nuevo.

## Dónde corre

En el VPS, bajo `/srv/epi10-aporta/`:

```text
portada/            ficheros de portada/ y descargas/ (ZIP de los dos casos de práctica)
compra/app/         copia de ../app sin .env, node_modules ni artefactos
compra/             Dockerfile, compose.yaml, vps.sh, configurar-webhook.mjs y .env (600)
caddy/conf.d/       portada.caddy y compra.caddy, copiados por vps.sh
```

La web de compra son tres contenedores (`compose.yaml`, proyecto `epi10-compra`): `web` (Next.js), `kv-rest` (pasarela REST compatible con Upstash) y `redis` (con `appendonly`). Solo `web` está en la red común `epi10-aporta`, por la que le llega Caddy. Caddy pide permiso a la puerta antes de servir cualquiera de los dos sitios.

## Desplegar

Desde un equipo con este repo, el del orquestador al lado y acceso a `ssh skilland-vps`:

```bash
ORQUESTADOR=/ruta/a/epi10-orquestador 04_outputs/modulos/stripe/deploy-aporta/desplegar.sh
```

Se lanza después de `deploy/aporta/redesplegar.sh` del orquestador, que deja la base común (Caddy y la red). Se puede repetir.

1. Copia la app y los ficheros de despliegue al VPS, sin `.env` ni dependencias.
2. Si el VPS aún no tiene clave de Stripe, la toma de la demo que corre en hermes-node (`epi10-demo-app-1`) sin mostrarla. En otra máquina, escribe a mano `STRIPE_SECRET_KEY=sk_test_…` en `compra/.env`.
3. Copia la portada y crea los ZIP de los casos de práctica desde `test/fixtures/informes/casos-demo` del orquestador.
4. En el VPS, `vps.sh`: genera los secretos que faltan, construye la imagen, crea el receptor de avisos en el sandbox de Stripe (`configurar-webhook.mjs`, solo la primera vez), arranca los contenedores y recarga Caddy tras validar su configuración.

## Configurar

`compra/.env` en el VPS (600). `vps.sh` genera lo que falta y nunca lo imprime.

| Variable | Qué es |
| --- | --- |
| `STRIPE_SECRET_KEY` | Clave **de prueba** del sandbox de Stripe. Obligatoria |
| `STRIPE_WEBHOOK_SECRET` | Secreto de firma del receptor `/api/webhooks/stripe`. Lo crea `configurar-webhook.mjs` |
| `DEMO_COOKIE_SECRET` | Firma de la cookie que asocia la compra al navegador |
| `KV_REST_API_URL`, `KV_REST_API_TOKEN` | Acceso a Redis por la pasarela REST |

La portada no tiene configuración: los enlaces a los otros sitios están en `portada/index.html` y `portada/portada.js`.

## Arrancar y parar

```bash
# En el VPS:
cd /srv/epi10-aporta/compra
docker compose ps
docker compose restart web
docker compose logs --tail 100 web
```

Los tres contenedores tienen `restart: unless-stopped`. La portada la sirve Caddy directamente: no tiene proceso propio.

## Copias

- **Portada:** no tiene datos. Se reconstruye desde el repo.
- **Web de compra:** Redis guarda el registro de compras de prueba (volumen `epi10-compra_redis-datos`). Son datos del sandbox: no entran en la copia diaria y no hace falta conservarlos. Stripe conserva las sesiones de pago.
- **Secretos:** `compra/.env` sí entra en la copia diaria cifrada del entorno (`deploy/aporta/copias/` del orquestador).

## Actualizar

- **Dependencias de la web:** `npm outdated` en `../app`, después `npm run build:vercel` y las pruebas de `../app/tests`. Las versiones están fijadas en `package.json`.
- **Imágenes:** `node:22-bookworm-slim`, `redis:7.4-alpine` y `hiett/serverless-redis-http:0.0.10`, fijadas en `Dockerfile` y `compose.yaml`.
- **Portada:** editar `portada/` y probarla con [`portada-prueba/`](portada-prueba/README.md) en hermes-node antes de desplegar.

## Antes de producción

- Sustituir la clave de prueba por la de la cuenta de Stripe de EPI10 y quitar la comprobación de `sk_test_` solo cuando se decida cobrar de verdad.
- `configurar-webhook.mjs` lleva fijos la dirección del receptor y la cuenta del sandbox: hay que cambiarlos para el dominio y la cuenta nuevos.
- Las compras de prueba crean hoy un caso entre los reales del equipo: decidir qué hacer con ellas antes del traslado.
