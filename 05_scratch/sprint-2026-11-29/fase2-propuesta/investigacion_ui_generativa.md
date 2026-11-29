# Investigación: web «elige tu camino» con interfaz generativa sobre un catálogo de componentes

- Fecha de la investigación: 29 nov 2026. Todas las URL se consultaron ese día salvo que se indique.
- Caso: web pública de EPI10 que informa y no vende. Visitantes anónimos. AWS del cliente, región UE. En producción en febrero de 2027.
- Convenciones:
  - **[visto]**: lo leí hoy en la fuente citada.
  - **[tercero]**: lo afirma un tercero o un resumen de búsqueda; no lo comprobé en la fuente primaria.
  - **[sin verificar]**: no pude comprobarlo hoy. No lo des por bueno sin revisarlo.
  - **[supuesto]**: cifra mía para poder hacer la cuenta. No es un dato.
- Precios en dólares (USD). No convierto a euros para no inventar un tipo de cambio.

---

## 1. Respuesta corta

- Hoy la interfaz generativa en producción se hace casi siempre con **catálogo cerrado**: el modelo devuelve un JSON que nombra piezas registradas y sus propiedades, se valida contra un esquema y el cliente lo pinta. La generación libre de HTML existe (Google Gemini), pero es lenta y no controlable.
- La evidencia **apoya la hipótesis** «caminos precalculados + IA solo donde aporta», con dos matices importantes.
- Matiz 1: **el motivo no es el coste**. Con un modelo pequeño, 1.000 visitas «todo IA» cuestan entre 2 y 5 USD. Los motivos reales son el control de las alegaciones de salud, la latencia, el SEO, la accesibilidad y el plazo.
- Matiz 2: hay una variante mejor que la hipótesis: **IA en la edición, no en la visita**. El modelo propone composiciones y textos fuera de línea, el equipo los aprueba y se publican como páginas estáticas. En vivo, el modelo solo **elige entre piezas aprobadas**; nunca redacta.
- Recomendamos tres niveles. Nivel 0 (grafo curado, páginas renderizadas en servidor, sin IA en vivo) y nivel 1 (IA que clasifica el texto libre hacia un nodo) para febrero. Nivel 2 (IA que ordena piezas del catálogo con salida validada y alternativa determinista) como piloto medido, detrás de un interruptor.
- No atarse a una librería: el sector cambia cada trimestre (este otoño han cerrado Tambo Cloud y OpenAI Agent Builder). Contrato JSON propio y pequeño; las librerías, como acelerador sustituible.
- Para cumplir «AWS del cliente, región UE»: Amazon Bedrock con el perfil de inferencia `eu.` de Claude Haiku 5.5, que admite salida estructurada y caché de prompt.

---

## 2. Patrones de interfaz generativa sobre un catálogo

### (a) El modelo elige y rellena componentes (tool calling o salida estructurada)

- Cómo funciona: se describe cada pieza con un esquema (nombre, propiedades, cuándo usarla). El modelo devuelve JSON. El servidor lo valida. El cliente asocia cada entrada a un componente ya programado.
- Dos variantes:
  - **Una herramienta por pieza**: «conectar el resultado de una llamada a herramienta con un componente de React» (AI SDK UI) [visto] https://ai-sdk.dev/docs/ai-sdk-ui/generative-user-interfaces
  - **Un único documento** (especificación de página) con salida estructurada y esquema JSON. Más fácil de validar, guardar en caché y auditar.
- Ventajas: el modelo no puede inventar piezas; la decodificación restringida garantiza JSON válido (ver §3, salida estructurada); se puede probar con casos fijos; el diseño lo controla el equipo.
- Riesgos: JSON válido no significa contenido correcto (una pieza bien formada puede llevar un texto inadecuado). Latencia de 2–4 s por paso. Depende de un servicio externo.
- Cuándo usarlo: cuando la combinación de piezas no se puede enumerar de antemano, o para texto libre. **Es el patrón de nuestro nivel 2**, con una restricción extra: las propiedades son identificadores de contenido aprobado, no texto libre.

### (b) Emisión de componentes de servidor (React Server Components en flujo)

- Cómo funciona: el servidor ejecuta el modelo y envía al navegador componentes ya renderizados, por partes (`streamUI`, `createStreamableUI`).
- Estado: la documentación dice «AI SDK RSC is currently experimental. We recommend using AI SDK UI for production» y enlaza una guía de migración de RSC a UI [visto] https://ai-sdk.dev/docs/ai-sdk-rsc/overview
- Ventajas: menos código en el cliente; primer contenido rápido.
- Riesgos: atado a Next.js y a una API experimental; difícil de cachear en el borde; el estado vive en el servidor.
- Cuándo usarlo: hoy, no para un proyecto nuevo con fecha cerrada.

### (c) Interfaz declarativa dirigida por el servidor (especificaciones JSON)

- Cómo funciona: el servidor (con o sin modelo) envía una descripción declarativa de la pantalla; el cliente tiene un intérprete y un registro de piezas. Es la idea clásica de «server-driven UI», ahora con un modelo que escribe la especificación.
- Ejemplos actuales:
  - **A2UI**: «Streams declarative JSON data with two-way bindings — never executable code»; «Your design system, locked. Agents place only components you registered» [visto] https://a2ui.org/
  - **json-render**: catálogo definido con zod; el modelo «can only use components in your catalog»; emite una especificación plana que un `Renderer` dibuja [visto] https://github.com/vercel-labs/json-render
- Ventajas: la especificación es un dato: se guarda, se versiona, se cachea, se revisa y se sirve sin modelo. **La misma especificación sirve para un camino precalculado y para uno compuesto en vivo.** Portabilidad entre web y móvil.
- Riesgos: hay que mantener el intérprete y el catálogo; tentación de hacer un lenguaje demasiado expresivo.
- Cuándo usarlo: **es la base que recomendamos** (niveles 0, 1 y 2 comparten formato).

### (d) Generación libre de HTML o código

