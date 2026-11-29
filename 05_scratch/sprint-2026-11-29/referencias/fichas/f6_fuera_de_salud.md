# F6 · Fuera de la salud: lo mejor del mundo en web guiada, interactiva o generativa

- Consultado el 29 nov 2026. Capturas propias con el navegador sin cabeza de hermes-node (prefijo `f6_`, 19 ficheros).
- Marcas: **[V]** visto hoy en la fuente o en captura propia · **[R]** leído en un buscador o en un tercero · **[I]** inferencia mía.
- Aquí interesa la **experiencia**, no la librería. Lo técnico está en `fase2-propuesta/investigacion_ui_generativa.md` §2–4 y no se repite.
- «Resultados complejos» se lee como «cómo explican algo complejo». «Recompra» casi nunca aplica: se dice en cada ficha.
- Flujos recorridos con clics: GOV.UK (3 pasos y resultado), Duolingo (8 pasos sin cuenta), The Pudding (elección de perspectiva y 4 pasos), Polestar (elección de versión), Lemonade (primera pantalla del chat).

---

### GOV.UK · «Check if you need a UK visa» · Reino Unido · NUEVA
- **URL y fecha:** https://www.gov.uk/check-uk-visa · consultada el 29 nov 2026
- **Qué hacen y para quién:** asistente público de preguntas encadenadas que dice a cualquier persona si necesita visado. Informa; no vende nada. [V]
- **Recorrido (web → cuenta → resultado → plan → recompra):**
  1. Portada con botón «Start now». [V]
  2. Una pregunta por página: nacionalidad (desplegable) → «Are you a dual British or Irish citizen?» (Yes / No / Do not know) → motivo del viaje. [V]
  3. Resultado: «Information based on your answers». [V]
  - No hay cuenta, ni correo, ni pago, ni datos de salud en ningún paso. [V]
  - Plan y recompra: no aplican.
