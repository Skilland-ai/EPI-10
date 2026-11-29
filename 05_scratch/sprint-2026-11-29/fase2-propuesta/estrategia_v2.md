# Estrategia de la fase 2 de EPI10 · v2

29 de noviembre de 2026 · Skilland para EPI10 Salud · documento interno, base de la propuesta de la fase 2

Actualiza `04_outputs/fase-2/01_estrategia/estrategia_app_epi10_v1.md` (17 nov, CON-577) con lo que se pidió el 27 nov. La v1 sigue valiendo para el posicionamiento, el modelo de negocio y el banco de datos: aquí solo va lo que cambia.

Marcas: **[D]** dato con fuente, **[H]** hipótesis nuestra, **[?]** hueco que debe cerrar EPI10.

---

## 1. La respuesta, en una página

**La tesis no cambia.** EPI10 vende un plan personal que se cumple. El informe abre la relación, el portal la mantiene y la suplementación la paga.

**Lo que cambia el 27 nov son cuatro cosas:**

| # | Qué cambia | Antes (v1, 17 nov) | Ahora (27 nov) |
|---|---|---|---|
| 1 | El papel de la web | La portada lleva a un chatbot que orienta y capta | La web **informa, no vende**. Es un «elige tu camino» guiado por IA [D: reunión, min 27–34] |
| 2 | El canal | Venta online desde el portal, con «dónde comprarlo» como alternativa | El canal inicial es la **farmacia** [D: Carmen, min 23] |
| 3 | El concepto | «Entiéndete primero» | Se suma el **gemelo digital** y la prevención [D: Tomás, min 30] |
| 4 | La fecha | Febrero o marzo, tras un workshop | **Funcionando en febrero de 2027**, y se quiere cerrar ya [D: min 22] |

**Lo que proponemos:**

1. **Dos piezas con una frontera clara.** La web informa y es anónima. El portal es el espacio privado. **Ningún dato de salud se pide ni se guarda en la web.** Esa frontera resuelve a la vez el «no vende», la protección de datos y la arquitectura.
2. **La web tiene una sola salida: «crea tu cuenta».** No hay carrito ni precios en la web. Todo lo que se paga (el test) o se decide (qué fórmula) ocurre dentro del portal, o en la farmacia.
3. **«Elige tu camino» es un grafo de caminos preparado, con IA donde aporta.** La IA entiende lo que la persona escribe y elige qué piezas enseñar. Los textos los aprueba EPI10. Detalle en `investigacion_ui_generativa.md`.
4. **El gemelo digital es el nombre del perfil, no un producto nuevo.** Es lo que ya proponíamos (genética + hábitos + revisiones), con un nombre que se entiende y que da sentido a volver.
5. **En febrero el portal recomienda y deriva a la farmacia.** La venta online de fórmulas queda fuera de la primera versión. Evita competir con el canal que EPI10 quiere abrir.
6. **Febrero demuestra la entrada; la primavera demuestra la recurrencia.** En febrero: web → cuenta → informe → plan. Después: revisión mensual, recompra y banco de datos.

**Tres avisos:**

- **«Prevención» y «gemelo digital» son palabras con riesgo.** Valen para describir el servicio. No valen junto a una fórmula: de un complemento no se puede decir que previene nada [D: Reglamento (CE) 1924/2006, citado en la v1 §9].
- **No sabemos cómo funciona el canal farmacia.** No consta si la farmacia vende las fórmulas, el test o los dos, ni cuántas farmacias hay. Casi todo el journey depende de eso [?].
- **La métrica de la v1 (segunda compra en 90 días) deja de poder medirse** si la venta es en farmacia y no deja rastro en el portal. Hay que decidir cómo se cierra ese circuito (sección 6, pregunta 3).

---

## 2. Qué se pidió y cómo lo leemos