- Cómo funciona: el modelo escribe HTML, CSS y JavaScript para cada respuesta.
- Evidencia: Google lo desplegó en Gemini («dynamic view») y en el modo IA del buscador. En sus pruebas, las webs hechas por expertos quedaron primeras y la interfaz generada, muy cerca; ambas por delante del texto plano. Pero reconocen: «our current implementation can sometimes take a minute or more to generate results» y «there are occasional inaccuracies in the outputs» [visto] https://research.google/blog/generative-ui-a-rich-custom-visual-interactive-user-experience-for-any-prompt/ (publicado el 18 nov 2025).
- Por qué **no** para EPI10:
  - Texto de salud improvisado: incompatible con el Reglamento (CE) 1924/2006 (§10).
  - Latencia de decenas de segundos.
  - Accesibilidad y marca no garantizables pantalla a pantalla.
  - Seguridad: ejecutar código generado exige aislarlo (MCP Apps lo mete en un iframe aislado [visto] https://github.com/modelcontextprotocol/ext-apps).
  - No hay URL estable ni contenido indexable.
- Cuándo usarlo: prototipos, herramientas internas, asistentes de propósito general.

### (e) Caminos precalculados e híbridos

- Cómo funciona: un grafo de nodos curado por el equipo. Cada nodo es una página con URL propia, renderizada en servidor o estática, hecha con las piezas del catálogo. La IA interviene solo en puntos concretos: clasificar texto libre hacia un nodo, o reordenar piezas.
- Ventajas: respuesta instantánea; coste por visita casi nulo; cada texto pasa por revisión; SEO y accesibilidad comprobables una vez; funciona sin JavaScript; la analítica de caminos es limpia porque los nodos son finitos.
- Riesgos: puede parecer «un cuestionario con ramas» y no «IA en tiempo real», que es lo que el cliente pidió; el grafo hay que mantenerlo; lo que no esté previsto cae en un nodo genérico.
- Cuándo usarlo: contenido regulado, tráfico modesto, plazo corto. **Es el caso de EPI10.**

### Comparativa rápida

| Patrón | Control del texto | Latencia percibida | SEO | Accesibilidad | Esfuerzo hasta febrero |
|---|---|---|---|---|---|
| (a) Modelo elige piezas | Alto si las propiedades son identificadores | 2–4 s por paso | Malo si solo vive en cliente | Hay que gestionar foco y avisos | Medio |
| (b) RSC en flujo | Alto | Bueno | Regular | Igual que (a) | Alto y con riesgo (experimental) |
| (c) Especificación JSON | Alto | Depende de quién la genera | Bueno si se renderiza en servidor | Bueno (piezas probadas) | Medio |
| (d) HTML libre | Nulo | Mala (hasta más de 1 minuto) | Nulo | No garantizable | Bajo de construir, inviable de aprobar |
| (e) Precalculado o híbrido | Total | Instantánea | El mejor | El mejor | Bajo |

---

## 3. Librerías y estándares vigentes

Versiones tomadas del registro de npm y de la API pública de GitHub el 29 nov 2026 [visto]. «Activo» significa con cambios en el repositorio en noviembre de 2026.

| Nombre | Qué es | Versión y licencia | Estado hoy | URL |
|---|---|---|---|---|
| **Vercel AI SDK** (`ai`) | Caja de herramientas TypeScript multi‑proveedor. Interfaz generativa vía herramientas tipadas y `useChat` | `ai` 7.0.184 (27 nov 2026), Apache‑2.0. `@ai-sdk/react` 4.0.189 | Activo. Es la vía recomendada para producción | https://ai-sdk.dev/docs/ai-sdk-ui/generative-user-interfaces · https://github.com/vercel/ai |
| **AI SDK RSC** (`streamUI`) | Componentes de servidor en flujo | `@ai-sdk/rsc` 3.0.184, Apache‑2.0 | **Experimental**; la propia documentación recomienda AI SDK UI | https://ai-sdk.dev/docs/ai-sdk-rsc/overview |
| **json-render** (Vercel Labs) | Catálogo con zod → el modelo emite una especificación JSON → intérprete para React, Vue, Svelte, Solid, React Native, PDF, correo, etc. | `@json-render/core` 0.23.2 (19 nov 2026), Apache‑2.0, 19,9 mil estrellas | Activo. Proyecto «Labs», versión 0.x: puede romper compatibilidad | https://github.com/vercel-labs/json-render |
| **A2UI** (origen Google) | Especificación declarativa de interfaz para agentes. Catálogo cerrado, sin código ejecutable | Especificación v1.0 según su web. `@a2ui/react` 0.16.1, `@a2ui/lit` 0.16.0, Apache‑2.0. Repositorio movido a `a2ui-project/a2ui` | Activo. Intérpretes oficiales: React, Lit, Angular, Flutter, SwiftUI, Jetpack Compose. La web no dice si v1.0 es «estable» | https://a2ui.org/ · https://github.com/a2ui-project/a2ui |
| **AG-UI** | Protocolo de eventos entre agente y aplicación. No define piezas; transporta A2UI y MCP Apps («Supported») | `@ag-ui/core` 1.0.5 (17 nov 2026), MIT | Activo. Nació de CopilotKit con LangChain y CrewAI | https://docs.ag-ui.com/introduction · https://github.com/ag-ui-protocol/ag-ui |
| **CopilotKit** | Marco para copilotos dentro de una aplicación. `useComponent` registra un componente con esquema zod | `@copilotkit/react-core` 1.90.2 (23 nov 2026), MIT. 2.0 en fase «rc» | Activo. Orientado a aplicaciones con agente, no a webs públicas | https://docs.copilotkit.ai/generative-ui · https://github.com/CopilotKit/CopilotKit |
| **assistant-ui** | Primitivas React para chat. Cada herramienta lleva su `render`; también piezas por datos (`makeAssistantDataUI`) | `@assistant-ui/react` 0.15.38 (22 nov 2026), MIT | Activo. Centrado en chat | https://www.assistant-ui.com/docs/guides/tool-ui |
| **Thesys C1 → OpenUI** | Servicio que devuelve interfaz en vez de texto. **C1 se llama ahora «OpenUI Cloud»**; el código abierto es OpenUI. Crayon ya no aparece en su web | `@openuidev/react-lang` 1.2.0 (24 nov 2026), MIT. `@crayonai/react-core` 0.7.7 sin cambios desde ene 2026 | Activo (OpenUI). Servicio de pago; la web no indica región de alojamiento ni precios. Sus cifras («67% fewer tokens», «3x faster») no citan fuente [tercero] | https://www.thesys.dev/ · https://github.com/thesysdev/openui |
| **Tambo** | SDK React: componentes con zod que el agente elige | `@tambo-ai/react` 1.4.0 (8 oct 2026), MIT | **Tambo Cloud ha cerrado**: la API dejó de responder el 31 oct 2026 y los datos se borran tras el 30 nov 2026. Queda el autoalojado con Docker. Anuncian sucesor («Charming») | https://github.com/tambo-ai/tambo |
| **OpenAI Apps SDK** | Interfaces dentro de ChatGPT servidas por un servidor MCP | — | La página `developers.openai.com/apps-sdk` ya habla de «Plugins» y de APIs `window.openai` «legacy». **No sirve para una web propia** | https://developers.openai.com/apps-sdk |
| **OpenAI ChatKit** | Chat incrustable con widgets | `@openai/chatkit` 1.9.0 y `@openai/chatkit-react` 1.6.1 (31 jul 2026), MIT | Sin cambios desde julio. **Agent Builder se retira: cierre el 30 nov 2026**. Para lo nuevo recomiendan la integración con servidor propio | https://developers.openai.com/api/docs/guides/chatkit · https://github.com/openai/chatkit-js |
| **MCP Apps** | Extensión oficial de MCP: una herramienta declara un recurso `ui://` con HTML que el anfitrión pinta en un iframe aislado | Especificación 2026‑01‑26 «Stable». `@modelcontextprotocol/ext-apps` 2.0.4 (27 oct 2026) | Activo. Pensado para anfitriones como Claude, ChatGPT o VS Code, **no para una web pública** | https://github.com/modelcontextprotocol/ext-apps |
| **MCP-UI** | SDK comunitario, precursor de MCP Apps | `@mcp-ui/client` 7.1.1 (9 may 2026), Apache‑2.0 | Poca actividad (último cambio en septiembre) | https://github.com/MCP-UI-Org/mcp-ui |
| **LangGraph generative UI** | Los nodos del grafo emiten mensajes de interfaz (`push_ui_message`); el cliente los pinta con `useStream` y `LoadExternalComponent` | `@langchain/langgraph-sdk` 1.17.0 (17 nov 2026), MIT | Activo. Requisitos según la guía: LangSmith y Agent Server. Demasiada infraestructura para este caso | https://docs.langchain.com/langsmith/generative-ui-react |
| **Hashbrown** | Marco «headless» para Angular y React: el modelo pinta componentes registrados; esquemas «Skillet» | `@hashbrownai/core` 0.8.3 (26 oct 2026), MIT | Activo, pequeño (735 estrellas), versión 0.x | https://hashbrown.dev/ · https://github.com/liveloveapp/hashbrown |
| **Salida estructurada de Anthropic** | `output_config.format` con esquema JSON y `strict: true` en herramientas | Estable (no beta) | «Structured outputs guarantee schema-compliant responses through constrained decoding». Disponible en la API de Claude y en Amazon Bedrock. Modelos: incluye Haiku 5.5 y Sonnet 5.5. Límites: sin esquemas recursivos, sin `minLength`/`maxLength`, sin `minimum`/`maximum`. La primera petición con un esquema nuevo tarda más; la gramática se guarda 24 h | https://platform.claude.com/docs/en/build-with-claude/structured-outputs |
| **Salida estructurada de OpenAI** | `text.format` con `json_schema` y `strict: true` | Disponible «starting with GPT‑4o» | Restringe la salida al esquema, pero hay que gestionar rechazos, respuestas incompletas y errores | https://developers.openai.com/api/docs/guides/structured-outputs |

Lectura de la tabla:

- Casi todas las librerías están pensadas para **chat dentro de una aplicación**, no para una web pública con URL por pantalla.
- Tres cambios de este otoño (Tambo Cloud, Agent Builder, C1 → OpenUI) confirman que **no conviene que el contrato del producto sea el de un proveedor**.
- Lo estable es lo de abajo: salida estructurada con esquema JSON (Anthropic, OpenAI, Bedrock) y componentes propios.
- Si se quiere acelerador: json-render (más cercano a «catálogo → especificación → intérprete») o AI SDK 7 para la llamada al modelo. A2UI es la apuesta de estándar si en el futuro hay aplicación móvil nativa.

---

## 4. Referencias reales en producción

No encontré ningún caso público y documentado de **una marca de consumo cuya web pública se monte con IA sobre un catálogo en cada visita**. Lo que existe está en chats, buscadores y herramientas internas. Es un hueco de evidencia, no una prueba en contra.

### Lo que he visto hoy

| Referencia | Qué es | Qué se aprende | URL |
|---|---|---|---|
| **Google Gemini «dynamic view» y modo IA del buscador** | Generación libre de HTML por petición | A la gente le gusta más que el texto plano y casi tanto como una web hecha por expertos. Pero tarda «a minute or more» y comete errores. Sirve para justificar la interfaz rica, no la generación libre | https://research.google/blog/generative-ui-a-rich-custom-visual-interactive-user-experience-for-any-prompt/ |
| **Thorne – «Taia, Wellness Advisor»** | Asistente conversacional en la portada de una marca de suplementos («Hi, I'm Taia», «Ask me anything», «Start a conversation») | Una marca del sector ya pone un asistente en la entrada. En la portada **no se identifica como IA** y solo lleva el aviso general de producto. En la UE eso no bastaría (§10) | https://www.thorne.com/ |
| **Persona Nutrition** | Evaluación guiada de 3 minutos (objetivos, dieta, sueño, medicación) y navegación por objetivo (energía, sueño, estrés, inmunidad, digestión) | Es «elige tu camino» sin IA visible. Elementos de confianza: comprobación de interacciones con medicamentos, revisión por nutricionista, llamada gratuita con farmacéutico. El «camino por objetivo» es un patrón probado | https://www.personanutrition.com/ |
| **ZOE** | Web de nutrición personalizada con test y suplementos | No hay cuestionario en portada. Usa alegaciones de nutrientes autorizadas en nota al pie (calcio, cobre) y aviso de «bienestar general». Buen ejemplo de redacción prudente | https://zoe.com/ |
| **Ada Health** | Evaluación de síntomas | La web no hace la evaluación: deriva a la aplicación y ofrece una biblioteca médica «creada por nuestros médicos». Muestra sellos ISO 27001 y EN ISO 13485. Lección: lo que parece consejo médico se saca de la web pública y se trata como producto sanitario | https://ada.com/ |
| **Lista «awesome-generative-ui»** | Recopilación mantenida por terceros | «Production systems mostly settled on constrained, allow-listed components». Añade que la generación libre también avanza (Gemini). No hay casos con resultados medidos | https://github.com/narrowin/awesome-generative-ui |

### Lo que afirman terceros (no comprobado en fuente primaria)

- **Intercom Fin** y **Salesforce**: tarjetas de respuesta con formato estructurado dentro de la conversación. [tercero] Resumen de búsqueda; fuente secundaria: https://tianpan.co/blog/2026-04-27-generative-ui-production-discipline
- **Cuestionarios de suplementos**: mediana de finalización del 79 % en 234 cuestionarios; conversión mediana a pedido del 7 %. Son datos de proveedores de herramientas de cuestionarios, interesados. [tercero] https://docs.revenuehunt.com/customer-success/quiz-for-supplements-wellness/
- **Eversio Wellness**: 86 % de finalización con un cuestionario «primero educar». [tercero] https://octaneai.com/case-studies/eversio-wellness
- **Obvi**: del 45 % al 80 % de finalización al pasar de un cuestionario rígido a una guía más flexible. [tercero] https://www.digioh.com/client/obvi
- **Thesys**: clientes citados en su web (Entelligence, WisdomAI). [tercero] https://www.thesys.dev/

Qué se concluye:

- El patrón «camino guiado por objetivos» funciona en el sector sin IA en vivo.
- Quien pone IA en la entrada (Thorne) la pone como chat aparte, no como montador de la página.
- Quien se acerca al consejo médico (Ada) lo separa de la web y lo certifica.
- Lo que pide EPI10 es **novedoso**. No hay un caso que copiar. Eso aumenta el riesgo de plazo y refuerza empezar por lo determinista.

---

## 5. Coste del modelo por visita

### Precios publicados (USD por millón de tokens), consultados el 29 nov 2026

| Modelo | Entrada | Lectura de caché | Escritura de caché (5 min) | Salida | Fuente |
|---|---|---|---|---|---|
| Claude Haiku 5.5 (API de Anthropic, peticiones de hasta 100.000 tokens) | 0,10 | 0,01 | 0,125 | 0,50 | [visto] https://platform.claude.com/docs/en/about-claude/pricing |
| Claude Sonnet 5.5 (API de Anthropic) | 2,00 | 0,10 | 2,50 | 10,00 | [visto] misma URL |
| Claude Haiku 5.5 en Amazon Bedrock, perfil UE | 0,11 | 0,011 | 0,1375 | 0,55 | **[sin verificar en fuente oficial]** Cifra de un agregador: https://custom.typingmind.com/tools/estimate-llm-usage-costs/amazon-bedrock/eu-anthropic-claude-haiku-5-5 . Es coherente con el recargo del 10 % que documenta Anthropic |
| Claude Sonnet 5.5 en Amazon Bedrock, perfil UE | 2,20 | 0,11 | 2,75 | 11,00 | **[sin verificar en fuente oficial]** Entrada y salida: agregador (resumen de búsqueda). Caché: calculada por mí con el +10 % |
| GPT‑6 Luna (OpenAI) | 0,10 | 0,01 | sin recargo publicado | 0,50 | [visto] https://developers.openai.com/api/docs/pricing |
| Gemini 3.5 Flash‑Lite (Google) | 0,30 | 0,03 (más almacenamiento: 1,00 por millón de tokens y hora) | — | 2,50 | [visto] https://aistudio.google.com/docs/pricing |

Notas sobre Bedrock:

- La página oficial de precios de AWS (https://aws.amazon.com/bedrock/pricing/) **no mostró las cifras de Claude** al leerla con la herramienta (se cargan dinámicamente). Hay que confirmarlas en la consola de AWS antes de presupuestar.
- Anthropic documenta que en Bedrock los puntos de acceso regionales llevan «a 10 percent pricing premium over global endpoints» [visto] https://platform.claude.com/docs/en/build-with-claude/claude-in-amazon-bedrock
- La ficha de AWS de Haiku 5.5 confirma: perfil geográfico `eu.anthropic.claude-haiku-5-5`, con origen posible en `eu-south-2` (España) y destinos solo en regiones de la UE; caché de prompt explícita (mínimo 512 tokens, 5 minutos o 1 hora); salida estructurada; se factura a través de AWS Marketplace [visto] https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-anthropic-claude-haiku-5-5.html
- La API directa de Anthropic es global por defecto. Su página de precios solo menciona las opciones de geografía «us» y «global» [visto]. No vi una opción «solo UE» en la API directa: otro motivo para usar Bedrock.

### Supuestos (todos míos; cámbialos y rehaz la cuenta)

| Paso | Entrada fija (cacheable) | Entrada variable | Salida |
|---|---|---|---|
| **Enrutado** de texto libre a un nodo | 1.500 tokens (instrucciones + lista de unos 30 nodos con descripción) | 60 tokens (lo que escribe la persona) | 40 tokens (JSON: nodo, tema, confianza) |
| **Composición** de una pantalla | 6.000 tokens (instrucciones + catálogo de unas 20 piezas + inventario de contenidos aprobados) | 300 tokens (elecciones previas + pregunta) | 350 tokens (JSON con 5–8 piezas e identificadores) |

- Razonamiento del modelo desactivado o en esfuerzo bajo. En Haiku 5.5 el razonamiento adaptativo viene activado por defecto y se factura como salida [visto en la ficha de AWS]. Si se deja activo, suma salida: unos 300 tokens extra por llamada serían +0,00015 USD en Haiku y +0,003 USD en Sonnet [supuesto].
- La salida estructurada añade un pequeño texto de sistema que no he cuantificado.
- El tokenizador de los modelos Claude 4.7 y posteriores produce «approximately 30% more tokens» [visto]. Los supuestos ya van holgados.
- Escenarios por visita:
  - **Todo IA**: 6 pantallas por visita, todas compuestas por el modelo.
  - **Híbrido**: grafo precalculado. El 30 % de las visitas escribe texto libre (1 enrutado). El 10 % pide una composición en vivo (1 composición).
  - **Precalculado**: ninguna llamada en vivo.

### Coste por llamada (la cuenta)

Fórmula: `entrada × precio_entrada + caché × precio_caché + salida × precio_salida`, todo dividido entre 1.000.000.

| Llamada | Haiku 5.5 (API) | Sonnet 5.5 (API) | Gemini 3.5 Flash‑Lite |
|---|---|---|---|
| Composición sin caché | 6.300×0,10 + 350×0,50 = 805 → **0,000805** | 6.300×2 + 350×10 = 16.100 → **0,0161** | 6.300×0,30 + 350×2,50 = 2.765 → **0,002765** |
| Composición con acierto de caché | 6.000×0,01 + 300×0,10 + 350×0,50 = 265 → **0,000265** | 6.000×0,10 + 300×2 + 350×10 = 4.700 → **0,0047** | 6.000×0,03 + 300×0,30 + 350×2,50 = 1.145 → **0,001145** |
| Composición que escribe la caché | 6.000×0,125 + 300×0,10 + 350×0,50 = 955 → **0,000955** | 6.000×2,50 + 300×2 + 350×10 = 19.100 → **0,0191** | — |
| Enrutado sin caché | 1.560×0,10 + 40×0,50 = 176 → **0,000176** | 1.560×2 + 40×10 = 3.520 → **0,00352** | 1.560×0,30 + 40×2,50 = 568 → **0,000568** |
| Enrutado con acierto de caché | 1.500×0,01 + 60×0,10 + 40×0,50 = 41 → **0,000041** | 1.500×0,10 + 60×2 + 40×10 = 670 → **0,00067** | 1.500×0,03 + 60×0,30 + 40×2,50 = 163 → **0,000163** |

- GPT‑6 Luna tiene los mismos precios que Haiku 5.5: mismas cifras, salvo que no publica recargo de escritura de caché.
- Bedrock UE: multiplicar por 1,10 **[sin verificar]**.

### Coste por 1.000 visitas (USD)

«Con caché» en *todo IA* = 1 escritura + 5 lecturas por visita (con poco tráfico, la caché de 5 minutos caduca entre visitas, pero aguanta dentro de una). «Con caché» en *híbrido* = cota inferior, como si todas las llamadas acertaran; con tráfico bajo, lo real estará cerca de «sin caché».

| Escenario | Haiku 5.5 (API) | Haiku 5.5 (Bedrock UE) [sin verificar] | Sonnet 5.5 (API) | Sonnet 5.5 (Bedrock UE) [sin verificar] | GPT‑6 Luna | Gemini 3.5 Flash‑Lite |
|---|---|---|---|---|---|---|
| **Todo IA, sin caché** (6 × composición × 1.000) | **4,83** | 5,31 | **96,60** | 106,26 | 4,83 | 16,59 |
| **Todo IA, con caché** | (0,000955 + 5×0,000265)×1.000 = **2,28** | 2,51 | (0,0191 + 5×0,0047)×1.000 = **42,60** | 46,86 | (0,000805 + 5×0,000265)×1.000 = 2,13 | 6×0,001145×1.000 = 6,87 (más almacenamiento) |
| **Híbrido, sin caché** (300 enrutados + 100 composiciones) | 300×0,000176 + 100×0,000805 = **0,13** | 0,15 | 300×0,00352 + 100×0,0161 = **2,67** | 2,93 | 0,13 | 0,45 |
| **Híbrido, con caché** (cota inferior) | 300×0,000041 + 100×0,000265 = **0,04** | 0,04 | 300×0,00067 + 100×0,0047 = **0,67** | 0,74 | 0,04 | 0,16 |
| **Precalculado** | 0 | 0 | 0 | 0 | 0 | 0 |

Coste único del precálculo [supuesto]: generar 300 composiciones candidatas con Sonnet 5.5 sin caché = 300 × 0,0161 = **4,83 USD** por cada revisión completa de contenidos.

Lectura:

- Con un modelo pequeño, **el coste del modelo es irrelevante** incluso en «todo IA»: con 5.000 visitas al mes [supuesto], entre 11 y 27 USD al mes.
- Con un modelo mediano en «todo IA» ya pesa: 5.000 visitas ≈ 213–531 USD al mes [supuesto de tráfico].
- El híbrido cuesta céntimos con cualquier modelo. Permite usar el mediano donde la calidad importe.
- Por tanto, la decisión entre «todo IA» e «híbrido» **no se toma por coste**; se toma por control, latencia, SEO y plazo.
- Falta sumar la infraestructura (funciones, CDN, registros), que no depende del modelo y no he estimado.
- Riesgo de coste real: abuso (robots que llaman al punto de enrutado). Mitigación: límite por IP, tope diario de gasto, captcha invisible o prueba de trabajo, tamaño máximo de entrada.

---

## 6. Latencia

### Datos disponibles

- Claude Haiku 5.5, mediana medida en una pasarela comercial sobre peticiones reales en flujo, semana del 9 al 15 nov 2026: **1,76 s hasta el primer token** y **291 tokens por segundo**. La semana anterior: 2,21 s y 462 tokens/s. Incluye red y depende de las peticiones de esa semana [visto; dato de un tercero] https://www.requesty.ai/data/weekly/2026-w46/speed-up
- El mismo modelo con esfuerzo de razonamiento máximo: 203 s hasta el primer token de respuesta, porque cuenta el tiempo de razonar [visto; dato de un tercero] https://artificialanalysis.ai/models/claude-haiku-5-5-low/providers (la página servida correspondía a la variante «Max»). **Conclusión: razonamiento desactivado o bajo en todo lo que sea en vivo.**
- Salida estructurada: la primera petición con un esquema nuevo tiene latencia añadida mientras se compila la gramática; después queda guardada 24 h desde el último uso [visto] https://platform.claude.com/docs/en/build-with-claude/structured-outputs
- Generación libre de HTML (Google): «a minute or more» [visto, §2d].
- Guía de Anthropic: elegir el modelo más rápido (Haiku 5.5 con esfuerzo `low`), acortar entrada y salida, y emitir en flujo [visto] https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-latency
- No encontré medidas publicadas de latencia de Haiku 5.5 **en Bedrock UE**. [sin verificar] Hay que medirlo en la cuenta del cliente.

### Estimación para nuestros pasos (derivada de los datos anteriores; no es una medida)

| Paso | Cálculo | Total aproximado |
|---|---|---|
| Enrutado (40 tokens de salida) | 1,8 s + 40/291 s | ≈ 2 s |
| Composición (350 tokens de salida) | 1,8 s + 350/291 s | ≈ 3 s |
| Página precalculada desde CDN | sin modelo | décimas de segundo |

### Qué percibe la persona

- Menos de 0,1 s se siente instantáneo; hasta 1 s no rompe el hilo; a partir de unos 10 s se pierde la atención. Son los umbrales clásicos de Nielsen. [sin verificar hoy; citado de memoria] https://www.nngroup.com/articles/response-times-3-important-limits/
- Dos o tres segundos **en cada pantalla** de un recorrido de seis pasos se nota mucho. Dos segundos **una vez**, tras escribir una pregunta, se acepta bien.

### Técnicas

- **Precálculo**: todo lo enumerable se sirve hecho. Es la técnica que más ahorra.
- **Caché en el borde** (CloudFront): las páginas de nodo y las especificaciones JSON precalculadas se sirven desde la CDN. Las composiciones en vivo se pueden guardar con clave «nodo + elecciones» y reutilizar.
- **Respuesta optimista**: al elegir una opción, se muestra al instante el nodo precalculado; si la IA propone un orden mejor, se aplica solo a lo que aún no está en pantalla. Nunca mover lo que la persona ya está leyendo.
- **Esqueletos**: huecos con la forma de las piezas mientras llega la respuesta. Con tamaño reservado para que nada salte.
- **Emisión en flujo**: útil si se pinta pieza a pieza. Para un JSON corto de enrutado no aporta.
- **Caché de prompt**: reduce coste y algo de latencia en el prefijo fijo. Mínimo de 512 tokens en Haiku 5.5 [visto en la ficha de AWS].
- **Precalentado**: una llamada programada mantiene viva la gramática compilada y, si compensa, la caché de 1 hora.
- **Tiempo máximo y alternativa**: si el modelo no responde en 3–4 s [supuesto], se sirve el camino determinista. La persona nunca ve un error.
- **Enrutado local sin modelo** como primera criba: coincidencia por palabras clave o por vectores precalculados para las preguntas frecuentes. El modelo solo entra si no hay coincidencia clara.

---

## 7. Accesibilidad

### WCAG 2.2 y contenido que cambia

WCAG 2.2 es Recomendación del W3C (versión publicada el 12 dic 2024) [visto] https://www.w3.org/TR/WCAG22/ . Criterios que más afectan a una interfaz que se monta sola:

| Criterio | Nivel | Qué exige aquí |
|---|---|---|
| 4.1.3 Mensajes de estado | AA [nivel citado de memoria] | Avisar de «cargando» y «contenido actualizado» con `role="status"` o `aria-live="polite"`, sin robar el foco |
| 2.4.3 Orden del foco | A [visto] | Al aparecer piezas nuevas, el orden de tabulación debe seguir teniendo sentido |
| 2.4.11 Foco no oculto (mínimo) | AA [visto] | Cabeceras fijas o burbujas de chat no pueden tapar el elemento enfocado |
| 2.2.2 Pausar, detener, ocultar | A [visto] | Cualquier animación o contenido que se actualice solo debe poder pararse |
| 2.2.1 Tiempo ajustable | A [visto] | Sin límites de tiempo en las preguntas |
| 2.3.3 Animación por interacción | AAA [visto] | Respetar `prefers-reduced-motion`: sin efectos de ensamblado, aparición directa |
| 1.4.10 Reajuste | AA [visto] | Sin desplazamiento en dos direcciones: clave en móvil y tableta |
| 2.5.8 Tamaño del objetivo (mínimo) | AA [nivel citado de memoria] | Opciones de al menos 24 × 24 px CSS |
| 3.2.2 Al introducir datos | A [nivel citado de memoria] | Elegir una opción no debe cambiar el contexto por sorpresa; mejor un botón «continuar» o un cambio anunciado |
| 4.1.2 Nombre, función, valor | A [nivel citado de memoria] | Cada pieza del catálogo con sus roles y nombres accesibles |
| 3.3.7 Entrada redundante | A [nivel citado de memoria] | No volver a pedir lo ya elegido en el camino |

### Reglas prácticas para este diseño

- **La accesibilidad se resuelve en el catálogo**: cada pieza se audita una vez. El modelo solo ordena piezas ya accesibles. Es otra ventaja del catálogo cerrado frente al HTML libre.
- **Región viva única y sobria**: un solo `aria-live="polite"` que diga «Se han añadido 3 secciones sobre sueño». No leer todo el contenido nuevo.
- **Foco**: tras elegir, mover el foco al encabezado de la nueva sección (`tabindex="-1"`), no al principio de la página. No mover el foco por actualizaciones que la persona no ha pedido.
- **Nada salta**: reservar altura a los esqueletos; no insertar contenido por encima de donde se está leyendo.
- **Movimiento reducido**: con `prefers-reduced-motion`, sin animación de «piezas que encajan».
- **Cada camino con URL** y navegable con «atrás» y «adelante» del navegador.
- **Funciona sin JavaScript**: las opciones son enlaces `<a href>` a páginas reales; el campo de texto libre es un `<form>` que envía al servidor y redirige al nodo. El JavaScript solo mejora.
- **Jerarquía de encabezados estable** aunque cambie el orden de las piezas: cada pieza declara su nivel relativo.
- **Lenguaje claro** y alternativa humana siempre visible (teléfono, farmacia).
- El aviso «estás hablando con una IA» también debe ser accesible: el art. 50.5 del Reglamento de IA exige que la información cumpla los requisitos de accesibilidad aplicables [visto] https://artificialintelligenceact.eu/article/50/

### Ley Europea de Accesibilidad (Directiva (UE) 2019/882; en España, Ley 11/2023)

Con cuidado; esto no es asesoramiento jurídico.

- La Ley 11/2023, título I, se aplica a una lista cerrada de servicios prestados a consumidores. Entre ellos, art. 2.2.f): «Servicios de comercio electrónico» [visto] https://www.boe.es/buscar/act.php?id=BOE-A-2023-11022
- Se aplica desde el 28 de junio de 2025 [tercero] https://www.cuatrecasas.com/es/global/propiedad-intelectual/art/claves-proxima-entrada-vigor-ley-accesibilidad-espana
- Art. 3.3: «Las microempresas que presten servicios estarán exentas de cumplir los requisitos de accesibilidad» [visto, BOE]. Microempresa: menos de 10 personas y hasta 2 millones de euros de volumen de negocio o balance [tercero] https://www.ccpc.ie/business/enforcement/accessibility/european-accessibility-act-guidelines-for-microenterprises/
- Comercio electrónico, según la Directiva: servicios prestados a distancia, por webs y aplicaciones, a petición individual del consumidor y **con vistas a celebrar un contrato de consumo** [tercero; definición citada de memoria].
- Aplicación a EPI10:
  - **Web pública que solo informa**: en sentido estricto, es dudoso que sea «servicio de comercio electrónico». Pero es la puerta de entrada a la compra del informe y de los suplementos; si lleva a contratar, el recorrido completo se puede considerar parte del servicio. **Zona gris: pedir criterio jurídico.**
  - **Portal de clientes donde se compra el informe**: sí es comercio electrónico. Entra en el ámbito, salvo que EPI10 sea microempresa.
  - **Tamaño de EPI10**: desconocido. Pregunta abierta para el cliente (plantilla y facturación).
- Recomendación: cumplir **WCAG 2.2 AA en web y portal** aunque la exención pudiera aplicar. Motivos: el público incluye personas mayores, la exención desaparece al crecer, y el aviso de IA debe ser accesible en todo caso.
- La norma técnica armonizada (EN 301 549) remite a WCAG 2.1 AA. [sin verificar hoy; de memoria] Cumplir 2.2 AA cubre 2.1 AA.

---

## 8. SEO

- **Buscadores clásicos**. Google procesa JavaScript en tres fases (rastreo, renderizado, indexado) y recomienda renderizado en servidor o prerrenderizado porque «it makes your website faster for users and crawlers, and not all bots can run JavaScript». Pide rutas con la History API y no con fragmentos (`#`), y enlaces `<a href>` reales [visto] https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- **Rastreadores de IA**. El estudio de Vercel y MERJ (17 dic 2024; 569 millones de peticiones de GPTBot y 370 millones de Claude en un mes) concluye: «none of the major AI crawlers currently render JavaScript». Gemini y AppleBot sí lo hacen. Recomiendan renderizar en servidor el contenido principal, los metadatos y la navegación [visto] https://vercel.com/blog/the-rise-of-the-ai-crawler . El estudio tiene dos años; la conducta puede haber cambiado. [sin verificar] el estado actual; comprobar en los registros del servidor.
- **Consecuencia directa**: lo que solo aparece tras una interacción o lo compone el modelo en el navegador **no existe** para ChatGPT, Claude o Perplexity, y es frágil para Google (el rastreador no pulsa opciones ni escribe preguntas).
- Por eso conviene:
  - **Una URL por nodo** (`/camino/sueno`, `/camino/energia/deporte`) y, si aporta, **una URL por pieza de contenido** (`/saber/que-es-la-nutrigenetica`).
  - HTML completo desde el servidor o estático. El «elige tu camino» es una capa encima.
  - `rel="canonical"` para que las variantes de orden o con parámetros no dupliquen contenido. Las composiciones personalizadas en vivo, con `noindex` o sin URL propia.
  - Mapa del sitio con todos los nodos y enlazado interno entre nodos vecinos (el grafo es, de hecho, la arquitectura de enlaces).
- **Datos estructurados** (schema.org, JSON‑LD, generados desde el mismo catálogo):
  - `Organization` y `WebSite`.
  - `Article` o `MedicalWebPage` en páginas explicativas, con autor y revisor profesional y fecha de revisión.
  - `FAQPage` donde haya preguntas reales. Google ha restringido los resultados enriquecidos de FAQ a ciertos sitios. [sin verificar hoy]
  - `BreadcrumbList` que refleje el camino.
  - `Product` solo cuando haya ficha de producto real; cuidado con las alegaciones también en los datos estructurados.
- **Visibilidad en buscadores de IA**:
  - Contenido en HTML servido, con respuestas directas y cortas al principio de cada pieza.
  - Decidir en `robots.txt` qué robots se permiten (rastreo para entrenamiento frente a búsqueda en vivo).
  - Autoría y revisión visibles: en temas de salud, la fiabilidad pesa más. [sin verificar; criterio general de calidad de Google]
  - `llms.txt` es una propuesta sin adopción confirmada por los grandes proveedores. [sin verificar] Barato de añadir; no contar con él.
- Efecto en la arquitectura: **el SEO, por sí solo, obliga al nivel 0.** Aunque la IA en vivo fuera gratis e instantánea, haría falta la versión renderizada en servidor de cada nodo.

---

## 9. Analítica de caminos

### Modelo de eventos propuesto

| Evento | Cuándo | Propiedades (solo estas) |
|---|---|---|
| `nodo_visto` | Se muestra un nodo | `nodo_id`, `nodo_previo_id`, `profundidad`, `origen` (opción, texto libre, enlace directo, buscador), `version_grafo`, `tipo_dispositivo` |
| `opcion_elegida` | Se elige una opción | `nodo_id`, `opcion_id`, `posicion`, `ms_hasta_elegir` (en tramos) |
| `texto_libre_clasificado` | Se envía texto libre | `tema_id` (de una lista cerrada), `nodo_destino_id`, `confianza` (alta, media, baja), `sin_coincidencia` (sí o no), `longitud` (en tramos). **Nunca el texto** |
| `pieza_vista` | Una pieza entra en pantalla | `pieza_id`, `nodo_id`, `posicion` |
| `composicion_ia` | El nivel 2 compone | `nodo_id`, `resultado` (válida, corregida, alternativa determinista), `ms`, `variante_experimento` |
| `salida` | Enlace de salida | `destino` (farmacia, portal, contacto), `nodo_id` |
| `abandono` | Se deduce al agregar | Último `nodo_id` de la sesión sin `salida`. No hace falta un evento en el cliente |

- Identificador: solo de **sesión**, aleatorio, en memoria de la pestaña. Sin cookie, sin almacenamiento local, sin identificador entre días.
- Con esto salen: Sankey de transiciones nodo → nodo, embudos por camino, ranking de temas de texto libre, tasa de «sin coincidencia» (lo que la web no sabe responder: la señal más valiosa para el equipo de contenidos) y abandono por nodo.

### Herramientas

| Herramienta | Licencia y alojamiento | Sin cookies | Caminos y embudos | Notas | URL |
|---|---|---|---|---|---|
| **PostHog** | Código abierto (licencia mixta). Nube UE «hosted on servers based in Frankfurt». Autoalojado posible, pero «we do not provide support for self-hosted instances» [visto] | Modo sin cookies `cookieless_mode: 'always'` o `'on_reject'`; hay que activarlo en el proyecto [tercero]. En la nube UE, la captura de IP viene desactivada por defecto en proyectos nuevos [visto] | Embudos y gráfico de rutas de usuario [sin verificar hoy; de memoria] | La más completa. Riesgo: capta mucho por defecto (autocaptura, grabaciones); hay que apagarlo | https://posthog.com/docs/privacy/gdpr-compliance |
| **Plausible** | AGPL‑3.0. Alojado en la UE por empresa de Estonia; versión comunitaria autoalojable | «We do not use cookies or generate persistent visitor identifiers». Huella diaria con sal que se borra cada 24 h [visto] | Embudos de 2 a 8 pasos, solo en el plan Business. Sin Sankey [visto] | La más sobria. Los eventos con propiedades cubren el modelo; el Sankey habría que hacerlo aparte | https://plausible.io/data-policy · https://plausible.io/docs/funnel-analysis |
| **Matomo** | GPL‑3.0. Autoalojado gratuito o nube | Configurable sin cookies ni datos personales; pierde precisión en visitantes únicos [visto] | Embudos y flujo de usuarios como complementos [sin verificar hoy] | Su propia página recomienda tratar el seguimiento con JavaScript como sujeto a consentimiento en Alemania | https://matomo.org/faq/new-to-piwik/how-do-i-use-matomo-analytics-without-consent-or-cookie-banner/ |
| **Umami** | MIT. Autoalojable (Postgres) | Sin cookies [sin verificar hoy] | Embudos y recorridos [sin verificar hoy] | Ligero; buena opción dentro del AWS del cliente | https://github.com/umami-software/umami |
| **Propia** | En el AWS del cliente: un punto de recogida → almacén (Postgres, o S3 con Athena) | Total control | Sankey a medida con una consulta de transiciones | Pocas horas de trabajo si el modelo de eventos es el de arriba. Los datos no salen de la cuenta. Sin panel hecho | — |

- Sugerencia: **recogida propia mínima para los eventos de camino** (son pocos, y es lo que el cliente quiere aprender) más **Plausible o Umami** para el tráfico general. PostHog si el equipo quiere explorar por su cuenta y acepta configurarlo con cuidado.
- Sankey: nodos = pantallas, enlaces = transiciones con su volumen. Limitar a los caminos más frecuentes y agrupar el resto en «otros». Complementar con un embudo por camino y una tabla de temas.

### Privacidad

- **Cookies y consentimiento**. La AEPD publicó en enero de 2024 una guía que permite eximir del consentimiento a las cookies de medición de audiencia si se limitan estrictamente a medir, por cuenta exclusiva del editor, sin reutilización ni cruce, y con conservación acotada [tercero; no leí el PDF] https://www.aepd.es/guias/guia-cookies-analiticas-externas.pdf . Con analítica sin cookies ni identificadores persistentes, el banner de analítica deja de ser necesario según los proveedores (Plausible lo afirma [visto]); confirmarlo con quien lleve la protección de datos del cliente.
- **RGPD**. Una IP y un identificador de sesión pueden ser datos personales. Base probable: interés legítimo para medición agregada. Informar en la política de privacidad. Contrato de encargo con cada proveedor. No es asesoramiento jurídico.
- **El riesgo específico: el texto libre sobre salud.**
  - El TJUE (asunto C‑21/23, Lindenapotheke, 4 oct 2024) declaró que los datos que un cliente introduce al pedir medicamentos sin receta en línea son datos de salud, porque permiten **deducir** información sobre la salud de una persona identificada o identificable, aunque solo sea con cierta probabilidad y aunque el pedido sea para otra persona. Exige consentimiento explícito [visto: nota de prensa 159/24] https://curia.europa.eu/jcms/upload/docs/application/pdf/2024-10/cp240159en.pdf
  - Ese caso trata de clientes identificados (nombre y dirección). Aquí los visitantes son anónimos. Pero si el texto («tengo diabetes y…») se guarda junto a una IP, un identificador o un correo, la lectura amplia del art. 9 se acerca mucho.
  - Además, la gente escribe nombres, teléfonos o diagnósticos de familiares en cualquier campo libre.
- **Cómo minimizarlo** (protección de datos desde el diseño):
  1. **No guardar el texto en crudo.** Se clasifica en memoria y se descarta. Se guarda solo `tema_id` y `nodo_destino_id`.
  2. **Lista cerrada de temas** poco granulares («sueño», «energía», «digestión»), sin categorías que sean diagnósticos.
  3. **Sin identificadores persistentes.** Sesión en memoria. Sin IP en los eventos (truncar o descartar en el borde).
  4. **Desactivar los registros que copian el texto**: registros de acceso con la consulta en la URL (enviar el texto por POST), registro de invocaciones de Bedrock («Invocation logs» es una función opcional [visto en la ficha de AWS]), trazas de errores y grabaciones de sesión.
  5. **Proveedor del modelo dentro de la UE y sin retención**: Bedrock con perfil `eu.`; el tratamiento queda en la cuenta de AWS del cliente. Revisar las condiciones de datos de Bedrock: https://docs.aws.amazon.com/bedrock/latest/userguide/data-protection.html [sin verificar hoy el detalle]
  6. **Aviso junto al campo**: «No escribas datos personales ni médicos. No guardamos tu texto».
  7. **Umbral de agregación**: no mostrar en informes temas o caminos con menos de N sesiones [supuesto: N = 10].
  8. **Separación total** entre la analítica de la web pública y el portal de clientes. No unir sesiones anónimas con cuentas.
  9. Si en el futuro se quiere guardar texto para mejorar el clasificador: muestra pequeña, con limpieza automática de datos personales, consentimiento explícito y evaluación de impacto. No para febrero.
- Conviene una evaluación de impacto (EIPD) ligera del conjunto «web + asistente», por tratarse de salud y de tecnología nueva. Decisión del responsable de protección de datos del cliente.

---

## 10. Riesgos específicos de salud

### Alegaciones nutricionales y de salud: Reglamento (CE) 1924/2006

- Qué dice la Comisión: el Reglamento cubre las declaraciones en el etiquetado, la presentación **y la publicidad** de alimentos (los complementos alimenticios lo son). El Registro de la UE «lists all permitted nutrition claims and all authorised and non-authorised health claims». Los alimentos con declaraciones que puedan inducir a error están prohibidos en el mercado de la UE [visto] https://food.ec.europa.eu/food-safety/labelling-and-nutrition/nutrition-and-health-claims_en
- Registro: https://food.ec.europa.eu/food-safety/labelling-and-nutrition/nutrition-and-health-claims/eu-register-health-claims_en
- Detalle por artículos. **[sin verificar hoy: EUR‑Lex no se dejó leer con la herramienta; cito de memoria, comprobar antes de usarlo en la propuesta]** https://eur-lex.europa.eu/eli/reg/2006/1924/oj
  - Art. 10.1: prohibidas las declaraciones de propiedades saludables salvo las autorizadas e incluidas en las listas.
  - Art. 10.3: las referencias a beneficios generales («bueno para tu salud») solo si van acompañadas de una declaración autorizada concreta.
  - Art. 12: no se admiten, entre otras, las que aludan a recomendaciones de médicos o profesionales concretos, ni las que sugieran que no consumir el producto perjudica la salud.
  - Art. 14: las de reducción del riesgo de enfermedad requieren autorización específica.
  - La redacción autorizada admite cierta flexibilidad, pero el sentido debe ser el mismo.
- Además, un complemento no puede presentarse como algo que previene, trata o cura enfermedades (Directiva 2002/46/CE, art. 6.2; Reglamento (UE) 1169/2011, art. 7.3). **[sin verificar hoy; de memoria]**
- Consecuencias para el diseño:
  - Una web «que informa, no vende» sigue siendo **comunicación comercial** si promueve la marca o sus productos. «Prevención» y «gemelo digital» son palabras de riesgo cuando aparecen junto a un suplemento.
  - Un modelo que redacta en vivo puede producir una alegación no autorizada en cualquier momento. No hay instrucción que lo garantice al 100 %.
  - Por eso: **texto aprobado por el equipo, y el modelo solo selecciona.**

### Que el modelo no improvise consejos médicos

- **Regla de oro: el modelo emite identificadores, no frases.** El esquema de salida solo admite `pieza_id` y `contenido_id` de listas cerradas (`enum`). No hay ningún campo de texto libre que llegue a la pantalla. La salida estructurada garantiza que el identificador existe.
- **Biblioteca de contenidos aprobados**: cada bloque con su identificador, versión, revisor, fecha, fuente y, si lleva alegación, su referencia en el registro de la UE.
- **Segunda validación en servidor**: reglas deterministas de compatibilidad (por ejemplo, no poner una pieza de producto junto a una de enfermedad).
- **Derivación**: si el texto libre menciona enfermedad, medicación, embarazo, menores o urgencia, el clasificador lo manda a un nodo fijo: «esto es para tu médico o tu farmacéutico», sin más contenido. Lista de señales mantenida por el equipo.
- **Frontera con el producto sanitario**: un software que da recomendaciones individualizadas con finalidad médica puede ser producto sanitario (Reglamento (UE) 2017/745). **[sin verificar hoy; de memoria]** Mantener la web en «información general» y dejar lo personalizado para el informe, con profesional detrás. El ejemplo de Ada (§4) va en esa dirección.
- **Pruebas antes de publicar**: batería de preguntas difíciles (enfermedades, fármacos, intentos de manipular al modelo, otros idiomas). Criterio de aceptación: 0 respuestas fuera de la biblioteca, que es comprobable porque la salida son identificadores.
- **Registro de auditoría sin datos personales**: qué composición se sirvió (identificadores y versión), no qué se preguntó.

### Reglamento de IA de la UE: transparencia

- **Artículo 50.1** del Reglamento (UE) 2024/1689: los proveedores deben garantizar que los sistemas de IA destinados a interactuar directamente con personas se diseñen de modo que estas sepan que interactúan con una IA, salvo que sea evidente por el contexto. **Artículo 50.5**: la información se da de forma clara y distinguible, a más tardar en la primera interacción, y cumpliendo los requisitos de accesibilidad [visto] https://artificialintelligenceact.eu/article/50/
- **Fecha de aplicación: 2 de agosto de 2026** (art. 113). Ya está en vigor; en febrero de 2027 aplica de lleno [visto en la misma página].
- El «ómnibus» de IA (Reglamento (UE) 2026/1744, en vigor desde el 27 jul 2026) aplazó las obligaciones de alto riesgo a diciembre de 2027, **no el artículo 50**. Solo dio plazo hasta el 2 dic 2026 para el marcado de contenido sintético (art. 50.2) en sistemas ya comercializados. La Comisión adoptó directrices sobre transparencia el 20 jul 2026. Multas de hasta 15 millones de euros o el 3 % de la facturación mundial (art. 99.4) [tercero] https://www.goodwinlaw.com/en/insights/publications/2026/08/alerts-technology-dpc-eu-ai-act-transparency-obligations-now-in-force
- Otra fuente da el 2 feb 2027 para el art. 50.2; es contradictoria con la anterior y no afecta al 50.1 [tercero] https://www.taylorwessing.com/de/global-data-hub/2026/the-digital-omnibus-proposal/gdh---the-digital-omnibus-changes-to-the-ai-act
- Quién está obligado: el «proveedor» del sistema. Si EPI10 pone en servicio el asistente con su nombre, probablemente lo sea; el fabricante del modelo es otro eslabón. **Pedir criterio jurídico.**
- Aplicación práctica:
  - Etiqueta visible y accesible **antes de la primera interacción** con el campo de texto: «Asistente con IA. Ordena contenidos revisados por nuestro equipo. No da consejo médico».
  - En el nivel 0 (sin IA en vivo) no hay interacción con un sistema de IA, y por tanto no hay obligación del 50.1. No conviene presentar como «IA» lo que no lo es.
  - Si alguna vez se muestran textos o imágenes generados, entra el marcado del art. 50.2.
- Clasificación de riesgo: un asistente informativo de este tipo no parece de alto riesgo. [sin verificar; revisar el anexo III con asesoría]

---

## 11. Recomendación

### Arquitectura por niveles

| Nivel | Qué hace | IA en vivo | Qué se ve | Riesgo |
|---|---|---|---|---|
| **0. Grafo curado** | 20–40 nodos [supuesto] con URL propia, renderizados en servidor o estáticos, montados con el catálogo. Cada nodo es una especificación JSON (lista ordenada de piezas e identificadores de contenido) guardada en el repositorio. Opciones como enlaces. La transición entre nodos se anima como «piezas que se ensamblan» | No. **Sí en la edición**: un modelo propone composiciones y borradores; el equipo aprueba | «Elige tu camino» fluido, instantáneo | Mínimo |
| **1. Enrutado de texto libre** | Un campo «cuéntanos qué te preocupa». Un modelo pequeño lo clasifica en `{tema_id, nodo_id, confianza}` con salida estructurada. Confianza baja → nodo «no te he entendido» con opciones. Señales médicas → nodo de derivación | Sí, una llamada corta (≈ 2 s) | La persona escribe y aterriza en el camino adecuado | Bajo: el modelo no produce texto visible |
| **2. Composición validada** | A partir de las elecciones y el tema, el modelo devuelve una especificación con el mismo formato que los nodos: piezas del catálogo e identificadores de contenido aprobado. Se valida (esquema + reglas). Si falla o tarda, se sirve la composición por defecto del nodo | Sí (≈ 3 s), solo donde aporte | Una página «montada para ti» | Medio: latencia, SEO (no indexable), más pruebas |

Esquema técnico (todo en el AWS del cliente, región UE):

- Web: generador estático o renderizado en servidor → S3 + CloudFront (o equivalente). Las especificaciones de nodo son ficheros JSON versionados.
- Catálogo: componentes propios, accesibles, con esquema por pieza. **El contrato es nuestro**; se puede pintar con json-render o con un intérprete propio de pocas líneas.
- Función de enrutado y composición: una función sin servidor en `eu-south-2` → Bedrock, perfil `eu.anthropic.claude-haiku-5-5`, salida estructurada, razonamiento desactivado, caché de prompt, tiempo máximo y tope de gasto.
- Analítica: punto de recogida propio con el modelo de eventos de §9.
- Interruptores: nivel 1 y nivel 2 se encienden y apagan sin desplegar.
- El mismo formato de especificación sirve para los tres niveles. Pasar de precalculado a compuesto en vivo es cambiar quién escribe el JSON.

### Qué entra en febrero de 2027 y qué después

Quedan unas diez semanas, con las fiestas en medio, y los diseños y el catálogo definitivo aún no han llegado.

- **Febrero (imprescindible)**:
  - Nivel 0 completo: grafo, catálogo, contenidos aprobados, URL por nodo, WCAG 2.2 AA, datos estructurados.
  - Analítica de caminos con Sankey y embudos.
  - **Nivel 1** con aviso de IA, derivación médica y sin guardar texto. Es lo que hace cierto el «guiado por IA» con el menor riesgo.
- **Febrero (si el contenido está aprobado a mediados de enero)**:
  - Nivel 2 **solo como piloto**: un único punto (la página de resultado tras el texto libre), para una parte del tráfico, con alternativa determinista.
- **Después (marzo–junio)**:
  - Ampliar o retirar el nivel 2 según la medición.
  - Usar la analítica para rehacer el grafo: los temas «sin coincidencia» se convierten en nodos nuevos.
  - Idiomas, conexión con el portal y con el informe.
- **Dependencias que pueden mover la fecha**: diseños y catálogo visual; revisión de alegaciones; acceso al modelo en Bedrock en la cuenta del cliente (algunos modelos piden habilitación); criterio jurídico sobre los arts. 50 y 9.

### Cómo se mide si la IA aporta

- **Nivel 1 (enrutado)**:
  - Uso: % de sesiones que escriben texto libre.
  - Acierto: % con confianza alta; % «sin coincidencia»; % que, tras ser enrutadas, vuelven atrás en menos de 10 s [supuesto] (señal de mal enrutado).
  - Valor: profundidad del camino y tasa de `salida` hacia farmacia o portal, comparadas con las sesiones que solo usan opciones.
  - Calidad: revisión mensual de una muestra sintética (no de textos reales) contra un conjunto de preguntas etiquetadas por el equipo.
- **Nivel 2 (composición)**: prueba A/B frente a la composición por defecto.
  - Métrica principal: tasa de `salida` (ir a farmacia, pedir información, crear cuenta).
  - Secundarias: piezas vistas, profundidad, abandono en el nodo.
  - De guarda: tiempo hasta contenido útil (p75 por debajo de 3 s [supuesto]), % de composiciones servidas por la alternativa, incidencias de contenido (objetivo: 0).
  - Regla de decisión fijada de antemano: si tras N sesiones [supuesto: calcular con el tráfico real] no mejora la métrica principal o empeora las de guarda, se apaga. Con tráfico de pyme, la prueba puede tardar meses en ser concluyente; hay que decirlo al cliente.
- **Coste**: gasto mensual del modelo por 1.000 visitas, comparado con §5. Alarma si se duplica.
- **Aprendizaje de negocio** (lo que el cliente pidió): los 10 caminos más recorridos, los 10 temas más escritos, los 10 puntos de abandono. Informe mensual.

### ¿Se sostiene la hipótesis?

- **Sí**: la práctica del sector («production systems mostly settled on constrained, allow-listed components»), las exigencias de SEO y accesibilidad, la regulación de alegaciones y el plazo empujan en la misma dirección.
- **Matices que la corrigen**:
  1. No es por coste (§5). Decirlo así al cliente evita la discusión «pero si la IA es barata».
  2. La mejor versión no es «IA solo donde aporta» sino «**IA en la edición siempre; en la visita, solo seleccionar**».
  3. El cliente pidió ver «la IA montando piezas en tiempo real». El nivel 0 solo puede decepcionar. Hace falta el nivel 1 visible y una demostración del nivel 2.
  4. Google muestra que una interfaz generada gusta más que el texto plano. El efecto existe; por eso el nivel 2 se mide en vez de descartarse.
  5. No hay caso público comparable. La apuesta es novedosa y la evidencia sobre su valor habrá que generarla.
- **Opción descartada**: «todo IA» con chat como entrada principal. Latencia en cada paso, nada indexable, analítica sucia y máximo riesgo regulatorio.

---

## 12. Fuentes

Consultadas el 29 nov 2026.

**Patrones, librerías y estándares**

- https://ai-sdk.dev/docs/ai-sdk-ui/generative-user-interfaces
- https://ai-sdk.dev/docs/ai-sdk-rsc/overview
- https://github.com/vercel/ai (metadatos por la API de GitHub) · https://registry.npmjs.org/ai
- https://github.com/vercel-labs/json-render · https://registry.npmjs.org/@json-render/core
- https://a2ui.org/ · https://github.com/a2ui-project/a2ui · https://registry.npmjs.org/@a2ui/react
- https://docs.ag-ui.com/introduction · https://github.com/ag-ui-protocol/ag-ui
- https://docs.copilotkit.ai/generative-ui · https://github.com/CopilotKit/CopilotKit
- https://www.assistant-ui.com/docs/guides/tool-ui · https://github.com/assistant-ui/assistant-ui
- https://www.thesys.dev/ · https://github.com/thesysdev/openui
- https://github.com/tambo-ai/tambo
- https://developers.openai.com/apps-sdk
- https://developers.openai.com/api/docs/guides/chatkit · https://github.com/openai/chatkit-js
- https://github.com/modelcontextprotocol/ext-apps · https://github.com/MCP-UI-Org/mcp-ui
- https://docs.langchain.com/langsmith/generative-ui-react · https://github.com/langchain-ai/langgraphjs
- https://hashbrown.dev/ · https://github.com/liveloveapp/hashbrown
- https://platform.claude.com/docs/en/build-with-claude/structured-outputs
- https://developers.openai.com/api/docs/guides/structured-outputs
- https://github.com/narrowin/awesome-generative-ui
- Registro de npm (versiones y fechas de los paquetes citados): https://registry.npmjs.org/

**Referencias en producción**

- https://research.google/blog/generative-ui-a-rich-custom-visual-interactive-user-experience-for-any-prompt/
- https://www.thorne.com/
- https://www.personanutrition.com/
- https://zoe.com/
- https://ada.com/
- https://tianpan.co/blog/2026-04-27-generative-ui-production-discipline (solo vía resumen de búsqueda)
- https://docs.revenuehunt.com/customer-success/quiz-for-supplements-wellness/ (solo vía resumen de búsqueda)
- https://octaneai.com/case-studies/eversio-wellness (solo vía resumen de búsqueda)
- https://www.digioh.com/client/obvi (solo vía resumen de búsqueda)

**Precios y latencia**

- https://platform.claude.com/docs/en/about-claude/pricing
- https://platform.claude.com/docs/en/build-with-claude/claude-in-amazon-bedrock
- https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-anthropic-claude-haiku-5-5.html
- https://aws.amazon.com/bedrock/pricing/ (leída; no mostró los precios de Claude)
- https://custom.typingmind.com/tools/estimate-llm-usage-costs/amazon-bedrock/eu-anthropic-claude-haiku-5-5 (agregador)
- https://developers.openai.com/api/docs/pricing
- https://aistudio.google.com/docs/pricing
- https://www.requesty.ai/data/weekly/2026-w46/speed-up
- https://artificialanalysis.ai/models/claude-haiku-5-5-low/providers
- https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-latency
- https://www.nngroup.com/articles/response-times-3-important-limits/ (no consultada hoy)

**Accesibilidad**

- https://www.w3.org/TR/WCAG22/
- https://www.boe.es/buscar/act.php?id=BOE-A-2023-11022 (Ley 11/2023; leídos los arts. 2, 3 y 16)
- https://www.cuatrecasas.com/es/global/propiedad-intelectual/art/claves-proxima-entrada-vigor-ley-accesibilidad-espana (solo vía resumen de búsqueda)
- https://www.ccpc.ie/business/enforcement/accessibility/european-accessibility-act-guidelines-for-microenterprises/ (solo vía resumen de búsqueda)

**SEO**

- https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- https://vercel.com/blog/the-rise-of-the-ai-crawler

**Analítica y privacidad**

- https://posthog.com/docs/privacy/gdpr-compliance
- https://posthog.com/docs/privacy/cookieless-tracking (solo vía resumen de búsqueda)
- https://plausible.io/data-policy · https://plausible.io/docs/funnel-analysis · https://github.com/plausible/analytics
- https://matomo.org/faq/new-to-piwik/how-do-i-use-matomo-analytics-without-consent-or-cookie-banner/ · https://github.com/matomo-org/matomo
- https://github.com/umami-software/umami
- https://www.aepd.es/guias/guia-cookies-analiticas-externas.pdf (solo vía resumen de búsqueda)
- https://curia.europa.eu/jcms/upload/docs/application/pdf/2024-10/cp240159en.pdf (TJUE, C‑21/23, nota de prensa 159/24)
- https://docs.aws.amazon.com/bedrock/latest/userguide/data-protection.html (no consultada hoy)

**Regulación de salud e IA**

- https://food.ec.europa.eu/food-safety/labelling-and-nutrition/nutrition-and-health-claims_en
- https://food.ec.europa.eu/food-safety/labelling-and-nutrition/nutrition-and-health-claims/eu-register-health-claims_en (enlace del registro; no consultado hoy)
- https://eur-lex.europa.eu/eli/reg/2006/1924/oj (intentada; ilegible con la herramienta)
- https://artificialintelligenceact.eu/article/50/
- https://www.goodwinlaw.com/en/insights/publications/2026/08/alerts-technology-dpc-eu-ai-act-transparency-obligations-now-in-force
- https://www.taylorwessing.com/de/global-data-hub/2026/the-digital-omnibus-proposal/gdh---the-digital-omnibus-changes-to-the-ai-act (solo vía resumen de búsqueda)

### Pendiente de verificar antes de llevarlo a la propuesta

1. Precios oficiales de Claude en Bedrock UE (consola de AWS).
2. Texto literal de los arts. 10, 12 y 14 del Reglamento 1924/2006, de la Directiva 2002/46/CE (art. 6.2) y del Reglamento 1169/2011 (art. 7.3).
3. Tamaño de EPI10 (¿microempresa?) y criterio jurídico sobre si la web informativa entra en la Ley 11/2023.
4. Quién es «proveedor» a efectos del art. 50 del Reglamento de IA.
5. Latencia real de Haiku 5.5 en Bedrock desde `eu-south-2`.
6. Funciones de rutas y embudos de PostHog, Matomo y Umami en sus versiones actuales.
7. Guía de la AEPD de enero de 2024: leer el PDF original.
8. Si un asistente con recomendaciones individualizadas puede considerarse producto sanitario.
