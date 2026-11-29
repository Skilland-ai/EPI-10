# Propuesta de la fase 2 · estructura

29 de noviembre de 2026 · Skilland para EPI10 Salud · índice de la propuesta final, con lo que hay y lo que falta

La propuesta tiene cinco partes: estratégica, de diseño visual y artístico, funcional, técnica y económica. Para cada una: el índice, qué tenemos ya, qué falta de EPI10 y qué pasa en cada fase hasta febrero.

---

## 0. Antes de las cinco partes

**Resumen de una página** (lo que lee Tomás):

- Qué es: una web que informa y un portal donde el cliente hace su recorrido, con una sola línea visual.
- Para qué: que quien llega desde una farmacia entienda EPI10, cree su cuenta y reciba su informe y su plan.
- Cuándo: funcionando en febrero de 2027.
- Qué necesitamos de EPI10 y para cuándo.
- Cuánto: la cifra y su forma de pago.

**Las fases, de un vistazo.** Fechas propuestas, por confirmar con Raúl y con EPI10.

| Fase | Fechas | Qué pasa | Depende de Raúl |
|---|---|---|---|
| **F0 · Cerrar** | 30 nov – 4 dic | Propuesta y presupuesto. EPI10 apunta qué quiere ver. Llegan los diseños y el catálogo | Sí: decisiones y envío |
| **F1 · Definir** | 9 – 18 dic | Sesión de trabajo tras el puente. Se cierran caminos, piezas, textos que hay que escribir y el canal farmacia | Sí: la sesión |
| **F2 · Base** | 14 dic – 8 ene | Catálogo de piezas, web con los caminos preparados, borradores de texto y portal en la planta nueva | **No.** Se avanza con lo decidido en F1 |
| **F3 · Construir e integrar** | 11 – 29 ene | Portal completo, IA, analítica, pagos reales y conexión con el orquestador y Odoo | Revisión semanal |
| **F4 · Probar y abrir** | 1 – 26 feb | Pruebas con el equipo, revisión legal, primeras farmacias y apertura | Sí: la apertura |

- No sabemos qué días de diciembre está fuera Raúl. F2 está pensada para no necesitarle: todo lo que hay que decidir se decide en F1.
- F2 se solapa con Navidad. Es trabajo nuestro, no de EPI10.
- La planta de AWS y el Odoo 20 van por su carril y deben estar antes de Navidad [reunión del 27 nov]. La fase 2 se monta encima.

**Tres fechas límite para EPI10** (si se pasan, se mueve la apertura o se recorta el contenido):

| Fecha | Qué |
|---|---|
| 4 dic | Diseños de InOcean y de Arantxa, y catálogo de las seis fórmulas |
| 18 dic | Respuestas sobre la farmacia y aprobación de los caminos |
| 15 ene | Textos aprobados (web y fichas) y cuenta de Stripe operativa |

---

## 1. Parte estratégica

**Índice**

1. De dónde venimos: el informe como principio de la relación.
2. Qué cambia con la reunión del 27 nov.
3. El gemelo digital, definido.
4. El recorrido: farmacia → web → cuenta → informe → plan → suplementación.
5. La frontera: la web informa, el portal convierte.
6. Qué entra en febrero y qué después.
7. Cómo sabremos si funciona: las medidas.
8. Riesgos y qué hacemos con cada uno.

| Qué tenemos | Qué falta de EPI10 |
|---|---|
| Estrategia v1 (17 nov) y v2 (`estrategia_v2.md`) | Cómo funciona el canal farmacia: qué vende, cuántas, con qué acuerdo |
| Investigación de 25 patrones de apps de salud | Aprobar «gemelo digital» como nombre del perfil |
| Journey completo y tabla de alcance | Decidir si se venden fórmulas online, y cuándo |
| 18 preguntas abiertas, ordenadas | Precio del test y de «ya tengo mi test» |
| | Quién decide en el día a día |

| Fase | Qué se hace |
|---|---|
| F0 | Raúl revisa la v2 y las decisiones del `informe.md` |
| F1 | Se cierran con EPI10 las preguntas de farmacia y de alcance |
| F2–F3 | Sin trabajo estratégico nuevo. Se apuntan los supuestos que se van confirmando |
| F4 | Se fijan las medidas y el punto de partida, para revisar a los 90 días |