| Lo que se dijo | Cómo lo leemos | Qué hacemos con ello |
|---|---|---|
| «No era vender, era informar» (Tomás) | La web no debe parecer una tienda. No dice que EPI10 no quiera clientes | La web no tiene precios ni compra. Su única llamada a la acción es la cuenta |
| «Que el que entre diga: esto no es normal» (Tomás) | Quieren diferenciarse por la experiencia, y aceptan arriesgar | La interfaz que se monta sola es la apuesta visible. Se construye con red de seguridad |
| «Elige tu camino […] nos va a decir qué le preocupa a la gente» (Tomás) | La analítica es un objetivo, no un extra | El grafo de caminos se diseña para medirse: cada elección es un dato |
| «Somos tu gemelo digital […] estamos en prevención de la salud» (Tomás) | Es el concepto paraguas de la marca y de la subvención (CDTI, Sodecán) | Lo usamos como nombre del perfil. Lo definimos con prudencia (sección 3) |
| «La estrategia inicial es farmacia» (Carmen) | El primer cliente llega desde un mostrador, no desde un anuncio | Un camino propio, «Vengo de la farmacia», y el portal deriva a la farmacia |
| «Que al entrar en su perfil no diga: me fui a la NASA» (Tomás) | Una sola línea visual en web, portal e informe | La maqueta usa los tokens del informe 2.0. InOcean y Arantxa se integran ahí |
| «Una pequeña idea que promueva que te hagas la cuenta» (Raúl) | La web cualifica y el portal convierte | Las tres puertas de la v1 (orientación, test, «ya tengo mi test») viven en la cuenta |
| «En cada suplemento, la ficha técnica y las investigaciones» (Tomás) | El rigor es parte de «informar» | Pieza «ficha de fórmula» en el catálogo. Depende del catálogo real [?] |
| «Las cápsulas son blancas» (Carmen) | Corrección de producto sobre los diseños de InOcean | Aplicado en la maqueta |

---

## 3. El gemelo digital, definido

**Qué es.** El perfil vivo de una persona en EPI10: lo que trae (genética, se mide una vez), lo que hace (hábitos, cambian) y, más adelante, lo que mide (analíticas). Un profesional lo lee con ella y se actualiza en cada revisión.

**Qué no es.** No es un avatar 3D, ni una simulación, ni una predicción de enfermedades. Tampoco es un modelo de IA entrenado: eso es el proyecto de investigación de Tomás, a varios años (v1 §9).

**Por qué nos sirve.**

- Da nombre a lo que la v1 llamaba «Mi plan» y «perfil», y explica por qué volver: «actualiza tu gemelo».
- Une las tres piezas: la web lo explica, el informe lo crea y el portal lo mantiene.
- Es la misma palabra que EPI10 usará ante el CDTI y Sodecán. La fase 2 sería su primera versión real.

**Límites al usarlo** [H, por validar con el asesor legal de EPI10]:

- El test es **genético**, no epigenético [D: v1, aviso 1]. El gemelo cambia porque cambian los hábitos, no los genes.
- «Prevención» se dice del servicio («cuidarte antes»), nunca de una fórmula.
- «Cuanto más nos ayudes, mejorarás con otros gemelos digitales» (Tomás) describe el banco de datos. Necesita su consentimiento aparte, ya previsto en la v1 §9. No va en la web de febrero.

---

## 4. El journey: web → cuenta → informe → portal → suplementación

### El recorrido

| # | Momento | Dónde | Qué ve la persona | Qué pasa por detrás | Qué se mide |
|---|---|---|---|---|---|
| 0 | **Farmacia** | Mostrador | Un expositor o una fórmula con un código QR. El farmacéutico le habla de EPI10 | El QR lleva a la web con el origen «farmacia» [H] | Entradas por farmacia |
| 1 | **Portada** | Web | Una persona y su gemelo. Una pregunta: «¿Qué quieres conocer?» | — | Visitas que eligen un camino |
| 2 | **Camino** | Web | Elige o escribe. La página se monta con piezas: idea, lo que traes y lo que haces, fórmula, dónde encontrarla | Grafo de caminos. La IA enruta el texto libre | Caminos, temas, abandono |
| 3 | **Invitación** | Web | «Guarda tu camino»: crear la cuenta | El camino viaja con la persona al portal | Clics en crear cuenta |
| 4 | **Cuenta** | Portal | Tres puertas: una primera orientación, pedir el test o «ya tengo mi test» | Alta, consentimiento del servicio | Cuentas creadas, por puerta |
| 5a | **Orientación** (sin test) | Portal | Cuestionario guiado de cinco minutos. Tres semáforos y una fórmula orientativa | Cuestionario multifórmula de Aitor, con sus reglas de seguridad [D: v1 §2] | Orientaciones terminadas |
| 5b | **Test** | Portal | Pago, cuestionario completo y kit | Stripe de EPI10, orquestador y Odoo (fase 1, ya construido) | Compras |
| 5c | **Ya tengo mi test** | Portal | Sube sus resultados | Tarea para el equipo. Atención a mano | Solicitudes |
| 6 | **Informe** | Portal | Su informe visual: tres prioridades. PDF descargable | Generador de borradores y revisión de Aitor | Informes abiertos |
| 7 | **Mi plan · tu gemelo** | Portal | Prioridades, hábitos y suplementación: tomar, mantener, revisar y dejar | El plan llega del informe como datos | Planes activados |
| 8 | **Suplementación** | Portal → farmacia | «Pídelo en tu farmacia», con algo que enseñar en el mostrador | Por decidir: código o vale por fórmula [?] | Por decidir (sección 6) |
| 9 | **Revisión** | Portal | Dos minutos al mes. El gemelo se actualiza | Después de febrero | Revisiones hechas |