- **Pantallas clave:**
  - `capturas/f6_govuk_pregunta1.jpg`: una sola pregunta, un desplegable y un botón «Continue». Nada más en la página. [V]
  - `capturas/f6_govuk_ruta-incompleta.jpg`: abrí una dirección a la que le faltaba una respuesta (`/y/usa/tourism`). No da error 404: enseña la pregunta que falta, con el aviso «There is a problem», y debajo «Your answers» con lo ya contestado, «Change» y «Start again». [V]
  - `capturas/f6_govuk_resultado-ruta.jpg`: resultado en `/check-uk-visa/y/usa/no/tourism`. Titular con la respuesta («You'll need an electronic travel authorisation (ETA) or a visa»), luego «What you can and cannot do», «What you need at the UK border», y al final «Your answers». A la derecha, «Related content». [V]
  - `capturas/f6_govuk_resultado-movil.jpg`: el mismo resultado en móvil; una columna, texto grande, aviso destacado con icono. [V]
- **Cómo explican algo complejo:**
  - La respuesta va en el titular; el detalle, en bloques con títulos de acción («qué puedes y qué no puedes hacer»). [V]
  - Las excepciones van en cajas aparte (aviso con «!», texto sangrado), no mezcladas con la regla general. [V]
  - Siempre existe la opción «Do not know». [V]
- **Cómo usan la IA:** no la usan. Es un árbol de decisión determinista (patrón (e) de la investigación técnica). [V] No hay nada que avisar.
- **Modelo de negocio y precio:** servicio público gratuito. [V]
- **Qué le robamos (2 o 3 ideas para EPI10):**
  1. **El camino es la dirección web.** Cada respuesta añade un tramo a la URL (`/y/usa/no/tourism`). El resultado se puede copiar, guardar en favoritos, mandar por WhatsApp o poner en un QR de farmacia, sin cuenta y sin guardar nada en el servidor. Paso EPI10: camino y farmacia. De regalo, la analítica de caminos sale de las direcciones visitadas. [V] lo primero; [I] lo segundo.
  2. **«Tus respuestas» con «Cambiar» en cada una y «Empezar de nuevo»**, visibles en cada pregunta y en el resultado. La persona ve por qué le sale lo que le sale y puede corregir una respuesta sin repetir todo. Paso EPI10: camino y resultado del camino. [V]
  3. **El resultado se titula «Información basada en tus respuestas»**, no «tu diagnóstico» ni «tu plan». Es la fórmula exacta para «informar, no vender» y para no parecer consejo médico. Paso EPI10: resultado del camino, antes de la invitación a la cuenta. [V]
- **Cuidado:**
  - Estética administrativa, nada «futurista y humana». Se copia la mecánica, no el aspecto. [I]
  - Si las respuestas de EPI10 son de salud («duermo mal», «tomo medicación»), ponerlas en la URL las deja en el historial del navegador y en los registros del servidor. Hay que usar códigos neutros o limitar la URL al objetivo elegido. [I]
  - La guía de diseño del Gobierno británico dice que el equipo de Carer's Allowance quitó un indicador de progreso de 12 pasos sin efecto en la finalización ni en los tiempos, y recomienda probar primero sin indicador. Choca con el patrón 1 de la v1 («contador honesto»): hay que medirlo. [V] https://design-system.service.gov.uk/patterns/question-pages/
- **No verificado:** cifras de uso del asistente. El paso «Start now» → primera pregunta sí se recorrió con clic; el paso 2 → 3 se comprobó por dirección, no por clic (el clic en «No» falló en la herramienta).

### Duolingo (alta web sin cuenta) · EE. UU. · NUEVA
- **URL y fecha:** https://www.duolingo.com/ · consultada el 29 nov 2026
- **Qué hacen y para quién:** aplicación de idiomas (y ahora ajedrez y matemáticas) para público general. [V]
- **Recorrido (web → cuenta → resultado → plan → recompra):**
  1. Portada → «Get started». [V]
  2. «I want to learn…»: rejilla de tarjetas con bandera y número de estudiantes («Spanish 41.9M learners»). [V]
  3. Dos pantallas de bienvenida del búho. [V]
  4. «How did you hear about Duolingo?» (10 opciones con icono). [V]
  5. Motivo para aprender (se eligió «Just for fun»). [V] el paso; la pantalla no se capturó.
  6. «How much Spanish do you know?» (5 niveles con barras). [V]
  7. Una o dos pantallas intermedias. [V] que existen; no capturadas.
  8. «What's your daily learning goal?» (5, 10, 15 o 20 min al día: Casual, Regular, Serious, Intense). [V]
  - Hasta aquí **no se pide cuenta, correo ni pago**. [V]
  - Después, según análisis de terceros: primera lección y, al terminarla, la invitación a crear el perfil para guardar el progreso. Las invitaciones se repiten tras cada lección y algunas funciones quedan cerradas hasta registrarse. [R] https://goodux.appcues.com/blog/duolingo-user-onboarding
  - Recompra: suscripción Super; no se ha visto la pantalla.
- **Pantallas clave:**
  - `capturas/f6_duolingo_paso1-idioma.jpg`: rejilla de tarjetas grandes con prueba social dentro de cada opción. [V]
  - `capturas/f6_duolingo_paso3-origen.jpg`: el búho pregunta en un bocadillo; opciones pulsables en dos columnas; barra de progreso arriba; flecha atrás; «Continue» apagado hasta elegir. [V]
  - `capturas/f6_duolingo_paso5-nivel.jpg`: cinco niveles con un icono de barras que crece. [V]
  - `capturas/f6_duolingo_paso8-meta-diaria.jpg`: la persona fija su compromiso (minutos al día) antes de tener cuenta. La barra va por tres cuartos. [V]
- **Cómo explican algo complejo:** no explican: hacen elegir. Cada pregunta cabe en un bocadillo y cada respuesta en una tarjeta con icono. [V]
- **Cómo usan la IA:** en el alta web recorrida no aparece IA. [V] La compañía retira el plan Max (el de funciones de IA) y pasa la videollamada ilimitada a Super. [V] carta a accionistas del 3T 2026.
- **Modelo de negocio y precio:** gratis con anuncios y suscripción. 64,9 M de usuarios activos diarios, 153,1 M mensuales, 13,1 M de suscriptores de pago, ingresos de 309,0 M USD en el 3T 2026. [V] https://www.sec.gov/Archives/edgar/data/0001562088/000162828026069474/q3fy26duolingo9-30x26share.htm · Precio de Super: no localizado.
- **Qué le robamos (2 o 3 ideas para EPI10):**
  1. **La cuenta se pide después de dar valor, y con un motivo: «guarda tu progreso».** En EPI10: la persona termina su camino y ve su resumen; solo entonces aparece «Guarda tu camino: crea tu cuenta». Paso: invitación a la cuenta. [R] el momento exacto en Duolingo; [V] que 8 pasos se hacen sin cuenta.
  2. **Un guía con cara que pregunta en un bocadillo, y tarjetas pulsables para responder.** Da tono humano sin necesidad de un chat abierto. En EPI10, el guía debe decir que es IA. Paso: camino. [V]
  3. **Cada paso tiene su dirección** (`/welcome?welcomeStep=hdyhau`, `…=proficiency`, `…=dailyGoal`): se puede medir en qué paso se va la gente con analítica de páginas corriente. Paso: analítica de caminos. [V]
- **Cuidado:**
  - Duolingo pregunta «¿cómo nos conociste?» en el tercer paso: es una pregunta para ellos, no para la persona. En una web que «informa» conviene dejarla para el final o quitarla (en farmacia, el QR ya lo dice). [I]
  - Las rachas y la insistencia de Duolingo son retención agresiva; la v1 ya recomendó «5 de 7, no racha» (patrón 16). [I]
- **No verificado:** la primera lección y el texto exacto de la invitación a crear perfil (la herramienta no llegó). El resultado de sus pruebas A/B sobre retrasar el registro solo aparece en terceros, sin cifra fiable.

### The Pudding · «A Journey Through Infertility» · EE. UU. · NUEVA
- **URL y fecha:** https://pudding.cool/2026/03/ivf/ · consultada el 29 nov 2026
- **Qué hacen y para quién:** revista digital de ensayos visuales con datos. Esta pieza cuenta la fecundación in vitro desde dos perspectivas: «Parent» y «Child». Autoría: Lam Thuy Vo, con Jan Diehm y Michelle Pera-McGhee; ilustraciones de Rose Wong. [V]
- **Recorrido (web → cuenta → resultado → plan → recompra):**
  1. Portada con un único cuadro: «This is an interactive story about In Vitro Fertilization (IVF) told from two perspectives: PARENT and CHILD. Select one to continue». [V]
  2. 19 pasos, con «Prev» y «Next» o las flechas del teclado. Contador «4/19». [V]
  3. En cualquier momento, botón «Switch to CHILD» (o «Switch to PARENT») para cambiar de camino. [V]
  - Sin cuenta, sin correo, sin pago. Solo un enlace «Tip us!». [V]
  - Plan y recompra: no aplican.
- **Pantallas clave:**
  - `capturas/f6_pudding_ivf-elige.jpg`: fondo negro, dos escaleras ilustradas en azul y rosa, y dos botones. La elección es la portada. [V]
  - `capturas/f6_pudding_ivf-camino.jpg`: paso 4 de 19 del camino «Parent». El camino elegido se ilumina a la izquierda; el otro queda en penumbra a la derecha, con su botón de cambio. Etiqueta fija «PARENT». Términos médicos subrayados con «i» y un aviso «What's this?». [V]
- **Cómo explican algo complejo:**
  - Texto en primera persona y frases cortas, una idea por paso («First, the five egg retrievals»). [V]
  - Los términos técnicos («egg retrievals», «cocktail of hormones») son botones con explicación a demanda: quien sabe, sigue; quien no, pulsa. [V]
  - La ilustración es una metáfora del proceso (una escalera que se sube), no un esquema anatómico. [V]
- **Cómo usan la IA:** no se ve IA. [V]
- **Modelo de negocio y precio:** lectura gratuita; piden propinas («Tip us!»). [V] El resto de sus ingresos no se ha consultado.
- **Qué le robamos (2 o 3 ideas para EPI10):**
  1. **El otro camino sigue a la vista, apagado, con un «cambiar a…».** Elegir no cierra puertas, y eso invita a recorrer un segundo camino. Paso EPI10: camino (por ejemplo, «energía» iluminado y «descanso» en penumbra). [V]
  2. **Glosario dentro de la frase:** el término subrayado con «i» abre una explicación corta. Sirve para «nutrigenética», «polimorfismo» o «biodisponibilidad» sin alargar el texto. Paso: camino e informe. [V]
  3. **La portada es la primera elección**, sin menú ni texto previo, con contador «4/19» y teclado. Paso: portada. [V]
- **Cuidado:** es una pieza de autor, cara de producir, con 19 pasos lineales por camino: en móvil y con prisa (mostrador de farmacia) es larga. Tomar la mecánica con 5 o 6 pasos. [I] El fondo negro es emotivo pero se aleja de «azules y una persona en portada». [I]
- **No verificado:** el camino «Child», el final de la pieza, la versión móvil y su comportamiento con lector de pantalla.

### Polestar · configurador del Polestar 3 · Suecia · NUEVA
- **URL y fecha:** https://www.polestar.com/us/polestar-3/configurator/ · consultada el 29 nov 2026
- **Qué hacen y para quién:** fabricante de coches eléctricos; el configurador deja montar el coche antes de hablar con nadie. [V]
- **Recorrido (web → cuenta → resultado → plan → recompra):**
  1. Se entra directamente al configurador: sin cuenta y sin correo. [V]
  2. Una sola página con bloques en orden: versión → exterior → llantas → interior → paquetes → accesorios. [V]
  3. Barra fija abajo con el total, la cuota («Lease from $381/month»), «Ask a question» y «Continue». [V]
  4. Opciones finales: elegir concesionario, prueba de conducción y «Download your build». [V] en el texto de la página.
  - La cuenta (Polestar ID) aparece para el pedido. [R] páginas de ayuda de Polestar en el buscador.
  - Recompra: no aplica.
- **Pantallas clave:**
  - `capturas/f6_polestar_configurador.jpg`: coche grande a la izquierda (vistas «Studio», «Outdoor», «360°»); a la derecha, tres versiones en tarjetas. La elegida se abre con cuatro datos (potencia, 0–60 mph, par, autonomía) y un enlace «View included features». Enlace «Compare specifications». [V]
  - `capturas/f6_polestar_eleccion.jpg`: tras pulsar «Long range Single motor», el total baja a 43.900 USD y «Continue» se apaga un instante mientras recalcula. Muestras de color, y llantas con «Included» o «$1,200». Una opción lleva la nota «Only available with Pro pack». [V]
- **Cómo explican algo complejo:**
  - La imagen cambia con cada elección: el resultado se ve, no se lee. [V]
  - Solo la opción elegida despliega su detalle. [V]
  - Las dependencias se dicen en una línea junto a la opción («solo disponible con…»), no en un error posterior. [V]
- **Cómo usan la IA:** no se ve IA en el configurador. [V] «Ask a question» abre un canal de consulta; no se comprobó si es persona o bot.
- **Modelo de negocio y precio:** venta y leasing de coches. En el configurador de EE. UU.: 42.500 USD (precio tachado 67.500), 48.400 (73.400) y 54.400 (79.400), con el aviso «Final lease and finance offers available until November 30th». [V] captura de hoy. La página de producto dice «Starting at $67,500 MSRP». [V]
- **Qué le robamos (2 o 3 ideas para EPI10):**
  1. **El estado entero viaja en la dirección.** Al entrar, la URL pasa a `…/configure/polestar-3?…&state=eyJ…` (un bloque codificado con la configuración). Es la alternativa a la ruta legible de GOV.UK: sirve cuando el camino tiene muchas piezas y no conviene que las respuestas se lean en la URL. Paso EPI10: «guarda o comparte tu camino» sin cuenta. [V] la URL; [I] el uso.
  2. **Barra fija de resumen que se actualiza con cada elección.** En EPI10 sin precios: «Tu camino: energía · 3 temas vistos · Guardar». Paso: camino e invitación a la cuenta. [V] la barra; [I] la adaptación.
  3. **«Descarga tu configuración» como salida sin compromiso**, junto a «pregunta» y «pide cita». En EPI10: «Descarga tu resumen para llevarlo a tu farmacia». Paso: resultado del camino y farmacia. [V] el botón; no se vio el fichero.
- **Cuidado:** el configurador es venta pura: precios tachados y oferta con fecha límite. Eso es justo lo que la web de EPI10 no debe hacer. Se copia la mecánica (estado en la URL, barra de resumen, dependencias explicadas), no el tono. [V] los precios; [I] el juicio.
- **No verificado:** qué contiene «Download your build», si pide correo, y si hay guardado con cuenta. El configurador de Tesla no se probó (suele bloquear navegadores automáticos).

### Lemonade · alta conversacional · EE. UU. · NUEVA
- **URL y fecha:** https://www.lemonade.com/renters → https://chat.lemonade.com/initial/flow?p=renters · consultada el 29 nov 2026
- **Qué hacen y para quién:** aseguradora digital (inquilinos, hogar, coche, mascotas, vida). El alta es una conversación, no un formulario. [V]
- **Recorrido (web → cuenta → resultado → plan → recompra):**
  1. Página de producto: «Renters insurance that keeps your stuff safe», «Starting from $5/mo», botón «Check our prices». [V]
  2. El botón lleva a otro dominio (`chat.lemonade.com`) con una pantalla casi vacía: «Hey there! I'll help you get a quote in no time. Did you ever get a Lemonade quote? (If so, I can pull up your details)» y dos botones, «Yes» y «No». [V]
  3. A partir de ahí pide datos personales (nombre, dirección) para dar precio. [R] No se siguió: la regla es no dar datos.
  4. Presupuesto, pago y póliza en la misma conversación; «en tan solo 90 segundos», según su web. [V] la frase; no el flujo.
  - Recompra: la póliza se renueva; no se ha visto.
- **Pantallas clave:**
  - `capturas/f6_lemonade_maya-chat.jpg`: fondo blanco, logotipo, dos frases y dos botones. Sin menú, sin pie, sin aviso de cookies a la vista. [V]
- **Cómo explican algo complejo:** no lo explican en el alta: lo trocean en preguntas de una línea. Las explicaciones largas están en las preguntas frecuentes. [V]
- **Cómo usan la IA:** la web dice «Our AI can activate your policy and protect your stuff instantly». [V] Las preguntas frecuentes llaman «Maya» a la asistente de la aplicación. [V] **La primera pantalla del chat no dice que sea una IA ni da nombre al asistente.** [V] En la UE haría falta el aviso (Reglamento de IA).
- **Modelo de negocio y precio:** seguros con cuota fija sobre la prima: «We take a flat fee from all premiums». Inquilinos desde 5 USD al mes; media «around $16/month, as of 2026». [V] https://www.lemonade.com/renters y https://www.lemonade.com/faq
- **Qué le robamos (2 o 3 ideas para EPI10):**
  1. **Primera pregunta de sí o no, con el beneficio delante: «¿Ya empezaste antes? Si es así, recupero tus datos».** En EPI10: «¿Ya empezaste un camino? Sigue donde lo dejaste / Empieza de nuevo». Paso: portada, para quien vuelve con el QR. [V]
  2. **La conversación ocupa toda la pantalla, sin menú ni pie.** El paso de la web al camino se siente como entrar en otro sitio, más tranquilo. Paso: camino. [V]
  3. **La promesa de tiempo junto al botón** («en 90 segundos»). En EPI10: «2 minutos, sin cuenta, sin precios». Paso: portada y cartel de farmacia. [V] la frase de Lemonade; [I] la adaptación.
- **Cuidado:**
  - Es un embudo de venta que pide datos personales enseguida: lo contrario de «anónima».
  - Todo es conversación cerrada (botones); no hay campo libre en la primera pantalla. [V]
  - Lemonade ha recibido críticas públicas por el uso de IA en la tramitación de siniestros. [I] por conocimiento previo; no se ha buscado fuente hoy.
- **No verificado:** el resto del chat, cuántas preguntas tiene, en qué paso pide el correo y el pago, y si el asistente se presenta como «Maya» más adelante.

### Neal.fun · «Absurd Trolley Problems» · EE. UU. · NUEVA
- **URL y fecha:** https://neal.fun/absurd-trolley-problems/ · consultada el 29 nov 2026
- **Qué hacen y para quién:** web personal de Neal Agarwal con juegos y piezas interactivas de divulgación. Esta plantea dilemas del tranvía cada vez más absurdos. [V] la pieza; [R] la autoría (Wikipedia en el buscador).
- **Recorrido (web → cuenta → resultado → plan → recompra):**
  1. Se entra y ya se está jugando: dibujo, un párrafo y dos botones («Pull the lever» / «Do nothing»). Rótulo «Level 1: The Original». [V]
  2. Tras cada decisión se enseña qué eligieron los demás y se pasa al siguiente nivel. Son 30 dilemas, publicados en julio de 2022. [R] reseñas en el buscador (FlowingData, Product Hunt, Gigazine).
  3. Al final hay un recuento de lo que has hecho. [R] una reseña cita «65 personas» como resultado personal.
  - Sin cuenta, correo ni pago. [V] en la primera pantalla.
  - Plan y recompra: no aplican.
- **Pantallas clave:**
  - `capturas/f6_nealfun_trolley-dilema.jpg`: dibujo a mano en blanco y negro, pregunta de dos líneas y dos botones. Abajo, la ficha de privacidad de Google. [V]
- **Cómo explican algo complejo:** convierten un problema de filosofía moral en una decisión de un clic con dibujo, y la reflexión llega al compararte con los demás. [V] el formato; [R] la comparación.
- **Cómo usan la IA:** no se ve IA. [V]
- **Modelo de negocio y precio:** gratis, con publicidad. Al entrar aparece un aviso de consentimiento de Google que habla de publicidad personalizada y de «210 partners». [V] Que su autor vive de los anuncios lo dice Wikipedia. [R]
- **Qué le robamos (2 o 3 ideas para EPI10):**
  1. **Después de elegir, enseñar qué eligieron los demás.** En EPI10: «El 41 % de quienes empiezan aquí eligen descanso». Hace visible la analítica de caminos y da compañía. Paso: camino. Las cifras tienen que ser reales y agregadas. [R] la mecánica; [I] la adaptación.
  2. **Cero preámbulo:** la primera pantalla ya es la primera decisión, con un dibujo que la explica. Paso: portada (versión QR de farmacia). [V]
  3. **Un resumen final de «lo que has recorrido»**, que es lo que la gente comparte. En EPI10, el resumen del camino con su dirección. Paso: resultado del camino. [R]
- **Cuidado:**
  - El aviso de cookies tapó el juego hasta aceptarlo y habla de 210 socios publicitarios: en una web de salud sería inaceptable. EPI10 necesita analítica sin cookies de terceros. [V] el aviso; [I] el juicio.
  - Si se enseña «qué eligen los demás» con pocos usuarios, las cifras pueden identificar a alguien: fijar un mínimo antes de mostrarlas. [I]
  - El tono es de humor negro; no encaja con salud. [I]
- **No verificado:** la pantalla con el porcentaje de los demás y el recuento final (el clic sobre el botón no avanzó en el navegador sin cabeza). Tráfico e ingresos.

### Perplexity · EE. UU. · NUEVA
- **URL y fecha:** https://www.perplexity.ai/ · consultada el 29 nov 2026
- **Qué hacen y para quién:** buscador conversacional con respuestas citadas; ahora también agentes («Computer», «Teammates», «Automations»). [V] en su portada.
- **Recorrido (web → cuenta → resultado → plan → recompra):**
  1. Portada: «What do you want to know?», campo «Ask anything…», dos modos («Search» / «Computer») y dos tarjetas que explican cada uno. [V]
  2. Al mismo tiempo, una ventana en la esquina: «Login or sign up for free · Save and sync your searches» (Google, Apple, correo). Se puede cerrar. [V]
  3. Abrí una pregunta por dirección (`/search?q=how+does+nutrigenetics+work`). Creó una sesión con dirección propia (`/session/<id>`), con pestañas «Answer · Links · Images», botón «Share» y «Finished 3s». **Pero tapó todo con «Sign in to continue using Perplexity» y no enseñó la respuesta.** [V]
  - El centro de ayuda dice otra cosa: las sesiones sin cuenta son «anonymous» y «will be visible for 14 days»; las sesiones son privadas por defecto y se comparten con «Anyone with the link». [V] https://www.perplexity.ai/help-center/en/articles/10354769-what-is-a-thread.md
  - Pago: plan Pro. Recompra: suscripción mensual; no se ha visto.
- **Pantallas clave:**
  - `capturas/f6_perplexity_portada.jpg`: campo libre en el centro, dos tarjetas de modo debajo, y la invitación a registrarse superpuesta desde el primer segundo. [V]
  - `capturas/f6_perplexity_respuesta.jpg`: el muro de registro sobre la respuesta, con el fondo desenfocado. [V]
- **Cómo explican algo complejo:** respuesta con fuentes numeradas y pestañas para ver solo enlaces o imágenes. [V] las pestañas; la respuesta no se pudo leer. Preguntas de seguimiento dentro de la misma sesión. [V] ayuda.
- **Cómo usan la IA:** es el producto. En la portada vista no hay un aviso del tipo «esto es una IA»; se da por sabido. [V]
- **Modelo de negocio y precio:** gratuito con límites y suscripción. Pro, 20 USD al mes o 200 al año; existe un plan Max de 200 USD al mes. [R] TechCrunch (jul 2025) y guías de 2026 en el buscador. La página oficial de precios no se abrió.
- **Qué le robamos (2 o 3 ideas para EPI10):**
  1. **Cada pregunta crea una «sesión» con su dirección, anónima y con caducidad declarada (14 días).** En EPI10: «Tu camino se guarda 14 días en este enlace. Crea tu cuenta para conservarlo». Es un motivo honesto y con fecha. Paso: invitación a la cuenta. [V] en la ayuda de Perplexity; [I] la adaptación.
  2. **Campo libre con dos tarjetas que explican los modos**: opciones pulsables junto a la caja, no una caja sola. En EPI10: «Elige un tema» / «Cuéntamelo con tus palabras». Paso: portada. [V]
  3. **Compartir abre una copia:** quien recibe el enlace y pregunta algo empieza su propia sesión, sin tocar la original. En EPI10: quien recibe un camino por WhatsApp puede seguirlo y hacerlo suyo. Paso: camino compartido. [V] ayuda.
- **Cuidado:**
  - Hoy es un **contraejemplo** de «explorar sin cuenta»: pide registro antes de dar valor, dos veces. Puede deberse a que el navegador automático fue tratado como sospechoso; en cualquier caso, es lo que EPI10 no debe hacer. [V] lo visto; [I] la causa.
  - La generación libre de texto sobre salud no es compatible con el Reglamento 1924/2006 (ya explicado en la investigación técnica, §10). [I]
  - Perplexity tiene litigios abiertos con editores de prensa por el uso de sus contenidos. [I] por conocimiento previo; no se ha buscado fuente hoy.
- **No verificado:** la página de respuesta completa, las preguntas sugeridas al final, «Perplexity Health» (existe un artículo de ayuda con ese título, no leído) y el precio en fuente oficial.

### Prose · consulta de cabello · EE. UU. / Francia · NUEVA
- **URL y fecha:** https://prose.com/consultation/haircare · consultada el 29 nov 2026
- **Qué hacen y para quién:** champú y cuidado de la piel a medida a partir de una consulta en línea. [V]
- **Recorrido (web → cuenta → resultado → plan → recompra):**
  1. Portada con «Take the consultation». [V]
  2. Pantalla de entrada a la consulta: «We're excited to get started on your hair consultation. We'll ask a series of questions to better understand your lifestyle, environment, and unique hair needs…» y botón «BEGIN». [V]
  3. Debajo: «Already gave us your email? RESUME HERE». Arriba a la derecha: «Save + exit». [V]
  4. Preguntas → fórmula → compra → suscripción («Subscribe & Save»). [V] que existe la suscripción; el resto, no recorrido.
  - El correo se pide en algún punto de la consulta (la propia pantalla lo da por hecho), no antes de empezar. [I]
- **Pantallas clave:**
  - `capturas/f6_prose_consulta.jpg`: mitad foto (dos frascos con el nombre de una persona en la etiqueta: «Custom Shampoo for Dreya»), mitad texto con un botón principal y otro para retomar. Banda superior de oferta. [V]
- **Cómo explican algo complejo:** «We map 100+ factors across your biology, lifestyle, and environment». [V] portada. Y la etiqueta con el nombre de la persona como prueba de que es «a medida». [V]
- **Cómo usan la IA:** la portada no menciona IA; habla de «patented personalization technology». [V]
- **Modelo de negocio y precio:** venta directa con suscripción. Hoy, «Black Friday Sale: 70% off + 4 free gifts» en la consulta y «60% off» en la portada. [V] Precio de lista: no visto.
- **Qué le robamos (2 o 3 ideas para EPI10):**
  1. **«Guardar y salir» siempre arriba, y «¿ya nos diste tu correo? Sigue aquí» en la entrada.** Es la versión literal de «guarda tu camino». En EPI10, mejor con enlace o código que con correo, hasta que haya cuenta. Paso: camino e invitación a la cuenta. [V]
  2. **La pantalla previa dice qué se va a preguntar y para qué** (estilo de vida, entorno, necesidades), antes de la primera pregunta. Paso: entrada al camino. [V]
  3. **El nombre de la persona en la etiqueta del producto.** Para EPI10, en el portal: la tarjeta de fórmula con el nombre del cliente. Paso: suplementación. [V] la foto; [I] la adaptación.
- **Cuidado:** descuentos del 60–70 % y regalos en todas las pantallas: choca de frente con «informar, no vender». «Clinically proven formulas» es el tipo de frase que en la UE exige respaldo (y en complementos, alegaciones autorizadas). [V] las frases; [I] el juicio.
- **No verificado:** las preguntas, cuántas son, en qué paso exacto se pide el correo, la pantalla de resultado y el precio.

### Apple · página del Apple Watch Series 12 · EE. UU. · NUEVA
- **URL y fecha:** https://www.apple.com/apple-watch-series-12/ · consultada el 29 nov 2026
- **Qué hacen y para quién:** página de producto de un reloj con funciones de salud. Interesa como relato al hacer scroll y como estética «tecnología con cuerpo». [V]
- **Recorrido (web → cuenta → resultado → plan → recompra):** página única; sin cuenta ni correo para leerla. Orden: titular («A work of heart.») → «Get the highlights» (7 tarjetas) → «Take a closer look» (visor con 6 pastillas pulsables) → salud y forma física → «Know your body» → nueva app Salud → asistente → privacidad → conectividad → «Worth the upgrade?» (comparador) → compra. [V] La compra va aparte. Recompra: programa de renovación «Apple Upgrade». [V]
- **Pantallas clave:**
  - `capturas/f6_apple_watch12.jpg` (primeros 5.000 px): fondo negro con luz verde de los sensores; precio discreto en una pastilla junto al titular; carrusel de «highlights» con una frase y una imagen por tarjeta; visor «Take a closer look» con seis botones que cambian la imagen; sección «Heartcore innovation.» con un párrafo de cinco líneas. [V]
- **Cómo explican algo complejo:**
  - Tres niveles: resumen de 7 tarjetas para quien tiene 20 segundos; relato largo para quien baja; notas al pie numeradas para la letra pequeña. [V]
  - Cada métrica, en una línea de qué mira: la hipertensión, cómo responden los vasos al latido durante 30 días; el sueño, duración, constancia, despertares y fases; la «Health Age», qué factores suman o restan años. [V]
  - El dato siempre va sobre el objeto (el «62 BPM» en la esfera), nunca en una tabla. [V]
- **Cómo usan la IA:** secciones «Say hello to Siri AI» y, en la app Salud, «Personalized guidance» («Coming late 2026»). Justo después, un bloque propio de privacidad: «Great powers come with great privacy.» [V]
- **Modelo de negocio y precio:** venta de dispositivo. «From $399 or $33.25/mo. for 12 mo.» [V] captura de hoy.
- **Qué le robamos (2 o 3 ideas para EPI10):**
  1. **«Lo esencial» antes del relato:** un carrusel de 5 a 7 tarjetas, una frase y una imagen cada una, arriba del todo. Paso EPI10: portada y página de cada tema del camino. [V]
  2. **La frase de límite pegada a cada función, con nota numerada.** Apple escribe «The Vitals app is for wellness purposes only and not for medical use» y «should not be used… to diagnose a health condition». EPI10 necesita lo mismo en cada pieza de fórmula o de genética. Paso: camino e informe. [V]
  3. **Pastillas pulsables que cambian una sola imagen grande** («Take a closer look»): explorar sin salir de la pantalla. En EPI10, sobre la figura humana de portada: «energía», «descanso», «digestión». Paso: portada. [V] el visor; [I] la adaptación (afina el patrón 14 de la v1).
- **Cuidado:** estética oscura y de objeto; la persona casi no aparece en el tramo visto: es futurista, poco humana. La página pesa mucho (unos 29.500 px de alto) y depende de vídeo y animación; con movimiento reducido se ve bien, pero no es modelo de ligereza para un móvil en una farmacia. [V] el alto; [I] el juicio.
- **No verificado:** el tramo de salud más abajo («Know your body», app Salud) solo se leyó como texto, sin captura. Animaciones no vistas (la captura se hizo con movimiento reducido).

### Stripe · portada · EE. UU. / Irlanda · NUEVA
- **URL y fecha:** https://stripe.com/es · consultada el 29 nov 2026
- **Qué hacen y para quién:** infraestructura de pagos para empresas. Interesa por cómo enseña un producto abstracto con piezas de interfaz, y por el tono. [V]
- **Recorrido (web → cuenta → resultado → plan → recompra):** portada → «Empieza ahora» o «Accede con tu cuenta de Google» → cuenta. No hay recorrido guiado ni cuestionario. [V] Plan y recompra: no aplican.
- **Pantallas clave:**
  - `capturas/f6_stripe_portada.jpg`: fondo blanco con una cinta de color en una esquina; un dato vivo sobre el titular («PIB mundial procesado desde Stripe: 1,75792799 %»); titular en dos tonos (lo esencial en oscuro, el desarrollo en gris azulado); fila de logotipos; y una rejilla de tarjetas donde cada una es un trozo real de interfaz (un datáfono con «5,46 US$», un formulario de pago, un medidor de consumo, un panel de riesgo con «Riesgo alto – 98»). Cada tarjeta tiene un botón para ampliarla. [V]
- **Cómo explican algo complejo:**
  - No describen el producto: enseñan miniaturas de sus pantallas con datos de ejemplo verosímiles (nombres, importes, fechas). [V]
  - «Elige solo lo que necesitas y combina los productos»: el discurso es de piezas. [V]
  - Un selector «Elige tu tipo de integración» con tres caminos (sin código, integraciones hechas, a medida). [V] texto de la página.
- **Cómo usan la IA:** no hay asistente en la portada. La IA aparece como tema de negocio. [V]
- **Modelo de negocio y precio:** comisión por transacción; la tarifa no se consultó. Cifras de su portada: 1,9 billones de USD procesados en 2025; disponibilidad histórica del 99,999 %; más de 500 M de peticiones diarias. [V] portada, cifras de la propia empresa.
- **Qué le robamos (2 o 3 ideas para EPI10):**
  1. **Enseñar el portal con trozos reales del portal.** En la web de EPI10: una rejilla con la tarjeta de fórmula, las tres prioridades del informe y la rejilla semanal, con datos de ejemplo, cada una ampliable. Así se entiende qué hay detrás de «crea tu cuenta» sin venderlo. Paso: portada e invitación a la cuenta. [V] el patrón; [I] la adaptación.
  2. **Titular en dos tonos:** la frase esencial en oscuro y la explicación en gris, en el mismo párrafo. Se lee en dos segundos o en diez. Paso: portada y cabecera de cada tema. [V]
  3. **Un dato vivo y pequeño sobre el titular**, como señal de que detrás hay un sistema. En EPI10 solo con un dato verdadero y no sanitario (por ejemplo, farmacias adheridas). Paso: portada. [V] el recurso; [I] la adaptación.
- **Cuidado:** es una portada de venta a empresas, con colores cálidos (naranja, rosa, violeta), no azules, y sin personas: aporta el método de «piezas a la vista», no la paleta ni el retrato. Los datos de ejemplo de EPI10 tienen que ir rotulados como ejemplo para que nadie los tome por resultados reales. [V] la estética; [I] el aviso.
- **No verificado:** animaciones (captura con movimiento reducido), versión móvil y comportamiento de las tarjetas al ampliarse.

---

## Patrones de la familia

Ninguno está entre los 25 de la v1.

1. **El camino vive en la dirección web.** Dos variantes vistas hoy: ruta legible por respuestas (GOV.UK: `/y/usa/no/tourism`) y estado codificado en un parámetro (Polestar: `?state=eyJ…`). También un paso, una dirección (Duolingo: `?welcomeStep=…`) y una sesión anónima con dirección propia (Perplexity). Efecto: compartir, volver y medir sin cuenta. [V]
2. **«Tus respuestas» siempre a la vista, con «cambiar» en cada una y «empezar de nuevo».** El resultado se presenta como «información basada en tus respuestas». Una ruta incompleta enseña la pregunta que falta, no un error. (GOV.UK) [V]
3. **La elección no cierra la otra puerta.** El camino no elegido se queda visible, apagado, con un botón «cambiar a…». (The Pudding; en menor grado, las tarjetas de versión de Polestar, donde solo la elegida se despliega) [V]
4. **Guardar tiene un motivo y un momento.** Primero se deja hacer; después se ofrece guardar con una razón concreta: «guarda tu progreso» (Duolingo [R]), «guardar y salir / retoma aquí» (Prose [V]), «visible 14 días» (Perplexity, ayuda [V]), «descarga tu configuración» (Polestar [V]). El contraejemplo también se vio: el registro que tapa la respuesta (Perplexity [V]).
5. **Enseñar el producto con sus propias piezas.** Miniaturas reales de la interfaz con datos de ejemplo, o el dato colocado sobre el objeto, en vez de texto descriptivo. (Stripe, Apple, Polestar) [V]
6. **Enseñar lo que eligen los demás.** La analítica de caminos convertida en contenido: «41,9 M aprenden español» dentro de la tarjeta de opción (Duolingo [V]); qué decidió el resto tras cada dilema (Neal.fun [R]).

## Las 5 ideas más robables de la familia

1. **Cada camino con su dirección, y el resultado como «Información basada en tus respuestas» con «Tus respuestas → Cambiar».** (GOV.UK) Resuelve a la vez compartir, QR de farmacia, analítica de caminos, accesibilidad y el tono «informa, no vende». Encaja con el patrón (e) de la investigación técnica: nodos finitos con URL. Pendiente: no poner respuestas de salud legibles en la URL.
2. **«Guarda tu camino» al final y con motivo honesto:** el enlace anónimo caduca (por ejemplo, a los 14 días) y la cuenta lo conserva. (Duolingo + Perplexity + Prose) Es la única salida de la web y debe llegar después del resumen, nunca antes.
3. **El camino no elegido sigue visible y se puede cambiar; los términos difíciles se explican al pulsarlos.** (The Pudding) Da sensación de exploración, no de formulario, y anima a un segundo camino.
4. **La invitación a la cuenta enseña el portal con piezas reales:** tarjeta de fórmula, tres prioridades, rejilla semanal, con datos de ejemplo rotulados. (Stripe) Explica qué hay detrás sin precios ni promesas.
5. **Barra fija «Tu camino» que se actualiza a cada elección, con «Guardar» y «Descargar resumen para tu farmacia».** (Polestar) Hace visible que la página «se monta» con lo que eliges y da una salida física hacia el mostrador.

Mención: **«esto eligen los demás»** (Neal.fun, Duolingo) es muy vistosa y aprovecha la analítica, pero exige volumen mínimo y cuidado con el RGPD; mejor para después de febrero.

## No se pudo verificar

- **Warby Parker** (cuestionario de monturas): bloqueada, HTTP 403 con el navegador sin cabeza y con la consulta directa. Sin ficha.
- **Perplexity:** la respuesta quedó tapada por el registro. No se vio la página de respuesta ni las preguntas sugeridas.
- **Duolingo:** la primera lección y el texto de la invitación a crear perfil. Solo terceros.
- **Neal.fun:** la pantalla con el porcentaje de los demás y el recuento final (el clic no avanzó).
- **Lemonade:** todo lo que hay tras la primera pantalla del chat (pide datos personales).
- **Polestar:** contenido de «Download your build» y guardado con cuenta.
- **Prose:** las preguntas de la consulta y el momento exacto del correo.
- **The Pudding:** camino «Child», final de la pieza, móvil y lector de pantalla.
- **Apple y Stripe:** animaciones y transiciones (las capturas se hacen con movimiento reducido).
- **Descartadas tras mirarlas, sin ficha:**
  - Shop (shop.com, de Shopify): la portada tiene un campo «What are you shopping for today?» y categorías, pero no pude ver resultados y es venta pura. [V] portada.
  - Wealthfront: no se vio ninguna herramienta pública previa a la cuenta. [V] portada.
  - Typeform: su galería de plantillas no aporta una experiencia concreta. [V]
  - Airbnb: búsqueda clásica, sin asistente visible en la portada. [V]
  - Wellcome Collection: historias y cómics por entregas, sin formato «elige». [V]
  - Reuters Graphics: la herramienta no pudo abrirla.
- **No probadas:** modo IA de Google (ya cubierto en la investigación técnica), Arc Search, Klarna, Amazon Rufus, Zalando, IKEA, Mercedes, Stitch Fix, Function of Beauty, Betterment, Tesla, Rivian, NYT, Bloomberg, Linear, Kurzgesagt, y los premios Awwwards y Webby de 2026.
- **Bloque «estética futurista y humana»:** no encontré fuera de la salud una web que reúna azules, persona en portada y datos sobre el cuerpo. Apple aporta «dato sobre el objeto» y Stripe «piezas a la vista», pero ninguna de las dos es azul ni pone a la persona delante. Ese tono habrá que buscarlo en las familias de salud.
- **Rendimiento y accesibilidad:** solo percibidos por captura. No se midió nada (ni Lighthouse ni lector de pantalla).
- **Capturas:** se lanzaron 27 en cuatro tandas (el encargo pedía unas 20); quedan 19 útiles. Las demás eran bloqueos, muros de cookies, páginas en carga o duplicados, y se borraron.

## Fuentes

https://www.gov.uk/check-uk-visa
https://www.gov.uk/check-uk-visa/y/usa/no/tourism
https://design-system.service.gov.uk/patterns/question-pages/
https://design-system.service.gov.uk/patterns/check-answers/
https://www.duolingo.com/
https://www.duolingo.com/register
https://www.sec.gov/Archives/edgar/data/0001562088/000162828026069474/q3fy26duolingo9-30x26share.htm
https://goodux.appcues.com/blog/duolingo-user-onboarding
https://pudding.cool/
https://pudding.cool/2026/03/ivf/
https://www.polestar.com/us/polestar-3/
https://www.polestar.com/us/polestar-3/configurator/
https://www.polestar.com/us/news/how-to-configure-polestar-3/
https://www.lemonade.com/renters
https://chat.lemonade.com/initial/flow?p=renters
https://www.lemonade.com/faq
https://neal.fun/absurd-trolley-problems/
https://flowingdata.com/2022/07/06/absurd-trolly-problems/
https://www.producthunt.com/p/neal-fun/absurd-trolley-problems
https://en.wikipedia.org/wiki/Neal_Agarwal
https://www.perplexity.ai/
https://www.perplexity.ai/help-center/en/articles/10354769-what-is-a-thread.md
https://www.perplexity.ai/help-center/en/collections/18799290-features
https://www.techcrunch.com/2025/07/02/perplexity-launches-a-200-monthly-subscription-plan/
https://prose.com/
https://prose.com/consultation/haircare
https://www.apple.com/watch/
https://www.apple.com/apple-watch-series-12/
https://stripe.com/es
https://shop.com/
https://changelog.shopify.com/posts/shop-is-now-at-shop-com
https://www.wealthfront.com/
https://www.typeform.com/templates/
https://www.airbnb.com/
https://wellcomecollection.org/stories
https://www.warbyparker.com/quiz