---

## 2. Parte de diseño visual y artístico

**Índice**

1. Una sola línea: informe, web y portal.
2. El concepto: una persona y su gemelo digital. Futurista y humano, en azules.
3. La portada, en versión mujer y hombre.
4. El catálogo de piezas de la web: qué es cada una y cuándo aparece.
5. Cómo se ensamblan: tres caminos de ejemplo.
6. Fórmulas: cápsula blanca, ficha técnica y estudios.
7. Móvil, tableta y ordenador.
8. Accesibilidad.
9. Qué se integra de InOcean y de Arantxa.

| Qué tenemos | Qué falta de EPI10 |
|---|---|
| Informe visual 2.0, con mujer y hombre, y su catálogo de componentes (CON-584) | **Diseños de InOcean** (Illustrator) y **de Arantxa**. Pedidos a Carmen |
| Tokens de color y letra compartidos por informe y portal | Los modelos azules futuristas que mencionó Tomás |
| Maqueta del portal v0.2: 14 pantallas | Fotografías de la chica y el chico, con sus derechos de uso |
| **Maqueta de la web «elige tu camino»** (`maqueta/`), con capturas | Imágenes reales de las cápsulas y los envases |
| Trece piezas de web ya dibujadas | Logotipo y normas de marca vigentes, si han cambiado desde julio |
| | Lo que el equipo apunte el lunes: «si llego aquí, ¿qué quiero ver?» |

**Dónde encajan los diseños que faltan:**

| Insumo | Dónde entra | Si no llega |
|---|---|---|
| InOcean | Fotografía de portada, imágenes de producto y motivos gráficos. Se adaptan a los tokens actuales | La portada sale con las figuras del informe, como en la maqueta |
| Arantxa | La idea del «ojo» con preguntas que salen según se camina [reunión, min 29]. Se valora como alternativa de portada | Se mantiene la pregunta inicial de la maqueta |
| Modelos azules de Tomás | La figura del gemelo digital | Se usa la figura del informe con efecto de trazo |
| Catálogo | Las fichas de fórmula | Las fichas salen sin composición ni estudios, marcadas «próximamente» |

| Fase | Qué se hace |
|---|---|
| F0 | Se enseña la maqueta. Llegan los diseños |
| F1 | Se decide la portada y se integra lo que valga de InOcean y Arantxa. Se cierra el catálogo de piezas |
| F2 | Se construyen las piezas reales y las pantallas del portal con la línea común |
| F3 | Ajustes con contenido real. Revisión en móvil, tableta y ordenador |
| F4 | Revisión de accesibilidad y repaso final con Carmen |

---

## 3. Parte funcional

**Índice**

1. Mapa: qué hace la web, qué hace el portal y qué ve el equipo.
2. Web
   - 2.1 Portada y pregunta inicial.
   - 2.2 Caminos: lista, piezas de cada uno y a dónde llevan.
   - 2.3 Texto libre con IA: qué entiende, qué hace si no entiende y cuándo deriva al médico.
   - 2.4 Fichas de fórmula.
   - 2.5 Farmacia: de dónde viene y dónde comprar.
   - 2.6 Analítica de caminos: qué se ve y quién lo ve.
3. Portal
   - 3.1 Cuenta y consentimiento.
   - 3.2 Las tres puertas: orientación, test y «ya tengo mi test».
   - 3.3 Cuestionarios y perfil.
   - 3.4 Compra del test.
   - 3.5 Informe visual y PDF.
   - 3.6 Mi plan y suplementación.
4. Equipo: qué tareas aparecen solas y cuándo.
5. Lo que queda fuera de febrero.
6. Criterios de aceptación: cómo se comprueba cada función.

