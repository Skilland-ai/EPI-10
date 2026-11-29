# Infra de cierre de la fase 1 · Informe

_29 nov 2026 · Agente de infraestructura del sprint · Para Raúl_

## En una frase

La planta de EPI10 cabe en **dos Lightsail en la región de España por unos 36 €/mes** (sin impuestos), con Odoo en una caja y los datos de salud en otra. La sesión con Carmen se queda en **30 minutos**: cuenta de AWS y **una** licencia de Odoo Enterprise («Personalizado», anual, on-premise: 22,90 €/mes el primer año). El corte propuesto es el **viernes 18 dic por la tarde**, sin cambio de DNS arriesgado, porque el dominio es nuevo. En el ensayo, **Odoo 20 Community con `epi10_ui` adaptado pasa las 24 pruebas de Odoo y 3 de los 7 guiones con navegador**. Ya se ha portado la interfaz a OWL 3, que en la 20 está en alfa. Quedan 4 guiones por arreglar antes del montaje.

## Lo que hay en esta carpeta

| Fichero | Qué es |
| --- | --- |
| `arquitectura_aws.md` | Cajas, red, copias, correo, DNS y coste con fuentes. Diagrama en `diagramas/` |
| `checklist_sesion_contratacion.md` | Los 30 minutos con Carmen (solo AWS y una licencia), lo que va después en asíncrono, la política de IAM de Skilland y el texto para pedir el DNS |
| `runbook_migracion.md` | Calendario, montaje, ensayo, corte con horas, vuelta atrás, cambios de código y, al final, el traspaso de Stripe |
| `ensayo_odoo20.md` | Odoo 20 Community en hermes-node con `epi10_ui`: qué rompe y qué cambiará con Enterprise |

La plantilla de presupuesto de Publiservic **no se ha hecho**, por tu ajuste.

## Hallazgos que no esperábamos

1. **El Word del informe está hoy dentro de Odoo.** El generador lo deja adjunto en la ficha del caso (`word-en-odoo.ts`, del 25 nov). No lleva el nombre, pero está colgado del cliente. Choca con «los datos de salud nunca van a Odoo». Además, si migramos con el servicio de Odoo, pasaría por Odoo S.A.
2. **SES no tiene SMTP en la región de España.** El correo sale por París. Solo lleva avisos, no informes.
3. **El DNS de `epi10.es` lo sirven los servidores de Publiservic**, no un registrador. Los registros los crea Alejandro. Además, su SPF no incluye Google y no tienen DMARC: su correo puede ir a spam. Se lo decimos aparte.
4. **La región de España hay que activarla a mano** en la cuenta nueva. Está en la checklist.
5. **Con una sola licencia de Odoo nos pasaremos el primer día.** Hoy entran Carmen, Aitor y Andrea, y existen `admin` y el usuario técnico. Odoo da 30 días para ampliar. Hay que preguntar si el usuario técnico cuenta.
6. **El servicio de actualización de Odoo no cubre pasar de Community a Enterprise.** Para llevarnos lo que el equipo meta en pruebas hay dos caminos: el oficial (pasar a Enterprise 17 y subir a la 20) o volcar los datos por script. Se mide en el ensayo.

## Ensayo de Odoo 20 en hermes-node

- **Imagen:** `odoo:20` oficial (20.0-20261123), con PostgreSQL 16. Es el mínimo que pide la 20.
- **Pruebas de `epi10_ui`:** 24 de 24. `arranque.sh` y `configurar.py` se pueden repetir. `odoo:setup` del orquestador funciona por JSON-RPC y por JSON-2: la segunda pasada da 47 «ya existe».
- **Navegador:** pasan `t7_vacio`, `t1_inicio` y `t2_cliente` (33 comprobaciones, 0 fallos).
  - `t3_tablero`, `t4_guias`, `t5_recorrido` y `t6_varios` se paran en su primer paso: el menú de la 20 ya no lleva `data-menu-xmlid`, y el panel y la oferta del recorrido no aparecen.
  - **El tablero, el arrastre, las guías y «Tu primer caso» no están probados con navegador.** Es lo primero del montaje.
