# Encargo · Infra de cierre de la fase 1: planta de EPI10 en AWS + Odoo 20 Enterprise

Eres el agente de infraestructura del sprint del 29 nov 2026 en EPI10. Trabajas para Raúl (Skilland). Escribe en español.

## Contexto (léelo primero)
- `~/Escritorio/Skilland.ai/Skilland.ai-CONSULTING/EPI-10-project/EPI10_REUNION_27NOV.md`: decisiones de la reunión del 27 nov.
- `EPI-10-project/EPI10_RETOMAR.md` y `EPI-10/02_context/01_estado_actual.md`: estado actual.
- `epi10-orquestador/deploy/aporta/README.md` y la carpeta `deploy/aporta/`: cómo está desplegado hoy en el VPS `aporta-epi10.com` (Caddy, puerta de acceso, orquestador, generador, Odoo, copias cifradas, cuentas).
- `epi10-odoo-pruebas/`: el Odoo actual y el módulo `epi10_ui`.
- Linear: proyecto «EPI10 Salud MVP», sobre todo CON-571 (especificar el servidor, ahora AWS), CON-585 (Odoo 20) y CON-570.

## Decisión ya tomada (no la reabras)
- Todo va a una **cuenta de AWS a nombre de EPI10**, aislada de Skilland, para que otro proveedor pueda mantenerla. Allí van Odoo, orquestador, generador, y más adelante la web y la app de clientes, en cajas separadas. Los datos de salud nunca van a Odoo.
- **Odoo 20 Enterprise** con licencia, instalado en su AWS (nunca Odoo.sh ni Odoo Online), con la marca EPI10.
- Se publica en un subdominio de `epi10.es` (p. ej. `app.epi10.es`). Desaparece `aporta-epi10.com`.
- Hay un presupuesto de unos 45 €/mes en AWS. Montaje en 4 o 5 días cuando tengamos la cuenta. Objetivo: antes de Navidad.
- Migración aparte: el Odoo 14 de Publiservic a Odoo 20 (de 1.500 a 2.000 €, y 1.500 €/año de mantenimiento). Esperamos la copia de Alejandro.

## Entregables (todo en esta carpeta: `EPI-10/05_scratch/sprint-2026-11-29/infra-aws/`)
1. `arquitectura_aws.md`:
   - Instancia o instancias, región UE, tamaño ajustado a unos 45 €/mes, almacenamiento, copias (S3 cifrado con claves de EPI10) y red.
   - Cómo se aíslan las cajas. Correo saliente (SES o similar) y DNS que hay que crear en `epi10.es`.
   - Coste mensual desglosado, con fuente y fecha de los precios.
   - Incluye un diagrama a vista de pájaro: usa la skill `skilland-diagrama-arquitectura`.
2. `checklist_sesion_contratacion.md`: lo que se hace en la sesión con Carmen y la tarjeta de EPI10.
   - Alta de la cuenta AWS (raíz con correo corporativo y MFA, usuario IAM para Skilland con permisos mínimos razonables).
   - La licencia de Odoo: la modalidad exacta que permite instalarlo en su servidor, con el precio por usuario verificado en la web oficial y su fecha.
   - Lo que necesitamos del dominio.
   - Pasos numerados, para hacerlo en 30 o 45 minutos.
3. `runbook_migracion.md`: cómo pasamos del VPS actual a AWS sin perder lo que el equipo está probando.
   - Orden de los pasos, corte previsto, copia previa, vuelta atrás y comprobaciones con los recorridos de `deploy/aporta/ensayo/`.
   - Qué hay que cambiar en el código y la configuración: dominio, Caddy, puerta, variables, clave de Anthropic de EPI10.
4. **Ensayo real en hermes-node** (skill `hermes-node`): levanta Odoo 20 *Community* en Docker con `epi10_ui` y documenta qué rompe al pasar de la versión actual a la 20, con las pruebas de `epi10-odoo-pruebas`. Enterprise no lo tenemos aún; avisa de lo que cambiará con él. Si hace falta adaptar `epi10_ui`, hazlo en una rama `direccion/odoo20` con su PR, sin fusionar.
5. `plantilla_presupuesto_migracion_publiservic.md`: lo que hay que mirar en la copia de Publiservic (multiempresa, módulos custom, volumen, contabilidad) y cómo se dimensiona en la horquilla. Debe quedar lista para rellenar en 24 h cuando llegue la copia.
6. `informe.md`: resumen de una página, con lo que necesitas de Raúl (decisiones numeradas con tu recomendación).

## Reglas
- **No toques** el VPS de producción `aporta-epi10.com` ni sus datos. Ensayos, solo en hermes-node.
- No contrates nada ni metas tarjetas. No escribas a clientes.
- Commits y push en tus ramas sin preguntar; no fusiones a main.
- No uses `herdr notification`. Si te bloqueas por algo que solo Raúl puede dar, escríbelo en `informe.md` y termina.
- Precios y modalidades de licencia: verifícalos en la fuente oficial (web de Odoo, calculadora de AWS) y cita la URL y la fecha. No los des de memoria.
- Al acabar, responde con un resumen de 10 líneas y las rutas de los entregables.
