# Runbook · Del VPS `aporta-epi10.com` a la cuenta de AWS de EPI10

_29 nov 2026 · Skilland · Para ejecutar cuando estén la cuenta de AWS, la licencia de Odoo y el DNS_

**Objetivo:** que Carmen, Aitor y Andrea pasen a `app.epi10.es` sin perder nada de lo que han metido en `aporta-epi10.com`, y que el VPS de Skilland deje de tener datos de EPI10.

**La idea que lo hace fácil:** el dominio cambia. `app.epi10.es` se monta y se prueba entero mientras el equipo sigue trabajando en `aporta-epi10.com`. No hay un cambio de DNS arriesgado. El corte consiste en congelar el VPS, copiar, restaurar en AWS y avisar al equipo de la dirección nueva.

## Calendario propuesto

| Cuándo | Qué | Quién |
| --- | --- | --- |
| Semana del 30 nov, antes del puente | Sesión de contratación: cuenta de AWS y una licencia de Odoo (`checklist_sesion_contratacion.md`) | Carmen y Raúl |
| El mismo día, en asíncrono | Cajas, IP, SES y petición de DNS | Skilland y Publiservic |
| 2 y 4 dic | Trainings, **en `aporta-epi10.com`** (no se mueve nada antes) | Raúl |
| 9 a 15 dic (4-5 días de trabajo) | Montaje y ensayo en AWS (fases 1 y 2) | Skilland |
| **Vie 18 dic, de 15:00 a 19:00 (Canarias)** | **Corte** (fase 3). Sábado 19, de colchón | Skilland |
| Lun 21 dic | El equipo trabaja en `app.epi10.es` | Equipo de EPI10 |
| Hasta el 18 ene | `aporta-epi10.com` redirige a la dirección nueva y el VPS se queda congelado | Skilland |
| Desde el 21 dic, cuando todo esté en marcha | Traspaso de Stripe a la cuenta de EPI10 (fase 6) | EPI10 y Skilland |

## Fase 0 · Requisitos (no empieza nada sin esto)

- [ ] Cuenta de AWS con `skilland-mantenimiento` y MFA activo.
- [ ] Código de suscripción de Odoo Enterprise y acceso a la descarga.
- [ ] Registros DNS creados y resolviendo (`dig +short app.epi10.es` devuelve la IP de la caja 1).
- [ ] SES fuera del sandbox. Si no ha llegado, se monta igual y el correo se activa después.
- [ ] Rama `direccion/odoo20` de `epi10-odoo-pruebas` revisada (ver `ensayo_odoo20.md`).
- [ ] **El Word del borrador fuera de Odoo** (aviso de `arquitectura_aws.md`, sección 4), si Raúl lo aprueba. Se despliega antes en `aporta-epi10.com` por el camino de siempre: réplica, recorridos y redespliegue.

## Fase 1 · Montaje en AWS (días 1 a 3)

1. **Base de las dos cajas** (Debian 12):
   - usuario `epi10` con clave SSH, sin contraseña y sin entrada de `root`;
   - actualizaciones de seguridad automáticas;
   - 2 GB de swap;
   - Docker con el plugin de Compose;
   - nftables;
   - hora en UTC.
2. **Túnel WireGuard** entre las cajas: caja 1 = `10.10.0.1`, caja 2 = `10.10.0.2`. Reglas de nftables de `arquitectura_aws.md`, sección 4. Comprobar desde la caja 2 que la 8069 de la caja 1 responde por `wg0` y **no** por la IP privada ni por la pública.
3. **Despliegue nuevo `deploy/epi10-aws/`** en `epi10-orquestador`, rama `direccion/epi10-aws`:
   - es una copia de `deploy/aporta/` con el dominio como variable y un papel por caja (ver «Cambios en el código»);
   - **`deploy/aporta/` no se toca**: sigue sirviendo el VPS hasta el corte.