Los pasos 4 a 7 ya están diseñados en la maqueta del portal v0.2 (`04_outputs/fase-2/04_portal-v02/`). Lo nuevo es la web (1 a 3), el origen farmacia (0) y la salida a farmacia (8).

### Los tres cambios respecto a la v1

1. **El chatbot sale de la web y entra en el portal.** En la v1, el cuestionario de orientación vivía en la web. Ahora va detrás de la cuenta. Motivo: son respuestas sobre salud, y la web debe quedarse sin datos de salud. Coste: se pierde el patrón «pide el correo después del resultado» (investigación de apps, P5).
   - *Alternativa que mantiene el patrón:* servir la orientación desde el portal sin exigir cuenta, y pedir el correo al final. Es la decisión 2 del `informe.md`.
2. **La farmacia entra al principio y al final.** Es el origen del primer visitante y el sitio donde se compra la fórmula. El portal queda en medio y es lo único que EPI10 controla y mide.
3. **La web ya no orienta: explica.** Un camino en la web dice qué depende de los genes, qué depende de los hábitos y qué fórmula tiene EPI10 en esa área. No dice «esta es la tuya»: eso solo se dice dentro, con datos y con las reglas de Aitor.

### Lo que la farmacia cambia en el modelo

| Aspecto | Venta online (v1) | Canal farmacia (ahora) | Consecuencia |
|---|---|---|---|
| Dónde se compra la fórmula | En el portal, con Stripe | En el mostrador | El portal no cobra fórmulas en febrero |
| Quién aconseja | El plan del portal | El farmacéutico y el plan | Hay que darle al farmacéutico algo que leer [?] |
| Cómo se sabe que compró | Pedido en el sistema | No se sabe, salvo que alguien lo registre | La métrica principal necesita un sustituto |
| Margen | Completo | Compartido con la farmacia y la distribución [?] | Fuera de nuestro alcance: lo decide EPI10 |
| Recompra | Aviso y pedido | Aviso y vuelta a la farmacia | El aviso «te quedan unos días» sigue valiendo |

**Tres formas de cerrar el circuito con la farmacia**, de menos a más trabajo [H]:

1. **Preguntarlo.** El portal pregunta «¿ya lo tienes?» unos días después. Coste casi nulo. Dato declarado, no comprobado.
2. **Un código en el envase.** La persona lo introduce o lo escanea en el portal. Requiere tocar el envase o añadir una tarjeta [? EPI10].
3. **Un vale por fórmula.** El portal genera un código y la farmacia lo anota al dispensar. Requiere acuerdo con cada farmacia [? EPI10].

Para febrero recomendamos la 1, y dejar la 2 preparada si EPI10 puede añadir un código al envase.

---

## 5. Qué entra en febrero y qué queda para después

**Criterio.** En febrero tiene que funcionar de punta a punta la **entrada**: que alguien llegue desde una farmacia, entienda qué es EPI10, cree su cuenta, haga su recorrido y reciba su informe y su plan. Lo que sirve para la **recurrencia** llega después, porque no hay clientes con plan hasta que haya informes entregados.

### Web

