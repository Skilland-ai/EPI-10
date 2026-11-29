# Ensayo de Odoo 20 Community con `epi10_ui` en hermes-node

_29 nov 2026. Pila aparte en hermes-node. No se ha tocado el VPS `aporta-epi10.com` ni la pila `epi10-odoo-pruebas` (Odoo 17) del HP._

## En una frase

`epi10_ui` y el orquestador funcionan en Odoo 20 por la parte de servidor (24 de 24 pruebas, `odoo:setup` completo). El cliente web obliga a portar el módulo a **OWL 3**: está portado; Inicio, alta y edición de clientes, etapas y tareas pasan con navegador (33 de 33 comprobaciones), pero 4 de los 7 guiones aún se paran en su primer paso por selectores de Odoo 20 (ver «Resultados»). El módulo portado ya no instala en la 17: va con la migración.

## Versión e imagen

| | |
|---|---|
| Imagen | `odoo:20` oficial (Community), digest `sha256:6709a38456a588273462c83400a0b6dbe09038deefc05846a8d3d25231dbb82e`, creada el 24 nov 2026 |
| Versión | `Odoo Server 20.0-20261123` (`/web/version` → `[20, 0, 0, "final"]`) |
| Python | 3.12.3 (Odoo 20 pide 3.12 o más) |
| PostgreSQL | `postgres:16-alpine`. **Odoo 20 pide PostgreSQL 16 o más** (la 19 pedía 13). En AWS: RDS o contenedor con PG 16/17 |
| JavaScript | **OWL 3.0.0-alpha.50** con una capa de compatibilidad parcial con OWL 2 |

Fuente de los requisitos: https://www.odoo.com/documentation/20.0/administration/on_premise/source.html (consultada el 29 nov 2026).

## Cómo reproducirlo

En el HP, carpeta `~/Projects/epi10-odoo20` (copia de la rama `direccion/odoo20`), proyecto Compose `epi10-odoo20`, red `epi10-odoo20`, volúmenes propios y puerto `127.0.0.1:4882`:

```bash
# ASUS
hn push epi10-odoo-pruebas-wt/odoo20 epi10-odoo20
scp epi10-odoo-pruebas-wt/odoo20/scripts/odoo20/compose.odoo20.yaml hermes-node:Projects/epi10-odoo20/
# HP
cd ~/Projects/epi10-odoo20
export PROYECTO=epi10-odoo20 COMPOSE_FILE=compose.yaml:compose.odoo20.yaml ODOO_IMAGE=odoo:20 ODOO_PORT=4882
./scripts/arranque.sh                 # base, usuarios, claves (epi10_ui falla aquí: falta odoo:setup)
# ASUS, con hn open 4882: odoo:setup del orquestador (ODOO_URL=http://localhost:4882, ODOO_PROTOCOL=json2 o jsonrpc)
# HP
./scripts/arranque.sh                 # ahora instala epi10_ui y aplica la imagen
docker compose -p epi10-odoo20 run --rm -T odoo odoo -d epi10-pruebas -u epi10_ui --test-enable --test-tags /epi10_ui --stop-after-init
docker compose -p epi10-odoo20 run --rm -T -e EPI10_PILA_DE_PRUEBAS=si odoo odoo shell -d epi10-pruebas --no-http < pruebas/navegador/preparar.py
# ASUS: cd pruebas/navegador && npm install && BASE=http://localhost:4882 ./todo.sh
```

Crear la base en el HP tarda unos 5 min. Ojo: lanza las pruebas con `docker compose run -d` y lee `docker logs`: una vez se cayó la sesión SSH con la carga del HP y se perdió la ejecución.

## Resultados

