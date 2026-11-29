# Arquitectura de la fase 2 · web y portal dentro del AWS de EPI10

29 de noviembre de 2026 · Skilland para EPI10 Salud · documento interno, base de la parte técnica de la propuesta

Se apoya en la decisión del 27 nov: todo en una cuenta de AWS a nombre de EPI10, aislada de Skilland, cada pieza en su caja y los datos de salud fuera de Odoo. La planta base (instancia, red, copias, correo y dominios) la define el carril de infraestructura en `../infra-aws/arquitectura_aws.md`, que hoy está en curso. Este documento dice **qué añade la fase 2** a esa planta. Donde los dos se toquen, manda el de infraestructura.

---

## 1. Vista de pájaro

![Vista de pájaro · fase 2](diagramas/fase2-vista-pajaro-claro.png)

Versión oscura: `diagramas/fase2-vista-pajaro-oscuro.png`. Fuente editable: `diagramas/fase2-vista-pajaro.html`.

**Lo que hay que entender:**

- Son cuatro piezas. Dos son nuevas (web y portal), una ya existe (orquestador) y otra es de gestión (Odoo).
- **Los datos de salud se quedan en el portal.** La web no los pide. Odoo no los recibe.
- El orquestador es el único que habla con todos. Convierte lo que hace el cliente en tareas para el equipo.
- Fuera de la cuenta solo hay dos servicios: el modelo de IA y Stripe. Ninguno recibe datos de salud.

---

## 2. Las cajas

| Caja | Qué hace | Quién entra | Datos que guarda | Estado |
|---|---|---|---|---|
| **Web pública** | «Elige tu camino», fichas de fórmulas y analítica de caminos | Cualquiera, sin cuenta | Contenido público y eventos anónimos | Nueva |
| **Portal de clientes** | Cuenta, consentimiento, cuestionarios, perfil, informe, plan y suplementación | El cliente, con su cuenta | **Datos de salud** e identidad del cliente | Existe una versión sobre OpenEMR; se amplía |
| **Orquestador** | Recibe lo que pasa en el portal y en Stripe, y crea y mueve las tareas | Nadie de EPI10; solo Skilland para mantenerlo | Estado de cada caso, sin contenido clínico | Construido en la fase 1 |
| **Generador de informes** | Convierte los resultados del laboratorio y el cuestionario en un borrador | El equipo de EPI10 | Nada permanente: seudonimiza, redacta y borra | Construido en la fase 1 |
| **Odoo** | Casos, clientes, pedidos y contabilidad | El equipo de EPI10 | Datos de contacto y de gestión. **Nunca de salud** | Fase 1; pasa a Odoo 20 |

El generador vive hoy junto al orquestador. En el diagrama va dentro de él para no sumar cajas.

---

## 3. Dónde viven los datos de salud

### La regla

**Un dato de salud solo existe en el portal.** Las demás piezas reciben, como mucho, un identificador de caso y un estado («cuestionario completo», «informe publicado»).

### Qué cruza cada frontera

| De → a | Qué cruza | Qué no cruza nunca |
|---|---|---|
| Web → portal | El enlace «crear cuenta» y la puerta elegida (orientación, test o «ya tengo mi test») | Lo que la persona escribió en el campo libre |
| Web → modelo de IA | El texto libre, sin identificador, solo para clasificarlo. No se guarda | Correo, nombre, dirección IP ni historial |
| Portal → orquestador | Avisos: «consentimiento firmado», «cuestionario completo», «informe abierto» | Respuestas, resultados e informe |
| Orquestador → Odoo | Alta del caso, cambio de etapa y tareas del equipo | Cualquier dato de salud |
| Orquestador → Stripe | Producto, importe y correo del comprador | Qué test es o por qué lo compra, más allá del nombre del producto |
| Laboratorio → generador | Los ficheros de resultados que sube el equipo | Quedan en el generador solo mientras se redacta |
| Generador → portal | El informe ya revisado y el plan como datos | — |

### Tres casos que parecen inocentes y no lo son

1. **El camino recorrido en la web.** «Miró Descanso» es anónimo en la web. Si se guarda junto a una cuenta, pasa a ser un dato sobre la salud de una persona. Propuesta: el camino solo viaja al portal si la persona crea la cuenta desde ese enlace, y allí se trata como dato del portal, con su consentimiento.
2. **El nombre del producto en Stripe y en Odoo.** Que alguien haya comprado «Test nutrigenético» es un dato de gestión, y es inevitable. Que haya comprado «Nocticum» sugiere un problema de sueño. Por eso las fórmulas, si algún día se venden online, piden revisar esto antes.
3. **Los registros técnicos.** Los registros del servidor y del modelo de IA no deben contener texto escrito por personas. Se configuran para no guardarlo.

### Cómo se aísla

- El portal tiene **su propia base de datos**, en un disco cifrado, a la que solo llega el propio portal.
- La web no tiene ruta de red hacia la base de datos del portal ni hacia Odoo.
- Las copias de seguridad del portal se cifran con una clave que custodia EPI10.
- Acceso de administración con cuentas nominales y doble factor. Skilland entra con un usuario propio que EPI10 puede revocar.
- El detalle (redes, discos, claves, copias) lo fija `../infra-aws/arquitectura_aws.md`.