| Qué tenemos | Qué falta de EPI10 |
|---|---|
| Grafo de caminos de ejemplo: 13 nodos y 13 piezas (`maqueta/assets/caminos.js`) | Los caminos que quieren y su orden |
| Recorrido de compra a informe, construido y probado (fase 1) | Los textos, o su visto bueno a nuestros borradores |
| Maqueta del portal v0.2 con el plan, la cuenta gratuita y la puerta «ya tengo mi test» | Las reglas firmadas por Aitor: orientación y semáforos |
| Cuestionario multifórmula de Aitor, con sus reglas de seguridad | Textos legales: aviso de IA, consentimiento y privacidad |
| Modelo de eventos de la analítica (investigación §9) | Qué farmacias y con qué material |
| | Respuestas a las preguntas del informe 2.0, enviadas el 26 nov |

| Fase | Qué se hace |
|---|---|
| F0 | Lista de funciones por pieza, marcadas «febrero» o «después» |
| F1 | Se aprueba el grafo y la lista de textos. Se cierran las reglas con Aitor |
| F2 | Web con caminos preparados. Portal en la planta nueva con lo que ya existe |
| F3 | Texto libre con IA, analítica, cuenta abierta, puertas, plan, pago real y tareas del equipo |
| F4 | Pruebas con Carmen, Aitor y Andrea, con casos reales. Corrección y apertura |

---

## 4. Parte técnica

**Índice**

1. Vista de pájaro.
2. Las cajas y quién entra en cada una.
3. Dónde viven los datos de salud y qué cruza cada frontera.
4. La web: páginas, piezas, grafo, IA y analítica.
5. El portal.
6. Conexión con el orquestador y con Odoo.
7. Pagos con Stripe a nombre de EPI10.
8. Seguridad, copias y continuidad: que otro proveedor pueda mantenerlo.
9. Protección de datos: qué firma EPI10 y qué aportamos.
10. Coste de funcionamiento: qué se paga cada mes y a quién.

| Qué tenemos | Qué falta de EPI10 |
|---|---|
| `arquitectura_fase2.md` con su diagrama | La cuenta de AWS creada, con tarjeta y credenciales |
| `investigacion_ui_generativa.md`: patrones, librerías, coste, latencia, accesibilidad, buscadores y analítica | Acceso al DNS de `epi10.es` |
| Orquestador, generador y `epi10_ui` de Odoo, en uso diario desde el 26 nov | Cuenta de Stripe con su banco |
| Portal sobre OpenEMR, con su módulo | Asesor legal o delegado de protección de datos |
| Carril de infraestructura en curso (`../infra-aws/`) | Licencia de Odoo 20 contratada |

| Fase | Qué se hace |
|---|---|
| F0 | Decidir: portal sobre OpenEMR o propio; modelo de IA; dónde va la orientación |
| F1 | Cuenta de AWS y planta base (carril de infraestructura). Comprobar el modelo de IA en la cuenta |
| F2 | Web y portal desplegados en la planta, en direcciones de prueba |
| F3 | Integraciones: IA, analítica, Stripe real, orquestador y Odoo 20 |
| F4 | Pruebas de carga y de seguridad básicas, copias y restauración, y paso a las direcciones definitivas |

---

## 5. Parte económica

**Sin cifras en este documento.** Solo la estructura y los supuestos. Las cifras las pone Raúl.

**Índice**

1. Qué incluye el precio y qué no.
2. Partidas.
3. Supuestos.
4. Calendario de pagos, ligado a las fases.
5. Costes de funcionamiento que paga EPI10 a terceros.
6. Mantenimiento.
7. Relación con las ayudas (CDTI, Sodecán, ICI).

### Partidas

| # | Partida | Qué cubre | Tipo |
|---|---|---|---|
| A | Estrategia y definición | Lo ya entregado y la sesión de F1 | Único |
| B | Diseño | Integración de InOcean y Arantxa, catálogo de piezas y pantallas del portal | Único |
| C | Web «elige tu camino» | Piezas, grafo, páginas, fichas y farmacia | Único |
| D | IA de la web | Enrutado de texto libre, piloto de composición, límites y pruebas | Único |
| E | Analítica de caminos | Recogida, panel e informe mensual | Único |
| F | Portal de clientes | Cuenta abierta, puertas, orientación, informe visual, plan y derivación a farmacia | Único |
| G | Integraciones | Orquestador, Odoo 20, generador y Stripe real | Único |
| H | Contenido | Borradores de texto de la web y de las fichas, para que EPI10 los apruebe | Único |
| I | Puesta en marcha | Despliegue en AWS, pruebas, accesibilidad y apertura | Único |
| J | Acompañamiento | Formación al equipo y soporte del primer mes | Único |
| K | Mantenimiento de la fase 2 | Web y portal, tras la apertura | Recurrente |
| L | Funcionamiento | AWS, modelo de IA, correo y Stripe. Lo paga EPI10 a cada proveedor | Recurrente, de terceros |

