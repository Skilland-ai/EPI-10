# Instrucciones comunes para los subagentes de «referencias v2»

Trabajas para Skilland en el proyecto EPI10. **Escribe en español**, con frases cortas y viñetas. Fecha de hoy: 29 de noviembre de 2026.

## Para qué
EPI10 Salud (Canarias) vende un test **genético** (nutrigenética; proveedor TellmeGen), un informe visual con tres prioridades y **suplementación personalizada con seis fórmulas propias**. La fase 2, para febrero de 2027, es:
- una **web «elige tu camino»** que **informa, no vende**: anónima, sin precios ni carrito, guiada por IA, montada con piezas («Lego»), con analítica de caminos. Única salida: «crea tu cuenta»;
- un **portal de clientes**: cuenta → orientación o test → informe → «Mi plan · tu gemelo digital» (genética + hábitos + revisiones) → suplementación → revisión mensual y recompra;
- canal inicial: **la farmacia** (QR en el mostrador; la fórmula se compra en la farmacia);
- estética **futurista y humana** (azules, una persona en portada);
- límites: Reglamento (CE) 1924/2006 (de un complemento no se dice que previene o trata), RGPD (dato de salud), Reglamento de IA (avisar de que es IA).

Raúl quiere ver **lo que hacen los mejores del mundo para tomar ideas y robarlas**. Tú cubres una familia.

## Lo que ya existe (no lo repitas; amplíalo)
- `EPI-10/04_outputs/fase-2/02_investigacion-apps/investigacion_apps_v1.md` (lee las secciones 1 y 2: son 140 líneas) y sus `anexos/`.
- Referencias ya cubiertas en la v1: TellmeGen, 23andMe, GlycanAge, Tally Health, Elysium, Muhdo, Viome, 24Genetics, SelfDecode, InsideTracker, Function Health, Superpower, Levels, Lumen, Zoe, Neko Health, Oura, WHOOP, Apple Fitness, Way of Life, Streaks, Daylio, Fabulous, Noom, Habitica, Finch, Care/of, Persona Nutrition, Bioniq, Ritual, Hims & Hers, 9amHealth, Ro, Thorne (Taia), HUM, Baze, Rootine, Arivale. También Ada Health y Google Gemini (en `05_scratch/sprint-2026-11-29/fase2-propuesta/investigacion_ui_generativa.md` §4).
- Una referencia **nueva** es la que no está en esa lista. De las de la v1 solo se profundiza en las que te indique tu encargo.

Ruta base del repo: `/home/reboot/Escritorio/Skilland.ai/Skilland.ai-CONSULTING/EPI-10-project/EPI-10/`
Carpeta de trabajo: `05_scratch/sprint-2026-11-29/referencias/` (dentro del repo).

## Qué entregas
Un fichero `fichas/<tu-familia>.md` con **una ficha por referencia**, con este formato exacto:

```
### <Nombre> · <país> · NUEVA | V1 AMPLIADA
- **URL y fecha:** <url> · consultada el 29 nov 2026
- **Qué hacen y para quién:** …
- **Recorrido (web → cuenta → resultado → plan → recompra):** … (paso a paso; di en qué paso piden el correo, el pago y los datos de salud)
- **Pantallas clave:** … (cada una con su captura: `capturas/<fichero>.jpg`, y qué se ve)
- **Cómo enseñan resultados complejos:** …
- **Cómo usan la IA:** … (y si avisan de que es IA)
- **Modelo de negocio y precio:** … (cifra, moneda, fuente y fecha)
- **Qué le robamos (2 o 3 ideas para EPI10):** 1. … 2. … 3. … (concretas: qué pieza, en qué paso del recorrido de EPI10: farmacia, portada, camino, invitación a la cuenta, cuenta, orientación, informe, mi plan/gemelo, suplementación, revisión/recompra)
- **Cuidado:** … (si la idea choca con «informar, no vende», con las alegaciones de salud o con el RGPD; o críticas, demandas, cierres)
- **No verificado:** … (lo que no pudiste ver)
```