| Prueba | Odoo 17 (main) | Odoo 20 sin tocar | Odoo 20 con la rama |
|---|---|---|---|
| Crear base y `configurar.py` | ok | falla (`groups_id`) | ok, idempotente |
| `odoo:setup` del orquestador (JSON-RPC y JSON-2) | ok | ok | ok: segunda pasada, 47 «exists» y 1 «skipped» |
| Instalar `epi10_ui` | ok | falla (versión 17.0 «incompatible») | ok |
| Pruebas de Odoo de `epi10_ui` | 24/24 | — | **24/24** |
| Cliente web | ok | pantalla en blanco (`reactive is not a function`) | Inicio, menús, «¿Cómo hago…?» y diálogos cargan |
| Batería con navegador (`todo.sh`, 7 guiones) | 7/7 | — | **3 de 7 guiones enteros** (`t7_vacio` 6/6, `t1_inicio` 8/8, `t2_cliente` 19/19: 33 comprobaciones, 0 fallos). `t3`, `t4`, `t5` y `t6` se paran en su primer paso (ver abajo) |

Segunda tanda (la buena), con el alta de clientes, los duplicados, las etapas con «Deshacer», el código del kit y las tareas funcionando en la 20. Los cuatro guiones que no pasan se paran **en su primer paso**, antes de comprobar nada:

- `t3_tablero` y `t6_varios`: el menú superior de Odoo 20 ya no lleva `data-menu-xmlid` en `.o_menu_sections` (lo usan las pruebas y la guía «Casos» de `guias.js`).
- `t4_guias`: no aparece `[data-epi=panel]` al lanzar la primera guía.
- `t5_recorrido`: no aparece la oferta del recorrido (probablemente porque `t2` deja a Aitor con el recorrido ya ofrecido; revisar el orden o `preparar.py`).

**Pendiente**: arreglar esos selectores y volver a pasar la batería. Sin probar todavía con navegador: tablero y arrastre, guías, recorrido «Tu primer caso», Word en la ficha, permisos y «Borrar».

## Qué rompe de la 17 a la 20

### Servidor (Python, XML, datos)

| Qué rompe | Dónde | Arreglo | Estado |
|---|---|---|---|
| `res.users.groups_id` pasa a `group_ids` (19) | `configurar.py`, tests, `preparar.py`, `roles.py`, `alta-persona.sh`, `vps.sh`, `project_task.py` (`ir.ui.menu.group_ids`) | Campo detectado en scripts; `group_ids` en el módulo | Hecho |
| `res.groups.category_id` desaparece: grupos cuelgan de `res.groups.privilege` (19) | `security/grupos.xml` | Registro `privilegio_epi10` | Hecho |
| `ir.config_parameter.get_param`/`set_param` **eliminados** (20): `get_str`, `set_str`, `get_bool`… | Módulo (4 ficheros), `vps.sh`, `montar.sh`, tests | `get_str`/`set_str`; scripts usan el que exista | Hecho |
| Campos binarios no aceptan `bytes` (20: `BinaryValue` o base64 en texto) | `configurar.py` (logo) | base64 como texto | Hecho |
| Claves de API: `_generate(scope, name, expiration_date)` (18) y solo valen en la API si el ámbito coincide (20) | `configurar.py`, `montar.sh` | Ámbito `rpc`, sin caducidad en sudo | Hecho |
| Versión del manifiesto `17.0.x` = módulo no instalable | `__manifest__.py` | `20.0.3.0.0` | Hecho |
| `ir.cron.numbercall` no existe | `data/datos.xml` | Fuera | Hecho |
| `<tree>` → `<list>`, `view_mode` `tree` → `list` (18) | `views/tablero.xml`, `views/tareas.xml` | Cambiado | Hecho |
| Plantilla `kanban-box` → `card`; `t-esc` prohibido en arquitecturas (18+) | `views/tablero.xml` | `card` y `t-out` | Hecho |
| `<group expand="…" string="…">` no válido en búsquedas | `tablero.xml`, `tareas.xml` | `<group>` | Hecho |
| `res.partner.mobile` eliminado (19) | Módulo (5 sitios) | Solo `phone` | Hecho. En la migración de Publiservic, revisar que el móvil se fusione en el teléfono |
| `project.task.type.description` eliminado | `configurar.py` | Se salta si no existe | Hecho |
| `_read_group_stage_ids(stages, domain)` sin `order` (18) | `project_task.py` | Firma nueva | Hecho |
| `web_read_group(domain, groupby, aggregates…)` sin `fields` (19) | `mail_activity.py` | Firma nueva | Hecho |
| Búsquedas de campos calculados reciben `in`/`not in` en vez de `=` (19) | `_search_epi10_atascado` | Acepta los dos | Hecho (fallaba una prueba) |
| `mail.activity.summary` se rellena con el nombre del tipo (20) | «Otra tarea» sin detalle | Se trata igual que vacío | Hecho (fallaba una prueba) |
| El contacto de la empresa ya no es `is_company` | `preparar.py` | Se excluye | Hecho |
| Kanban estándar de tareas: la vista heredada de `odoo:setup` no valida | Orquestador, `odoo-setup.ts` | Se salta sola; el tablero de `epi10_ui` no la usa | Sin tocar (inocuo) |