**Trámites que esto exige** (los firma EPI10 con su asesor; nosotros aportamos la parte técnica):

- Evaluación de impacto de protección de datos: datos genéticos y de salud, a escala.
- Contrato de encargo del tratamiento con Skilland. Ya previsto [contexto postdemo].
- Registro de actividades y política de privacidad de la web y del portal.

---

## 4. La web «elige tu camino»

Resumen de `investigacion_ui_generativa.md` §11, aterrizado en esta cuenta.

| Parte | Qué es | Cómo |
|---|---|---|
| **Páginas** | Un nodo del grafo = una página con su dirección | Se generan al publicar. Cargan sin esperar a la IA y los buscadores las leen |
| **Catálogo de piezas** | Las piezas de Lego: idea, capas del gemelo, pasos, lo que traes y lo que haces, ficha de fórmula, farmacia, cuenta, aviso | Componentes propios sobre los tokens del informe 2.0 |
| **Grafo de caminos** | Qué piezas lleva cada nodo y a dónde se puede ir | Ficheros de datos versionados. El equipo de EPI10 aprueba cada texto |
| **Enrutador de texto libre** | Entiende lo que la persona escribe y la lleva a un nodo | Una función pequeña que llama al modelo. Solo devuelve un nodo de la lista |
| **Compositor** (piloto) | Elige y ordena piezas para una persona | El modelo devuelve la lista de piezas. Se valida. Si falla o tarda, se sirve el nodo preparado |
| **Analítica de caminos** | Qué se elige, qué se escribe (solo el tema) y dónde se abandona | Recogida propia dentro de la cuenta. Sin cookies y sin texto |

**El contrato entre la IA y la página** es el mismo que usa la maqueta (`maqueta/assets/caminos.js`): una lista ordenada de piezas y unas opciones. Lo que cambia entre «preparado» y «compuesto en vivo» es quién escribe esa lista.

**El modelo de IA.** Dos opciones:

| | Amazon Bedrock, perfil europeo | API de Anthropic directa |
|---|---|---|
| Dónde se procesa | Regiones de la UE [investigación §5] | Global por defecto. No vimos opción solo UE [investigación §5] |
| Factura | Dentro de la factura de AWS de EPI10 | Cuenta aparte de EPI10, como la del generador |
| Claves | Sin claves: permisos de la propia cuenta | Una clave que hay que custodiar y rotar |
| Precio | Algo mayor. **Sin verificar en fuente oficial** | Publicado |

Recomendación: **Bedrock con perfil europeo** para la web. El generador de informes puede seguir como está y migrarse después. Hay que comprobar en la consola de la cuenta de EPI10 que el modelo está disponible y a qué precio.

**Límites que se configuran:** tope de gasto mensual, tiempo máximo por respuesta, interruptor para apagar la IA sin publicar de nuevo, y límite de peticiones por visitante.

---

## 5. El portal de clientes

**Punto de partida.** Hay un portal propio construido sobre OpenEMR (`epi10-oe-module`), con acceso, consentimiento, cuestionarios, kit, documentos, mensajes, citas y back office, conectado al orquestador. La maqueta v0.2 añade Mi plan, la cuenta gratuita y «ya tengo mi test».

**Lo que añade la fase 2 para febrero:**

| Pieza | Qué es | Dónde |
|---|---|---|
| Cuenta abierta | Alta desde la web, sin compra previa, con enlace por correo | Portal + orquestador |
| Tres puertas | Orientación, test y «ya tengo mi test» | Portal |
| Orientación | El cuestionario multifórmula de Aitor, con sus reglas | Portal |
| Informe visual | El informe 2.0 dentro del portal, además del PDF | Portal + generador |
| Mi plan | Prioridades, hábitos y suplementación, como datos que llegan del informe | Portal |
| Derivación a farmacia | «Pídelo en tu farmacia» y la pregunta «¿ya lo tienes?» | Portal |
| Línea visual | La misma de la web y del informe | Portal |

**Decisión abierta: seguir sobre OpenEMR o no.**

| | Seguir sobre OpenEMR | Portal propio dentro del orquestador |
|---|---|---|
| A favor | Ya funciona el recorrido de compra a informe. Trae citas, auditoría y permisos | Una pieza menos que mantener. Control total del diseño |
| En contra | Lo nuevo (plan, cuenta abierta) vive en tablas propias que hay que cuidar en cada actualización. La estética cuesta | Hay que rehacer lo que ya existe. Estimado el 7 oct en 56–70 h solo el mínimo [estado actual, 7 oct] |
| Para febrero | Menos riesgo | Más riesgo |

Recomendación: **seguir sobre OpenEMR para febrero** y revisar la decisión después, con uso real. No la hemos contrastado con el código en este sprint: conviene que quien estime la parte técnica lo confirme.

---

## 6. Conexión con el orquestador y con Odoo

Lo que hace el cliente en el portal mueve el trabajo del equipo sin que nadie copie nada:

| El cliente… | El orquestador… | El equipo ve en Odoo… |
|---|---|---|
| Crea su cuenta | Abre el caso | Un caso nuevo en «Cuenta creada» |
| Firma el consentimiento y rellena el cuestionario | Avanza la etapa | «Listo para pedir el test» y la tarea de pedirlo |
| Paga el test | Confirma el cobro | El pedido y la tarea de envío del kit |
| Sube un test de otro laboratorio | Crea una tarea | «Revisar test externo», para Aitor |
| Termina la orientación gratuita | Lo apunta | Un contacto con interés, sin datos de salud |
| Abre su informe | Lo apunta | «Informe entregado» y la tarea de la sesión |

Esto ya funciona así en la fase 1 para el recorrido de compra, con el portal «desconectado» [estado actual, 25 nov]. La fase 2 lo vuelve a conectar y añade las etapas de cuenta abierta, orientación y test externo.

**Qué hay que tocar en lo construido:**

- Orquestador: reconectar el portal, añadir las etapas nuevas y el alta sin compra.
- Odoo (`epi10_ui`): etapas y tareas nuevas. Depende del paso a Odoo 20, que lleva el carril de infraestructura.
- Generador: publicar el plan como datos junto al PDF (previsto en la propuesta del portal v0.2, §5).

---

## 7. Pagos

- **Stripe a nombre de EPI10**, con su banco. La cuenta la crea EPI10 y Skilland la configura [contexto postdemo, trainings].
- El pago ocurre en una página de Stripe. Ningún dato de tarjeta pasa por los servidores de EPI10.
- Stripe avisa al orquestador cuando el pago se confirma. Ya construido y probado en modo de pruebas [estado actual, 23 nov].
- **En febrero se cobra una cosa: el test.** Queda por decidir si «ya tengo mi test» se cobra y cuánto.
- Las fórmulas no se cobran online en febrero (canal farmacia). Si se abren después, hay que añadir productos, envío, devoluciones y la facturación en Odoo.
- Las facturas las emite Odoo. Cómo se enlazan con los cobros de Stripe depende de la contabilidad del Odoo 20 [por definir con Pedro].

---

## 8. Detalle técnico

Para quien construye. Los nombres de servicio son orientativos hasta que cierre el carril de infraestructura.

```mermaid
flowchart LR
  V[Visitante] --> CDN[Entrada web]
  C[Cliente] --> CDN
  E[Equipo EPI10] --> CDN

  subgraph AWS[Cuenta de AWS de EPI10]
    CDN --> WEB[Web: páginas generadas]
    CDN --> FN[Función de enrutado y composición]
    CDN --> EV[Recogida de eventos]
    CDN --> PORTAL[Portal de clientes]
    CDN --> ODOO[Odoo 20]
    CDN --> GEN[Generador de informes]

    EV --> BDA[(Eventos anónimos)]
    PORTAL --> BDP[(Base de datos del portal · cifrada)]
    PORTAL -- avisos --> ORQ[Orquestador]
    ORQ --> BDO[(Estado de casos)]
    ORQ -- casos y tareas --> ODOO
    GEN -- informe y plan --> PORTAL
    ORQ --> CORREO[Correo saliente]
  end

  FN -. clasifica texto .-> IA[Modelo de IA · región UE]
  GEN -. redacta seudonimizado .-> IA2[Modelo de IA]
  ORQ <-. cobros .-> STRIPE[Stripe de EPI10]
```

**Propuesta de dominios** (por confirmar con infraestructura y con EPI10):

| Dirección | Qué sirve |
|---|---|
| `epi10.es` | La web pública |
| `cuenta.epi10.es` | El portal de clientes |
| `app.epi10.es` | Odoo y las herramientas del equipo |

**Pila propuesta para la web:** un generador de sitios con piezas como componentes (Astro encaja, y el equipo ya lo usa en otros proyectos), una función pequeña para la IA y recogida de eventos propia. WordPress queda descartado para esta web: Raúl ya dijo en la reunión que en código propio es más fácil [reunión, min 37].

---

## 9. Lo que falta por decidir o comprobar

| # | Qué | Quién | Bloquea |
|---|---|---|---|
| 1 | Tamaño de la planta con web y portal dentro. El presupuesto de unos 45 €/mes se pensó para la fase 1 | Carril de infraestructura | La parte económica |
| 2 | Portal sobre OpenEMR o propio | Raúl | La estimación del portal |
| 3 | Modelo de IA en Bedrock: disponibilidad y precio en la cuenta de EPI10 | Skilland, con la cuenta creada | El enrutador |
| 4 | Dónde se sirve la orientación gratuita: detrás de la cuenta o antes | Raúl (decisión 2 del informe) | El journey |
| 5 | Dominios y acceso al DNS de `epi10.es` | Carmen | La publicación |
| 6 | Evaluación de impacto y textos legales | EPI10 y su asesor | La apertura al público |
| 7 | Enlace entre cobros de Stripe y facturas de Odoo | Pedro y Skilland | La compra del test |
| 8 | Si el camino de la web viaja al portal | Asesor legal | El paso web → cuenta |