| Entra en febrero | Después | No se hace | Se deja de prometer |
|---|---|---|---|
| Portada con el gemelo digital, en versión mujer y hombre | Fotografía y modelos definitivos, si llegan tarde | Tienda, carrito y precios en la web | «La IA crea una web única para cada persona» |
| Grafo de caminos preparado, con una dirección web por camino | Composición en vivo por IA en todos los pasos | Chat libre de salud | «Test epigenético» |
| Catálogo de piezas sobre la línea del informe 2.0 | Idiomas | Blog y noticias (lo que hay hoy en epi10.es) | Que una fórmula previene o trata |
| Texto libre enrutado por IA, con aviso de IA y derivación médica | Buscador de farmacias con mapa | Recomendación personal en la web | |
| Fichas de las seis fórmulas: principios activos, ficha técnica y estudios | Contenido por profesional (página para farmacéuticos) | | |
| Analítica de caminos, sin cookies y sin guardar texto | Panel de analítica dentro de Odoo | | |
| Piloto de composición por IA en un solo punto, si el contenido está aprobado a mediados de enero | | | |

### Portal

| Entra en febrero | Después | No se hace | Se deja de prometer |
|---|---|---|---|
| Cuenta con enlace por correo y consentimiento del servicio | Revisión mensual dentro del portal | App nativa | Compra de fórmulas con un clic |
| Las tres puertas: orientación, test y «ya tengo mi test» | Hábitos con rejilla semanal y evolución | Dietas y menús | |
| Cuestionarios y perfil | Recompra y suscripción online | Comunidad, retos | |
| Compra del test con el Stripe de EPI10 | Consentimiento de investigación y exportación | Cuerpo interactivo | |
| Informe visual y PDF | Código o vale de farmacia | Relojes y pulseras | |
| Mi plan: prioridades, hábitos y suplementación con «pídelo en tu farmacia» | Segunda medición con Eurofins | Modelo de recomendación entrenado | |
| Lo que hace la persona mueve las tareas del equipo en el orquestador y en Odoo | Mensajes y citas, si no llegan a febrero | | |

**Una alternativa sin construir para lo que se aplaza:**

- Revisión mensual: un correo con un formulario, a mano, para los primeros clientes con plan.
- Recompra: el mismo correo, con «te quedan unos días, pásate por tu farmacia».
- «Ya tengo mi test»: una subida de fichero y una tarea para Aitor. Nada más.
- Buscador de farmacias: una lista en texto mientras sean pocas [?].

**Riesgo dominante de cada apuesta** (Cagan, *Inspired*: valor, uso, técnica y negocio):

| Apuesta | Riesgo dominante | Supuesto más frágil | Prueba barata |
|---|---|---|---|
| Web «elige tu camino» | Valor | Que quien llega de una farmacia quiera explorar, y no solo leer la ficha | Enseñar la maqueta a cinco personas en una farmacia [H] |
| IA que monta las piezas | Técnica y negocio | Que aporte algo frente al camino preparado | Piloto en un punto, con regla de apagado |
| Cuenta antes de la orientación | Uso | Que la gente cree una cuenta sin haber recibido nada | Medir el paso de «crear cuenta» a cuenta creada desde el primer día |
| Suplementación derivada a farmacia | Negocio | Que la persona vaya y compre | La pregunta «¿ya lo tienes?» |
| Todo en febrero | Técnica | Que el catálogo, los textos y los diseños lleguen en diciembre | Fechas límite por insumo (ver `estructura_propuesta.md`) |

**Lo que puede salir mal** (pre-mortem):

| Tipo | Qué | Qué hacemos |
|---|---|---|
| Riesgo real | El contenido no llega: sin catálogo ni textos aprobados no hay fichas ni caminos | Fecha límite para EPI10. Si no llega, la web sale con menos caminos, no con textos inventados |
| Riesgo real | La web promete un gemelo digital y el portal de febrero es un informe y un plan | Decir en la web lo que hay hoy. «Lo que mides» va marcado como «más adelante» |
| Riesgo real | El portal sale de OpenEMR a AWS a la vez que crece | Decidir en la propuesta si se mantiene OpenEMR (ver `arquitectura_fase2.md`) |
| Parece grave y no lo es | El coste de la IA por visita | Son céntimos por mil visitas con un modelo pequeño [D: investigación §5] |
| Del que nadie habla | Carmen y Aitor querían informes y Tomás, suplementación. Ahora se suma una web que «no vende» | La web informa, el portal convierte. Decirlo así en la propuesta |
| Del que nadie habla | Raúl está fuera parte de diciembre y EPI10 quiere cerrar ya | Fases que no dependan de Raúl para avanzar en diciembre |