- **Lo que rompe:**
  - OWL 3: todos los componentes de la interfaz, ya portados;
  - `get_param`/`set_param` ya no existen;
  - `groups_id` pasa a `group_ids`, y los grupos cuelgan de «privilegios»;
  - sin `res.partner.mobile`;
  - sin el CSS de FontAwesome;
  - las claves de API necesitan el ámbito `rpc`;
  - `GET /web/session/logout` da 405, y es lo que usa «Salir».
  - Tabla completa en `ensayo_odoo20.md`.
- **`epi10_ui` adaptado ya no instala en la 17.** Su PR se fusiona solo el día del corte. Los scripts del orquestador (`roles.py`, `alta-persona.sh`, `vps.sh`, `montar.sh` y la puerta) valen para las dos versiones. Solo se han pasado las pruebas de la puerta (29 de 29).
- **PR, sin fusionar:**
  - [epi10-odoo-pruebas#15](https://github.com/Skilland-ai/epi10-odoo-pruebas/pull/15)
  - [epi10-orquestador#75](https://github.com/Skilland-ai/epi10-orquestador/pull/75)
- **Pila del ensayo:** parada, con los datos, en `~/Projects/epi10-odoo20` de hermes-node (puerto 4882). Se vuelve a levantar con `docker compose -p epi10-odoo20 -f compose.yaml -f compose.odoo20.yaml up -d`.
- **Enterprise:**
  - no hay imagen oficial: se construye con el código de la suscripción;
  - se instala `web_enterprise` y se registra el código, que vale para una sola base;
  - el servidor necesita salida a odoo.com.

## Lo que necesito de ti (con mi recomendación)

1. **Lightsail 4 GB + 2 GB en España, unos 36 €/mes.** Recomiendo esto frente a EC2 (unos 55 €) y frente a una sola caja de 8 GB, que no separa nada. Quedan unos 9 € de margen para la caja de la fase 2.
2. **Nombres: `app.epi10.es`** y debajo `odoo.`, `generador.` y `panel.`. La cookie de la entrada no sale de `app.epi10.es`. Recomiendo sí.
3. **Sacar el Word del informe de Odoo antes de migrar.** La tarjeta «Informe» lo abre desde el generador y se borran los adjuntos que haya. Recomiendo sí, y desplegarlo antes en `aporta-epi10.com` por el camino de siempre (réplica, recorridos y redespliegue). Es una tarde de trabajo.
4. **La web de compra de prueba no se lleva a AWS.** Las compras de prueba crean casos entre los reales (lo tenías pendiente de decidir), y la web de verdad es de la fase 2. Recomiendo no llevarla.
5. **Fecha de corte: vie 18 dic de 15:00 a 19:00 (Canarias)**, con el sábado de colchón. Montaje del 9 al 15 dic, si la cuenta está antes del puente. Recomiendo sí.
6. **Copias fuera de Skilland.**
   - Tras el corte, hermes-node deja de traerse copias. La copia externa pasa a ser una réplica del bucket en París.
   - La clave privada de las copias la genera Skilland y la guarda EPI10 en su gestor. Skilland se queda una copia sellada solo mientras mantenga el sistema.
   - La copia final del VPS se conserva cifrada hasta que EPI10 diga.
   - Recomiendo las tres cosas.
7. **Camino para Odoo 17 → 20:** ensayar los dos y elegir en el ensayo. Mi preferencia es el oficial si baja de 3 h; si el entorno sigue con pocos casos, el script.
8. **El código, si otro proveedor tiene que mantenerlo.** Hoy está en los repos privados de Skilland. Para que «otro proveedor pueda mantenerlo», EPI10 necesitará el código o una copia. Recomiendo resolverlo en el contrato de mantenimiento (1.500 €/año): copia del código desplegado en la cuenta de EPI10 en cada versión. Es una decisión comercial tuya.
9. **Licencias de Odoo:** comprar una, como dijiste, y ampliar en los 30 días que da Odoo cuando se active la segunda cuenta. Recomiendo preguntar en la compra si el usuario técnico cuenta.

## Lo que no he hecho

- No he contratado nada ni he tocado el VPS `aporta-epi10.com`.
- No he escrito a nadie de EPI10 ni de Publiservic.
- Los precios están verificados en la lista oficial de AWS y en odoo.com el 29 nov. Antes de pagar, hay que mirarlos otra vez en pantalla (lo dice la checklist).
- No he verificado cómo factura AWS a una empresa canaria (IGIC), ni si los créditos del Startup Program cubren este gasto.
- La clave de Anthropic se queda como está, por tu ajuste.