### Cliente web (OWL 3)

| Qué rompe | Arreglo | Estado |
|---|---|---|
| No existen `useState`, `reactive`, `useRef` | `proxy`, `signal.ref()` | Hecho |
| `static props` da error | `props = useProps({...})` con tipos `t` | Hecho |
| En las plantillas, `state.x` ya no se resuelve: hace falta `this.state.x` | Conversor `scripts/odoo20/owl3_plantillas.py` y repaso a mano | Hecho |
| `t-model` exige una señal; con objetos `proxy`, `t-model.proxy` | Cambiado (también `.number`) | Hecho |
| `t-call` ya no pasa las variables del cuerpo (`<t t-set>`): van como atributos | `t-call="x" texto="…"` | Hecho |
| `Dropdown`: sin `togglerClass` ni hueco `toggler`; el botón va en el hueco por defecto y las opciones en `content`; `DropdownItem` sin `dataset` (ahora `attrs`) | Ficha y botón «?» | Hecho |
| El desplegable no se cierra con un clic simulado | `useDropdownState()` | Hecho |
| Cabecera del kanban distinta (sin `span.o_column_title`, `GroupConfigMenu` en vez de `Dropdown`, sin `groupName`) | XPaths nuevos | Hecho |
| `sortRecordDrop(dataRecordId, params)` sin columna de origen | Se busca la columna del registro | Hecho, sin probar con navegador |
| Plantillas de controlador con otros huecos | «Nuevo cliente» por `buttonTemplate` | Hecho |
| **Sin CSS de FontAwesome** (iconos `oi`/Material Symbols; las fuentes FA siguen) | Capa temporal `scss/fontawesome_epi10.scss` con los ~50 iconos usados | Hecho. Migrar a `oi` más adelante |
| URL `/odoo` en vez de `/web#…`; menú de usuario `button.o_user_menu` | Pruebas con navegador ajustadas | Hecho |

## Scripts de despliegue y orquestador

| Pieza | Cambio | Estado |
|---|---|---|
| `odoo:setup` y adaptador del orquestador | Ninguno: funciona con JSON-RPC y con JSON-2 (`ODOO_PROTOCOL=json2`) | Probado |
| JSON-RPC (`/jsonrpc`) | Odoo 20 lo mantiene pero está obsoleto: el servicio `db` ya no existe y `common`/`object` se retiran en **Odoo 22 (otoño 2028)**. En AWS, arrancar ya con `ODOO_PROTOCOL=json2` | Recomendado |
| Puerta (`server.mjs`) | `authenticate`, `get_session_info` y `destroy` iguales (sesión de 86 caracteres). `has_group` va sobre el registro: `[[uid], grupo]`, con vuelta a la forma de la 17 | Hecho, 29/29 pruebas |
| `roles.py`, `alta-persona.sh`, `vps.sh`, `montar.sh` | `group_ids`, `set_str`, almacén de sesiones `odoo.http.session.session_store()`, claves con ámbito `rpc` | Hecho, valen para 17 y 20. Sin ejecutar contra la 20 |
| Caddy (`odoo.caddy`) | Cerrar desde fuera `/json/2/*` y `/doc*` (nuevos en 19/20). `GET /web/session/logout` responde 405 en la 20: comprobar el «Salir» de Odoo con la puerta | **Pendiente** |
| `ensayo/recorrido.mjs:426` | Filtra por `groups_id` | **Pendiente**: `group_ids` al pasar a la 20 |
| Réplica integrada (`montar.sh`) sobre Odoo 20 | | **Sin probar** |

