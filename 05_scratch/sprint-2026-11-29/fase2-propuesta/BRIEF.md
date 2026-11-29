# Encargo · Fase 2: base de la propuesta de la web «elige tu camino» y el portal de clientes

Eres el agente de estrategia y concepto de la fase 2 de EPI10 (sprint del 29 nov 2026). Trabajas para Raúl (Skilland). Escribe en español.

## Contexto (léelo primero)
- `~/Escritorio/Skilland.ai/Skilland.ai-CONSULTING/EPI-10-project/EPI10_REUNION_27NOV.md`: lo que se pidió el 27 nov, sobre todo la sección «Fase 2». Transcripción completa en `EPI-10/05_scratch/reunion_2026-11-27_transcripcion.txt` (Fathom confunde a veces quién habla).
- Entregables previos en `EPI-10/04_outputs/fase-2/`:
  - `01_estrategia/estrategia_app_epi10_v1.md` (CON-577);
  - `02_investigacion-apps/` (CON-580);
  - `03_informe/` y `entrega-2026-11-26/` (informe visual 2.0, versiones mujer y hombre, catálogo de componentes, CON-584 y CON-582);
  - `04_portal-v02/` (maqueta del portal, CON-578).
- `EPI-10-project/EPI10_POSTDEMO_CONTEXTO.md`: visión de Tomás (el informe como vía de venta).

## Qué piden (resumen)
- Web que **informa, no vende**.
  - «Elige tu camino» guiado por IA, con interfaz generativa: piezas de Lego que la IA monta en tiempo real.
  - Analítica de los caminos, para aprender qué preocupa a quien entra.
  - Concepto «gemelo digital» y prevención. Estética futurista y humana en azules, coherente con el portal y con la portada del informe.
  - Canal inicial: farmacia. Cápsulas blancas.
  - Debe funcionar en móvil, tableta y ordenador.
- Portal de clientes en su AWS, separado de Odoo:
  - consentimiento, cuestionarios, perfil, subir el informe o comprarlo;
  - incentivar la suplementación;
  - mover las tareas del equipo en el orquestador.
- Fecha: **funcionando en febrero de 2027**. Los diseños de InOcean y de Arantxa y el catálogo **aún no han llegado**. Se los hemos pedido a Carmen. Trabaja sin ellos y deja claro dónde encajarán.

## Entregables (en `EPI-10/05_scratch/sprint-2026-11-29/fase2-propuesta/`)
1. `estrategia_v2.md`: actualiza la estrategia v1 con lo del 27 nov.
   - Journey web → cuenta → informe → portal → suplementación, con el canal farmacia.
   - Qué entra en la versión de febrero y qué queda para después.
   - Preguntas abiertas para EPI10.
   - Usa los expertos del board que encajen (skill `skilland-board-producto` y, si hace falta, `skilland-board-estrategia`).
2. `investigacion_ui_generativa.md`: cómo se construye hoy una web con interfaz generativa sobre un catálogo de componentes.
   - Patrones, librerías y referencias reales con URL, coste por visita del modelo, latencia, accesibilidad, SEO y analítica de caminos.
   - Una recomendación de cómo hacerlo barato y robusto (por ejemplo, caminos precalculados + IA solo donde aporta).
   - Usa la skill `anthropic-skills:deep-research` si te sirve.
3. `arquitectura_fase2.md`: web y portal dentro del AWS de EPI10.
   - Cajas, datos de salud aislados, conexión con orquestador y Odoo, pagos (Stripe a nombre de EPI10).
   - Diagrama con la skill `skilland-diagrama-arquitectura`.
4. `maqueta/`: **un primer concepto navegable** (HTML estático) de la entrada de la web «elige tu camino».
   - Landing mínima, la pregunta inicial, dos o tres caminos y cómo se ensamblan las piezas.
   - Usa la línea visual del informe 2.0 (`03_informe/catalogo_componentes.html`), no la marca Skilland.
   - Levántala en hermes-node (skill `hermes-node`) y deja capturas en móvil y escritorio en `maqueta/capturas/`.
5. `estructura_propuesta.md`: el índice de la propuesta final, con las cinco partes que pide Raúl.
   - Partes: estratégica, diseño visual y artístico, funcional, técnica y económica.
   - Para cada parte: qué tenemos ya, qué falta de EPI10 y las fases de ejecución hasta febrero (Raúl está fuera parte de diciembre).
   - Para la parte económica, solo la estructura de partidas y los supuestos, **sin cifras inventadas**.
6. `informe.md`: resumen de una página y decisiones para Raúl, numeradas y con tu recomendación.

## Reglas
- No escribas a clientes ni publiques nada fuera. No toques el entorno `aporta-epi10.com`.
- No uses `herdr notification`. Si te bloqueas por algo que solo Raúl puede dar, escríbelo en `informe.md` y sigue con lo demás.
- Puedes lanzar subagentes para la investigación en paralelo.
- Commits y push en el repo EPI-10 sin preguntar.
- Al acabar, responde con un resumen de 10 líneas y las rutas de los entregables.
