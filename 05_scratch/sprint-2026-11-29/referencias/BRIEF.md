# Encargo · Referencias de primera línea: webs y apps de salud a las que «robar» ideas (fase 2)

Trabajas para Raúl (Skilland), en EPI10. Escribe en español.

## Por qué
La propuesta de la fase 2 (web «elige tu camino» y portal de clientes, funcionando en febrero) se hará con tres ingredientes:
1. el material que va a mandar EPI10;
2. la estrategia v2;
3. **lo que hacen los mejores del mundo**.

Tú haces el tercero. Raúl quiere investigar a los demás para tomar ideas y robarlas.

## Contexto (léelo primero)
- Investigación previa, que hay que **ampliar, no repetir**: `EPI-10/04_outputs/fase-2/02_investigacion-apps/investigacion_apps_v1.md` (y `recomendaciones_portal_e_informe.md`, `capturas/`, `anexos/`).
- `EPI-10/05_scratch/sprint-2026-11-29/fase2-propuesta/`: `estrategia_v2.md`, `investigacion_ui_generativa.md` e `informe.md`.
- `~/Escritorio/Skilland.ai/Skilland.ai-CONSULTING/EPI-10-project/EPI10_REUNION_27NOV.md`, sección «Fase 2».
  - Gemelo digital y prevención; informar, no vender.
  - Canal farmacia; suplementación personalizada con fórmulas propias; genética, epigenética y bioquímica.
  - Estética futurista y humana.

## Qué haces
Amplía la investigación en dos ejes.
- **Más ejemplos:** los mejores del mundo en web y en app de salud personalizada, longevidad, genética, biomarcadores, gemelo digital, suplementación personalizada, salud en farmacia, y experiencias web guiadas o conversacionales en salud.
  - Al menos 25 referencias nuevas además de las de la v1.
  - Incluye también algunas de fuera de la salud que sean de primera en web guiada o interactiva, si aportan una idea robable.
- **Más profundidad:** una ficha por referencia con:
  - qué hacen y para quién;
  - el recorrido de la web a la cuenta, al resultado, al plan y a la recompra;
  - las pantallas clave, con capturas propias en la carpeta;
  - cómo enseñan resultados complejos y cómo usan la IA;
  - modelo de negocio y precio;
  - **«qué le robamos»**: dos o tres ideas concretas aplicables a EPI10;
  - URL y fecha.
  Profundiza más en las de la v1 que sean de verdad top.

Usa subagentes en paralelo (por familias) y la skill `anthropic-skills:deep-research` si te ayuda. Para las capturas, un navegador sin cabeza en hermes-node (skill `hermes-node`).

## Entregables (en `EPI-10/05_scratch/sprint-2026-11-29/referencias/`)
- `referencias_v2.md`:
  - resumen de una página;
  - las 10 ideas más robables, ordenadas por impacto para EPI10;
  - fichas por familia;
  - patrones nuevos que no estaban en la v1;
  - lo que no se pudo verificar.
- `capturas/` con nombres claros.
- `ideas_para_la_propuesta.md`:
  - lista corta para web y portal, cada idea con su referencia y dónde encaja en el recorrido de EPI10;
  - las ideas que chocan con «informar, no vender» o con las alegaciones de salud, marcadas.

## Reglas
- Nada inventado: si no puedes verlo, dilo. Las cifras, con su fuente y fecha.
- No escribas a nadie. No uses `herdr notification`.
- Commit y push en el repo EPI-10 sin preguntar.
- Al acabar, responde con un resumen de 8 líneas y las rutas.