---

## 6. Preguntas abiertas para EPI10

Ordenadas por lo que bloquean. Las diez primeras hacen falta antes de construir.

**Farmacia**

1. ¿Qué vende la farmacia: las fórmulas, el test o los dos? ¿Y qué gana?
2. ¿Cuántas farmacias y cuáles para empezar? ¿Hay acuerdo firmado o distribuidor?
3. ¿Cómo sabremos que alguien compró en la farmacia? ¿Se puede añadir un código al envase?
4. ¿Qué material habrá en el mostrador (expositor, folleto, QR)? ¿Quién lo diseña?
5. ¿Se venderán también las fórmulas online, ahora o más adelante? Si es que sí, ¿al mismo precio que en farmacia?

**Catálogo y contenido**

6. El catálogo de las seis fórmulas: composición, dosis, ficha técnica, declaraciones autorizadas y estudios. Sigue pendiente desde el 17 nov.
7. ¿Quién escribe y quién aprueba los textos de la web? Proponemos: borrador nuestro, revisión de Aitor y visto bueno de Carmen.
8. ¿Cuáles son los caminos que EPI10 quiere? Lo que el equipo apunte el lunes («si yo llego aquí, ¿qué quiero ver?») es el primer grafo.

**Marca y diseño**

9. Los diseños de InOcean y de Arantxa, y los modelos azules de Tomás. ¿Qué se conserva de cada uno?
10. ¿Hay derechos de uso sobre las fotografías de la chica y el chico de la portada actual?
11. ¿Aprobáis «gemelo digital» como nombre del perfil, con la definición de la sección 3?

**Negocio y legal**

12. ¿Precio del test y de la puerta «ya tengo mi test»? El brochure dice 399 € [D: v1 §2, sin confirmar].
13. ¿Quién es el asesor legal o el delegado de protección de datos que valida el aviso de IA, el consentimiento y las fichas?
14. ¿La cuenta de Stripe de EPI10 está creada? Estaba prevista en el training de Stripe [D: contexto postdemo].
15. ¿La orientación gratuita puede sugerir una fórmula sin informe? En la v1 era que sí.

**Proyecto**

16. ¿Quién de EPI10 decide en el día a día de la fase 2, y con qué plazo de respuesta?
17. ¿Qué significa exactamente «funcionando en febrero»: abierto al público, o en pruebas con las primeras farmacias?
18. ¿La fase 2 es el mismo proyecto que el «gemelo digital» del CDTI y Sodecán, o son dos presupuestos?

---

## 7. Supuestos y fuentes

- No hemos visto los diseños de InOcean ni de Arantxa, ni el catálogo. Todo lo visual parte del informe 2.0.
- No sabemos cómo funciona el canal farmacia. El journey de la sección 4 es una hipótesis.
- No fijamos precios ni horas. Van en la parte económica de la propuesta.
- La parte legal es una lista de puntos para revisar, no un dictamen.

**Fuentes internas**

- `EPI10_REUNION_27NOV.md` y `05_scratch/reunion_2026-11-27_transcripcion.txt` (los minutos citados son de la transcripción).
- `04_outputs/fase-2/01_estrategia/estrategia_app_epi10_v1.md` y `para_los_siguientes_agentes.md`.
- `04_outputs/fase-2/02_investigacion-apps/recomendaciones_portal_e_informe.md` (patrones P1 a P25).
- `04_outputs/fase-2/04_portal-v02/propuesta_portal_v02.md`.
- `EPI10_POSTDEMO_CONTEXTO.md`.
- `investigacion_ui_generativa.md` (esta carpeta).

**Marcos usados** (skill `skilland-board-producto`)

- Cagan, *Inspired*: los cuatro riesgos de producto.
- Torres, *Continuous Discovery Habits*: supuestos y pruebas baratas; una solución sin construir por oportunidad.
- Doshi: pre-mortem (riesgos reales, los que parecen graves y no lo son, y los que nadie nombra).
- Singer, *Shape Up*: alcance fijado por la fecha, no al revés.
- Olsen, *The Lean Product Playbook*: cliente y necesidad antes que funcionalidad.