4. **Caja 1:** Caddy, puerta, portada y **Odoo 20 Enterprise**.
   - Imagen propia: imagen oficial de Odoo 20 más los addons de Enterprise de la suscripción. Ver `ensayo_odoo20.md`, apartado Enterprise.
   - Base vacía con `arranque.sh`, `epi10_ui` de la rama `direccion/odoo20` y `roles.py` adaptado.
   - **Registrar la base** con el código de suscripción: banner del panel de aplicaciones. Si va bien, se pone verde con la fecha de caducidad ([Odoo, on-premise](https://www.odoo.com/documentation/20.0/administration/on_premise.html), consultada el 29 nov 2026).
   - Marca EPI10 con la imagen de `configurar.py`.
5. **Caja 2:** Caddy, orquestador (`NODE_ENV=production`, uso diario) y su PostgreSQL.
   - `odoo:setup` contra la caja 1 por `wg0`.
6. **Correo:** servidor de correo saliente de Odoo con SES (`email-smtp.eu-west-3.amazonaws.com:587`, STARTTLS, credenciales de `epi10-ses-smtp`). También `mail.default.from` y `mail.catchall.domain` = `epi10.es`. Probar «He olvidado mi contraseña» con una cuenta de prueba.
7. **Copias:**
   - `copia-epi10.sh` adaptado: nombres de contenedor, cada caja vuelca lo suyo, cifra con la **clave GPG nueva de EPI10** y sube a S3 con su usuario de solo escritura;
   - temporizador a las 03:30 UTC en las dos cajas;
   - comprobar que la copia aparece en el bucket y que el usuario de la caja **no** puede leerla ni borrarla.
8. **Prueba de restauración** de la primera copia, con la clave privada de EPI10, en contenedores temporales. Se hace en la caja 1, no en hermes-node, para que los datos no salgan de la cuenta de EPI10.
9. **Clave de Anthropic: como está ahora.** Fuera de este sprint, por decisión de Raúl.
   - En el corte se lleva a la caja 2 la misma `ANTHROPIC_API_KEY` que tiene hoy el `.env` del orquestador en el VPS.
   - Pasa del `.env` del VPS al de la caja 2 sin salir por pantalla ni por logs (como hace hoy `redesplegar.sh`).
   - La rotación (CON-551) y el cambio a una clave de EPI10 se harán aparte, con `CLAVE_ANTHROPIC=<fichero>`, igual que hoy.

## Fase 2 · Ensayo con el entorno vacío y con una copia (días 3 y 4)

**Recorridos con el entorno vacío.** Son los de `deploy/aporta/ensayo/`, con el dominio nuevo (`DOMINIO=app.epi10.es`, cambio en `comun.mjs`) y contra AWS (`VIVO=1`). Antes del corte, en AWS solo hay datos de prueba.

| Guion | Qué tiene que salir |
| --- | --- |
| `recorrido-humo.mjs` | Cada cuenta entra, ve su saludo y sale |
| `recorrido.mjs` | Entrada única: entrar, salir, sesión caducada y límite de intentos |
| `recorrido-portada.mjs` | Cada botón abre su herramienta en pestaña nueva y con sesión |
| `recorrido-carmen.mjs` | Coordinación crea una cuenta y la cuenta nueva entra en todo |
| `recorrido-aitor.mjs` | Un caso entero: alta, etapas, **un borrador real** con la clave de Anthropic, Word y cierre |
| `recorrido-guias.mjs` | Las guías y «Tu primer caso» |
| `recorrido-ficha-borrar.mjs` | Ficha en cuatro anchos y «Borrar» |
| `recorrido-incompletos.mjs` | Borrador con PDF que faltan |

- Además, las pruebas de `epi10_ui` (`--test-enable --test-tags /epi10_ui`) en la caja 1, con Odoo parado.
- Después, **dejar AWS a cero** con `limpieza/limpiar.sh`, adaptado a las dos cajas.

**Ensayo de migración con la copia de la noche anterior:**

10. En el ASUS, descifrar la última copia con la clave de hoy (`restaurar-epi10.sh extraer`) y subir `odoo.dump`, `filestore.tgz` y `orquestador.dump` a las cajas por SSH.
11. **Odoo 17 Community → 20 Enterprise.** Se ensayan dos caminos y en el corte se usa el que salga mejor:
    - **A. Actualización oficial de Odoo** (conserva identificadores, historial y adjuntos):
      1. restaurar en la caja 1 sobre Odoo 17;
      2. pasarla a Enterprise 17: el servicio de Odoo **no cubre** el cambio de edición ([Odoo, actualización](https://www.odoo.com/documentation/20.0/administration/upgrade.html), consultada el 29 nov 2026);
      3. pedir la base actualizada a 20.0 desde la línea de órdenes (`upgrade.odoo.com`);
      4. actualizar `epi10_ui` a su versión 20.
      - Tarda lo que tarde el servicio de Odoo: **se mide en el ensayo**.
      - Los datos pasan por Odoo S.A. Por eso el Word tiene que estar fuera de Odoo antes.
    - **B. Base nueva y volcado de los datos por script:** contactos, casos, etapas, tareas, notas y adjuntos, de Odoo 17 a la base 20 vacía. Después, se reenlaza el orquestador con los identificadores nuevos (`/interno/odoo/casos`, sincronizar). No depende de Odoo S.A. y tarda menos de una hora, pero hay que escribir el script y se pierde el historial de cambios de Odoo.
    - **Recomendación:** A si el ensayo baja de 3 h y no da errores; si no, B. Hoy el entorno se dejó sin casos el 26 nov: con pocos casos, B es razonable.
12. Restaurar `orquestador.dump` en la caja 2.
13. **Comprobaciones** (tienen que cuadrar con el VPS en el momento de la copia):
    - En Odoo: número de tareas del proyecto «Casos EPI10», contactos, usuarios activos y adjuntos. Ningún adjunto sin su fichero en el filestore.
    - En el orquestador: casos, eventos, trabajos y borradores.
    - Que cada caso del orquestador apunte a una tarea que existe en Odoo.
    - `recorrido-humo.mjs` con las cuentas reales, **sin crear nada**.
14. **Borrar el ensayo:** las bases restauradas y los ficheros subidos, con `shred`. Anotar cuánto ha tardado cada paso: es el corte previsto.

**Decisión de seguir:** si todo cuadra y el camino elegido tarda menos de 3 h, se confirma el corte con Carmen. Si no, se mueve una semana; el equipo sigue en `aporta-epi10.com` sin notar nada.

## Fase 3 · Corte (viernes 18 dic, de 15:00 a 19:00, Canarias)

**Aviso al equipo 48 h antes**, en el canal de siempre: «El viernes a las 15:00 se cierra el entorno. El lunes entráis en `https://app.epi10.es` con el mismo correo y la misma contraseña».

| Hora | Paso | Comprobación |
| --- | --- | --- |
| 15:00 | **Congelar el VPS:** Caddy responde con una página de «En mantenimiento» en todos los sitios de `aporta-epi10.com` y se paran Odoo, el orquestador y la puerta. **Nada se borra** | `curl -sI https://aporta-epi10.com` da 503 y no hay contenedores de Odoo ni del orquestador en marcha |
| 15:05 | **Copia final** con `copia-epi10.sh` a mano. Se aparta también en `~/copias/epi10-conservar/` (hermes-node y ASUS), como la de la demo | Suma SHA-256 correcta y `pg_restore -l` correcto |
| 15:15 | Descifrar en el ASUS y subir a las cajas | Sumas iguales en destino |
| 15:30 | Migrar Odoo por el camino elegido (A o B), restaurar el orquestador y reenlazar si es B | Logs sin errores |
| A + 3 h máx. | Llevar de `.env` a `.env`, sin pantalla: `ANTHROPIC_API_KEY`, `STRIPE_*` (siguen las de prueba de Skilland hasta la fase 6) y `INFORMES_ACCESO_SECRETO`. `PUERTA_SECRETO` es nuevo: todo el mundo vuelve a entrar | La app arranca en producción |
| | Ejecutar el despliegue de AWS: `odoo:setup`, `epi10_ui`, `roles.py` y las direcciones públicas | `roles.py` termina con `[cuentas]` |
| | **Comprobaciones** de la fase 2 (paso 13) con los datos reales, sin crear nada | Todo cuadra con la copia final |
| | `recorrido-humo.mjs` y `recorrido-portada.mjs` con `VIVO=1` y las tres cuentas | 0 fallos |
| | Copia manual en AWS y comprobar que llega a S3 | Objeto nuevo en el bucket |
| 19:00 | **Abrir:** en el VPS, la página de mantenimiento pasa a ser una **redirección 301** de cada sitio de `aporta-epi10.com` a su equivalente de `app.epi10.es` | `curl -sI https://odoo.aporta-epi10.com` da `Location: https://odoo.app.epi10.es/` |
| 19:05 | Correo a Carmen, Aitor y Andrea con la dirección nueva | |

El sábado 19 queda de colchón. Ese día nadie de EPI10 trabaja.

## Vuelta atrás

- **Durante el corte**, hasta abrir a las 19:00, la vuelta atrás es inmediata:
  - en el VPS se quita la página de mantenimiento y se arrancan los contenedores parados;
  - los datos del VPS **no se han tocado desde las 15:00**, así que no se pierde nada;
  - las cajas de AWS se dejan como están, para reintentar otro día.
- **Después de abrir:**
  - Mientras nadie haya trabajado en AWS (hasta el lunes 21 a primera hora), igual: se quita la redirección, se arranca el VPS y se avisa de que se sigue en la dirección de siempre.
  - **Cuando el equipo ya trabaja en AWS, no hay vuelta automática.** Odoo 20 no baja a 17. Un fallo se arregla en AWS; si fuera grave, se restaura la última copia de S3 en las cajas.
  - Criterio: no se abre si alguna comprobación de la tabla falla.
- **Datos de AWS si se vuelve atrás:** se borran las bases restauradas, para que no queden datos reales duplicados.

## Fase 4 · Primeros días

- **Lunes 21, 9:00:** Raúl, con Aitor, revisa un caso real (lo del 27 nov: el lunes a primera hora, con ellos).
- **Primeras noches:** la copia aparece en S3 y la alarma de gasto no salta.
- **Una semana después:** prueba de restauración de una copia de S3.

## Fase 5 · Apagar `aporta-epi10.com` (hasta el 18 ene)

- La redirección 301 se mantiene 4 semanas. El VPS queda congelado, con los datos intactos y sin copias nocturnas nuevas (ya no cambia nada).
- **18 ene**, con el visto bueno de Carmen:
  - en el VPS, `docker compose down -v` de Odoo, orquestador y puerta, y borrado de `/srv/epi10-aporta`;
  - borrado de `~/epi10-copias/` (VPS) y `~/copias/epi10-aporta/` (hermes-node);
  - la copia final apartada se conserva cifrada hasta que EPI10 diga, por si un auditor la pide (decisión 6 de `informe.md`);
  - quitar la clave `epi10_copias_aporta` de `authorized_keys` y los temporizadores (`epi10-copia.timer`, `epi10-traer-copias.timer`).
- Dejar caducar `aporta-epi10.com` o redirigirlo a `epi10.es`. Lo decide Raúl.

## Cambios en el código y la configuración

Todo en ramas, con PR y sin fusionar hasta el ensayo de la fase 2.

### Dominio (de `aporta-epi10.com` a `app.epi10.es`)

| Dónde | Qué cambia |
| --- | --- |
| `epi10-orquestador/deploy/aporta/caddy/conf.d/*.caddy` | Nombres de sitio: `odoo.app.epi10.es`, `generador.app.epi10.es`, `panel.app.epi10.es`. La redirección `panel… → generador…` de `panel.caddy`. En AWS, los sitios de Odoo y portada van a la caja 1, y los del generador y el panel a la caja 2 |
| `Caddyfile`, snippet `(puerta)` de la caja 2 | `forward_auth 10.10.0.1:8080` (la puerta de la caja 1, por `wg0`) en lugar de `epi10-puerta:8080`. Igual en `puerta_rutas` |
| `puerta/.env` (lo escribe `vps.sh`) | `PUERTA_DOMINIO=app.epi10.es` (la cookie, para `app.epi10.es` y sus subdominios). `PUERTA_ODOO_URL` apunta al Odoo de la propia caja. Sin cambios en `server.mjs` |
| `vps.sh` | Las direcciones fijas: `DEMO_GUIA_URL_*`, `web.base.url`, `epi10_ui.url_generador`, `epi10_ui.url_portada`, el aviso de `PANEL_URL`. Se pasan a una variable `DOMINIO` y se parte en dos scripts, uno por caja |
| `redesplegar.sh` | `VPS=skilland-vps` pasa a dos destinos SSH (`epi10-odoo`, `epi10-planta`); cada pieza va a su caja |
| `orquestador/compose.aporta.yaml` | `PORTAL_URL_PUBLICA`, `INFORMES_URL_PUBLICA`, `ODOO_URL_PUBLICA` (dominio nuevo) y `ODOO_URL=http://10.10.0.1:8069`. La red `epi10-aporta` ya no se comparte entre cajas: los puertos se publican en `10.10.0.2` |
| `odoo/compose.aporta.yaml` | Imagen Enterprise propia, puertos 8069 y 8072 en `10.10.0.1`, memoria de la caja 1. URL del webhook a `http://10.10.0.2:3000/webhooks/odoo/<token>` (`ODOO_WEBHOOK_URL` en `vps.sh`) |
| `cuentas/alta-persona.sh`, `limpieza/limpiar.sh` | Destino SSH y rutas; textos con el dominio |
| `ensayo/comun.mjs` | `export const D = process.env.DOMINIO ?? 'aporta-epi10.com'`. Además, un mapeo de IP por caja para la réplica |
| Repo `EPI-10`: `04_outputs/modulos/stripe/deploy-aporta/portada/index.html`, `guia-rapida.html` y `portada.caddy` | Enlaces y nombre de sitio de la portada. `compra.caddy` **no se lleva**: la web de compra de prueba se queda fuera |
| `README.md` de `deploy/` | La tabla de direcciones y «En el VPS» pasan a «En AWS» |

### Odoo 20 Enterprise

- Lo que rompe al pasar de la 17 a la 20 y cómo se arregla está en `ensayo_odoo20.md`: `epi10_ui`, `configurar.py`, `roles.py`, el bloque de `vps.sh` que toca grupos y el adaptador del orquestador.
- La imagen de Enterprise y el registro de la suscripción, en el mismo documento.
- **Pendientes que salieron del ensayo**, a cerrar en el montaje:
  - los 4 guiones de `pruebas/navegador` que se paran en la 20 (`t3` a `t6`);
  - en `odoo.caddy`, cerrar desde fuera `/json/2/*` y `/doc*` (la API JSON-2 y su documentación son nuevas en la 19+);
  - `groups_id` → `group_ids` en `ensayo/recorrido.mjs`;
  - «Salir» de Odoo: `GET /web/session/logout` da 405 en la 20; comprobar que la redirección de Caddy a `/__puerta/salir` lo sigue cubriendo.
- **Orden de fusión:** el `epi10_ui` de la 20 no instala en la 17. epi10-odoo-pruebas#15 se fusiona el día del corte, nunca antes. epi10-orquestador#75 vale para las dos versiones y puede ir antes.

### Variables y secretos

| Variable | Dónde | Qué pasa |
| --- | --- | --- |
| `ANTHROPIC_API_KEY` | `.env` de la caja 2 | **La misma de hoy** (paso 9) |
| `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `STRIPE_ACCOUNT_ID`, `STRIPE_PRICE_ID` | `.env` y compose de la caja 2 | Las de prueba de Skilland hasta la fase 6 |
| `INFORMES_ACCESO_SECRETO` | Puerta (caja 1) y app (caja 2) | El mismo valor en las dos cajas. Se conserva el de hoy |
| `PUERTA_SECRETO` | Caja 1 | Nuevo |
| `ODOO_CLAVE_MAESTRA`, `POSTGRES_PASSWORD`, claves de API de Odoo | `.env` de cada caja | Nuevas en las bases nuevas. Si se va por el camino A, se conservan las claves de API restauradas, o se regeneran con `arranque.sh` |
| Claves de `epi10-copias-*` y `epi10-ses-smtp` | `.env` de cada caja (600) | Nuevas. Se rotan una vez al año |
| Clave GPG de las copias | Pública en las cajas; privada en el gestor de EPI10 | Nueva. La de hoy («EPI10 copias aporta») sigue sirviendo para las copias del VPS |

### Copias

- `copia-epi10.sh` (hoy en `EPI-10/05_scratch/carriles-2026-11-23/entorno/vps/`) pasa al repo, en `deploy/epi10-aws/copias/`.
- Cambios: nombres de contenedor, subida a S3 con `aws s3 cp` y retención por ciclo de vida del bucket, no con `find -delete`.
- `restaurar-epi10.sh` se adapta para bajar de S3.

## Fase 6 · Traspaso de Stripe a la cuenta de EPI10 (después del montaje)

**Cuándo:** con AWS, Odoo y `app.epi10.es` ya en marcha. Es decir, **después del puente de la Constitución y del corte del 18 dic**. No bloquea nada anterior.

**Hoy:**

- El orquestador usa el **modo de prueba de la cuenta de Stripe de Skilland** (`STRIPE_ACCOUNT_ID=acct_1UFzBqRrJS0VSqzs`, precio `price_1UG00zRrJS0VSqzs4Uhv6g9Q`, 100 €).
- Los eventos le llegan por `stripe-cli`, con una conexión saliente.
- La web de compra de prueba no se ha llevado a AWS.

**Pasos:**

1. **EPI10** abre su cuenta de Stripe (o usa la que tenga): datos fiscales, cuenta bancaria y verificación de identidad. La activación la hace EPI10; Skilland no mete datos.
2. **EPI10 invita a Skilland** con el rol «Desarrollador». No hace falta ser administrador.
3. **Skilland replica en el modo de prueba de EPI10** el catálogo de hoy (producto, precio y ajustes del checkout). Está documentado en `EPI-10/04_outputs/modulos/stripe/`.
4. **Clave restringida de prueba** (`rk_test_…`), con solo los permisos que usa el orquestador:
   - se guarda en el `.env` de la caja 2;
   - hay que cambiar la comprobación `sk_test_*` de `vps.sh` y de `deploy-aporta/vps.sh` para que acepte `rk_test_`.
   - También `STRIPE_ACCOUNT_ID` y `STRIPE_PRICE_ID` del compose.
5. **Eventos:**
   - en prueba, se mantiene `stripe-cli` con la clave de EPI10;
   - para el modo real (fase 2), un endpoint de webhook de la cuenta de EPI10 hacia `https://panel.app.epi10.es/webhooks/stripe`, con su secreto de firma y abierto solo a esa ruta en `panel.caddy`.
6. **Ensayo:** una compra de prueba de principio a fin con la cuenta de EPI10. El caso aparece en el orquestador y en Odoo, y una devolución de prueba lo marca.
7. **Retirar lo de Skilland:**
   - borrar de la caja 2 las claves de prueba de Skilland;
   - quitar los productos de prueba de EPI10 en la cuenta de Skilland si ya no sirven;
   - que EPI10 quite a Skilland el rol cuando no haga falta.
8. **El modo real (`sk_live`/`rk_live`) no entra aquí.** Llegará con la web y la app de la fase 2, con su propio ensayo y su visto bueno.