Al final del fichero:
- `## Patrones de la familia`: de 3 a 6 patrones que se repiten y que **no están en los 25 de la v1** (mira los títulos de la sección 3 de la v1).
- `## Las 5 ideas más robables de la familia`, ordenadas por impacto para EPI10.
- `## No se pudo verificar`.
- `## Fuentes`: URL por línea.

## Reglas de verdad (son estrictas)
- **Nada inventado.** Cada afirmación lleva una marca: **[V]** visto hoy en la fuente (página abierta o captura propia vista), **[R]** leído solo en el resumen de un buscador o en un tercero, **[I]** inferencia tuya.
- Las cifras (precio, usuarios, ingresos, conversión), con su fuente y su fecha. Si no hay fuente, no hay cifra.
- Las pantallas de detrás del registro (app, resultados) casi nunca se pueden ver: usa páginas públicas de producto, demos, informes de muestra, fichas de App Store o Google Play, vídeos oficiales, centro de ayuda y análisis de terceros. Di siempre de dónde sale. **No crees cuentas, no rellenes formularios con datos personales, no pagues, no escribas a nadie.** Sí puedes recorrer un cuestionario público anónimo hasta donde pida correo o datos personales, sin darlos.
- Si una web te bloquea, dilo en «No verificado» y sigue.

## Capturas propias (obligatorias: de 2 a 4 por referencia nueva importante; al menos 1 por ficha si la web carga)
Hay un navegador sin cabeza en el PC auxiliar hermes-node, con cola (una tanda cada vez; puede tardar si otro agente está capturando).

1. Escribe una lista JSON en tu carpeta temporal, por ejemplo:
```json
[
 {"nombre": "f1_marca_portada", "url": "https://ejemplo.com/"},
 {"nombre": "f1_marca_portada_movil", "url": "https://ejemplo.com/", "vista": "movil"},
 {"nombre": "f1_marca_como-funciona", "url": "https://ejemplo.com/how", "completa": true, "altoMax": 4500},
 {"nombre": "f1_marca_quiz-paso1", "url": "https://ejemplo.com/quiz", "clics": ["Get started"], "espera": 4000},
 {"nombre": "f1_marca_precios", "url": "https://ejemplo.com/", "scrollY": 2400}
]
```
   Campos: `nombre` (sin extensión; **empieza siempre por tu prefijo de familia**, en minúsculas, sin espacios ni tildes: `prefijo_marca_pantalla`), `url`, `vista` (`escritorio` 1440×900 por defecto, o `movil` 390×844), `completa` (página entera hasta `altoMax`, 5000 por defecto), `scrollY`, `clics` (textos visibles o selectores CSS, en orden), `espera` (ms), `selector` (recorta un elemento), `locale` (por defecto en-US; usa `es-ES` para webs españolas).
2. Ejecuta: `/home/reboot/Escritorio/Skilland.ai/Skilland.ai-CONSULTING/EPI-10-project/EPI-10/05_scratch/sprint-2026-11-29/referencias/herramientas/capturar.sh <lista.json>` con un tiempo máximo de 600000 ms. **Máximo 8 capturas por tanda** y unas **20 en total**. Imprime una línea JSON por captura (estado HTTP, título, texto inicial): úsala para detectar bloqueos (Cloudflare, «Access denied», 403).
3. Las capturas quedan en `capturas/<nombre>.jpg`. **Mira con Read las que cites** (al menos las principales) para describir lo que se ve de verdad y descartar las que sean un muro de cookies, un bloqueo o una página en blanco. Borra las inservibles.
4. Prefiere capturas que enseñen la idea robable (el cuestionario, el resultado de muestra, la ficha de producto con evidencia, el panel de demo) antes que portadas genéricas. Las portadas solo si la portada es la idea.

No toques otros ficheros del repo. No hagas commit. No uses `herdr`. No escribas a nadie.

## Qué devuelves al terminar
Un mensaje corto: ruta del fichero, lista de referencias (nuevas y ampliadas), número de capturas, las 3 ideas más robables y lo que no se pudo ver. El detalle va en el fichero, no en el mensaje.