**Opcionales**, para presupuestar aparte: venta online de fórmulas, revisión mensual dentro del portal, código o vale de farmacia, buscador de farmacias, consentimiento de investigación y exportación, e idiomas.

### Supuestos que hay que escribir en el presupuesto

| # | Supuesto | Por qué importa |
|---|---|---|
| 1 | El portal sigue sobre OpenEMR | Si se rehace, la partida F cambia de tamaño |
| 2 | Los diseños de InOcean y Arantxa se adaptan, no se rehacen | Si hay que rediseñar, sube B |
| 3 | EPI10 aporta el catálogo y aprueba los textos en las fechas límite | Si no, se recorta contenido o se mueve la apertura |
| 4 | Número de caminos y de fichas cerrado en F1 | Es lo que dimensiona C y H |
| 5 | Las fórmulas no se venden online en febrero | Si se añade, es una partida opcional |
| 6 | Un idioma: español | |
| 7 | Rondas de revisión por entregable, con número fijado | Evita el vaivén |
| 8 | La revisión legal la hace el asesor de EPI10 | No está en nuestro precio |
| 9 | La planta de AWS y el Odoo 20 van en el presupuesto de la fase 1 y de la migración | No se cobran dos veces |
| 10 | El consumo del modelo de IA lo paga EPI10 en su cuenta | Como ya se acordó para el generador [contexto postdemo] |

### Lo que ya está acordado y condiciona esta parte

- La fase 1 está facturada y cobrada [contexto postdemo].
- El presupuesto de la fase 2 «solo puede subir, nunca bajar» respecto al anterior, que solo cubría el portal [contexto postdemo].
- Mantenimiento gratuito hasta junio de 2027; después se negocia [contexto postdemo]. Hay que decir si la partida K empieza entonces.
- La migración de Odoo y su mantenimiento son otro presupuesto [reunión del 27 nov].
- Carmen pidió retomar el presupuesto de la fase 2 [reunión, min 38].

### Lo que falta para poner cifras

| Qué | Quién |
|---|---|
| Horas consumidas y tarifa de referencia | Raúl |
| El presupuesto anterior de la fase 2 (el que solo cubría el portal) | Raúl |
| Tamaño de la planta con web y portal, y su coste mensual | Carril de infraestructura |
| Precio del modelo en Bedrock, perfil europeo, en fuente oficial | Skilland, con la cuenta de EPI10 |
| Si la fase 2 se presenta también al CDTI o a Sodecán, y con qué desglose | Raúl y Romy |
| Tráfico esperado de la web | EPI10 |

| Fase | Qué se hace |
|---|---|
| F0 | Raúl pone las cifras sobre estas partidas y envía la propuesta |
| F1 | Se firma. Primer pago |
| F2–F3 | Pagos ligados a hitos: web en pruebas, portal en pruebas |
| F4 | Pago final con la apertura. Empieza el acompañamiento |

---

## Anexos de la propuesta

| Anexo | Fichero |
|---|---|
| A · Estrategia v2 | `estrategia_v2.md` |
| B · Investigación de interfaz generativa | `investigacion_ui_generativa.md` |
| C · Arquitectura | `arquitectura_fase2.md` y `diagramas/` |
| D · Maqueta de la web | `maqueta/` y `maqueta/capturas/` |
| E · Maqueta del portal v0.2 | `04_outputs/fase-2/04_portal-v02/` |
| F · Informe visual 2.0 y catálogo de componentes | `04_outputs/fase-2/03_informe/entrega-2026-11-26/` |