## Lo que cambiará con Enterprise

Fuentes consultadas el 29 nov 2026:
- Paso de Community a Enterprise: https://www.odoo.com/documentation/20.0/administration/on_premise/community_to_enterprise.html
- Registro de la base y avisos: https://www.odoo.com/documentation/20.0/administration/on_premise.html
- Instalación desde fuentes y paquetes: https://www.odoo.com/documentation/20.0/administration/on_premise/source.html y …/packages.html

1. **No hay imagen Docker oficial de Enterprise.** Hay que construir la nuestra: `odoo:20` más el repositorio `enterprise` (rama 20.0) o el paquete Enterprise en el `addons_path`. Descargar Enterprise exige estar identificado como cliente on-premise de pago (o partner).
2. **Instalar `web_enterprise`** sobre la base Community (`-i web_enterprise --stop-after-init`), con copia previa. Cambia el aspecto: menú de aplicaciones a pantalla completa y tema Enterprise. Hay que repasar el CSS de `epi10_ui` y los selectores de las guías y de las pruebas con navegador.
3. **Código de suscripción** en el aviso del tablero. Una suscripción vale para **una sola base** (se distingue por su UUID). Una copia para pruebas tiene que ser una base duplicada y neutralizada.
4. **Recuento de usuarios.** Si hay más usuarios internos que los contratados, aviso y **30 días** para corregirlo antes de que la base caduque. Las cuentas técnicas (`epi10-integracion`) y la de administración también cuentan como internas: hay que contarlas al contratar.
5. **La base llama a Odoo** para comprobar la suscripción (y para IAP). El servidor de AWS necesita salida a internet hacia odoo.com.
6. **Más módulos**: Contabilidad, RR. HH., Studio… Studio crea campos `x_studio_*`; conviene que nadie toque con Studio el proyecto «Casos EPI10» ni los campos `x_epi10_*` que crea el orquestador.
7. La contabilidad y la fiscalidad de Pedro van sobre Enterprise: probar `epi10_ui` con esos módulos instalados, porque añaden menús y grupos que `epi10_ui` esconde al equipo.

## Riesgos

- **OWL 3 es alfa** en Odoo 20 y Odoo trae una capa de compatibilidad «temporal». Las versiones menores de la 20 pueden romper el módulo: fijar el digest de la imagen y probar cada actualización en el HP antes de subirla.
- El módulo portado **solo vale para la 20**. Hasta la migración, el VPS sigue con `main` (Odoo 17). No fusionar la rama antes.
- El Odoo 14 de Publiservic salta seis versiones: la migración de sus datos la hace el servicio de actualización de Odoo, no estos scripts.
- La capa de FontAwesome depende de que Odoo siga sirviendo las fuentes FA. Migrar a `oi` cuando se pueda.

## PR (sin fusionar)

- epi10-odoo-pruebas: https://github.com/Skilland-ai/epi10-odoo-pruebas/pull/15 (rama `direccion/odoo20`).
- epi10-orquestador: https://github.com/Skilland-ai/epi10-orquestador/pull/75 (rama `direccion/odoo20`).

## Estado de la pila en el HP

**Parada** (`docker compose stop`; se conservan la base y los volúmenes). Contenedores `epi10-odoo20-*`, puerto `127.0.0.1:4882`. Para volver a levantarla:

```bash
hn sh 'cd ~/Projects/epi10-odoo20 && docker compose -p epi10-odoo20 -f compose.yaml -f compose.odoo20.yaml up -d --wait'
hn open 4882     # http://localhost:4882 · cuentas aitor@epi10.test / Aitor1234, carmen@epi10.test / Carmen1234 (ficticias)
```

Para borrarla del todo: `docker compose -p epi10-odoo20 -f compose.yaml -f compose.odoo20.yaml down -v` en esa carpeta. La pila `epi10-odoo-pruebas` (Odoo 17) no se ha tocado.
