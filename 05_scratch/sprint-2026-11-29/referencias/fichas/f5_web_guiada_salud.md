# F5 · Experiencias web guiadas o conversacionales en salud («elige tu camino»)

Fecha: 29 de noviembre de 2026. Familia F5 de «referencias v2» para EPI10.

**Marcas de verdad:** **[V]** visto hoy en la fuente (página abierta o captura propia) · **[R]** leído en un resumen de buscador o en un tercero · **[I]** inferencia mía.

**Cómo se recorrieron los flujos.**
- Cinco flujos públicos recorridos clic a clic con navegador sin cabeza: NHS 111 online, Numan, Flo, Buoy y Curology. Midi, hasta el muro de cuenta (un clic).
- Respuestas ficticias: mujer u hombre de 42 años, dolor de cabeza, «no» o «prefiero no contestar» cuando existía. En NHS 111 se usó un código postal público de Londres (SW1A 2AA). No se dio correo, teléfono ni apellidos. No se creó ninguna cuenta ni se reservó nada.
- En Flo, el robot pulsó «Accept all» en la pantalla de consentimientos de una sesión anónima que se descartó. En Curology escribió un nombre ficticio en el paso 2 y no lo envió.
- Bloqueadas hoy desde nuestra red: Hims/Hers (Cloudflare, 403), Mayo Clinic (403), Ubie («not available in your region»), Calm (anti-robots).

Referencias: 10 nuevas y 1 de la v1 ampliada.

---

### NHS 111 online · Reino Unido · NUEVA
- **URL y fecha:** https://111.nhs.uk/ · consultada el 29 nov 2026
- **Qué hacen y para quién:** Triaje digital público de Inglaterra, para mayores de 5 años. Te dice adónde ir; no diagnostica [V]. Unas 120 materias, un síntoma cada vez [V]. Usa el mismo algoritmo que el teléfono 111 [R]. En 2024/25: unos 30,5 millones de sesiones iniciadas y 7,8 millones de triajes completados (NHS England, diagrama de flujo 2024/25) [R].
- **Recorrido (web → cuenta → resultado → plan → recompra):** No hay cuenta. Camino recorrido hoy con «dolor de cabeza» [V]:
  1. Portada: «I want to get:» y cinco botones.
  2. «Check your symptoms»: lista de los seis desenlaces posibles antes de empezar.
  3. Pantalla roja «Call 999 now for any of these» y un único botón: «I have none of these».
  4. Código postal (para buscar servicios; solo Inglaterra).
  5. Edad. 6. Sexo al nacer, con su porqué.
  7. Parte del cuerpo. 8. Síntoma.
  9. «What will happen next».
  10–32. Veintitrés preguntas clínicas, una por pantalla, con «I'm not sure» y «Change my previous answer».
  33. Resultado: «Book a call with a 111 nurse now… You should get a call within 2 hours».
  34–35. Solo entonces pide «quién necesita ayuda» y nombre y apellidos. Ahí paramos.
  - Correo: no lo pidió en 35 pantallas. Pago: no hay. Datos de salud: todos, sin cuenta.
- **Pantallas clave:**
  - `capturas/f5_nhs111_primera-pregunta.jpg`: «Get help for your symptoms». «I want to get:» y cinco botones azules en primera persona (síntomas, dental, salud mental, salud sexual, receta o medicinas).
  - `capturas/f5_nhs111_urgencias-999.jpg`: caja roja «Call 999 now for any of these:» con infarto, ictus, confusión, intento de suicidio, asfixia, hemorragia… Cada señal lleva una línea en lenguaje llano.
  - `capturas/f5_nhs111_sexo-explicacion.jpg`: pregunta delicada con explicación. «This online triage depends on knowing your registered sex at birth, not your gender identity… We need to know this information so we can ask relevant clinical questions». Y la salida humana: «you can call 111 to talk to a nurse».
  - `capturas/f5_nhs111_que-pasara.jpg`: interludio. «Some might not seem relevant, but they help us rule things out. You will not get a diagnosis, but we will tell you where to get help». Botón «I understand».
  - `capturas/f5_nhs111_resultado-enfermera.jpg`: resultado. Una enfermera te llama en dos horas y «will know what you've answered so far». Si llamas por tu cuenta, «you will have to start again».
- **Cómo enseñan resultados complejos:** No enseñan causas ni probabilidades. El resultado es un único siguiente paso, con persona y plazo [V]. Los seis desenlaces posibles se anuncian al principio (999, urgencias, médico de guardia, enfermera, farmacéutico, cuidarte en casa) [V].
- **Cómo usan la IA:** No hay IA generativa en el flujo: es un árbol clínico [I]. El pie dice «NHS 111 online is a Class 1 medical device» [V]. Aparte, NHS England prepara un triaje con IA en la NHS App, para todos los usuarios en abril de 2028 [R].
- **Modelo de negocio y precio:** Servicio público gratuito [V].
- **Qué le robamos (2 o 3 ideas para EPI10):**
  1. **Portada:** la puerta «Quiero…» en primera persona, con cuatro o cinco caminos y sin texto de venta. Para EPI10: «Quiero… entender qué es la nutrigenética / saber si es para mí / ver cómo es el informe / preguntar en mi farmacia».
  2. **Camino:** la pantalla «Qué pasará ahora» antes de preguntar. Dice lo que vas a recibir y lo que no («no es un diagnóstico»). Es el sitio natural del aviso de IA.
  3. **Invitación a la cuenta y farmacia:** el resultado como «siguiente paso con persona y plazo» y el argumento «no tendrás que empezar de nuevo». Para EPI10: «tu farmacéutico verá el camino que has elegido».
- **Cuidado:** Es triaje clínico y producto sanitario de clase 1. EPI10 no debe parecerse a un comprobador de síntomas: ni preguntas de síntomas ni datos de salud en la web pública. Se copia la forma, no el contenido. 23 preguntas son muchas para una web que informa.
- **No verificado:** Lo que pasa tras dar el nombre (no se reservó la llamada). Las cifras de 2026 (solo vi el índice de las estadísticas). La página «cómo funciona» dice revisada en 2022 y con revisión prevista en 2025.

### Buoy Health · EE. UU. · NUEVA
- **URL y fecha:** https://www.buoyhealth.com/symptom-checker · consultada el 29 nov 2026
- **Qué hacen y para quién:** Comprobador de síntomas en forma de conversación, para público general. Portada: «When something feels off, Buoy it» y «Use our A.I. to figure out what to do» [V].
- **Recorrido (web → cuenta → resultado → plan → recompra):** Sin cuenta en lo recorrido [V]:
  1. «Are you answering for yourself or someone else?» (Me / Someone else).
  2. Consentimiento: «By clicking "Agree & continue" you attest that you are at least 13 years old and agree to… Terms of Use and Privacy Policy».
  3. Sexo al nacer («Why not more options?»). 4. Edad.
  5. «Would you like to see care recommendations near your location?» (se puede decir «No thanks» y sigue: «No problem! We can still continue»).
  6. Buscador de síntoma con sugerencias.
  7 en adelante. Tarjetas con varias preguntas a la vez (evolución, tipo, intensidad).
  - Correo: no lo pidió en las ocho primeras pantallas. Según su página «How it works», al final ofrece opciones de atención y un seguimiento por SMS si consientes [V].
- **Pantallas clave:**
  - `capturas/f5_buoy_inicio-chat.jpg`: arriba, caja gris: «This tool is not a substitute for professional medical advice, diagnosis, or treatment… call 911». Debajo, «Welcome to the Buoy AI symptom checker» y la primera pregunta con dos opciones.
  - `capturas/f5_buoy_pregunta-con-anuncios.jpg`: tarjeta «Headache» con la pregunta y barra de fase «CHECKING SYMPTOMS». Abajo, un anuncio de Sanofi a todo el ancho y un vídeo publicitario flotante.
- **Cómo enseñan resultados complejos:** Barra con nombre de fase («COLLECTING INFORMATION», «CHECKING SYMPTOMS») [V]. Cada respuesta queda escrita arriba con «Edit» [V]. El resultado final no se vio.
- **Cómo usan la IA:** La nombran en la primera línea: «our AI technology will help determine a preliminary diagnosis» [V]. Avisan con la caja fija de «no sustituye» y con el 911 [V]. Las preguntas son de opción cerrada, no de texto libre [V].
- **Modelo de negocio y precio:** Gratis para el usuario. Publicidad farmacéutica dentro del flujo [V]. Banner de un servicio de recetas a 10 $/mes de un tercero [V]. Históricamente vende a aseguradoras y empresas [R]. Sin financiación anunciada desde 2020 [R].
- **Qué le robamos (2 o 3 ideas para EPI10):**
  1. **Camino:** la conversación que deja cada respuesta escrita arriba con «Editar». El visitante ve su camino mientras lo hace y puede cambiarlo.
  2. **Camino:** la barra con el nombre de la fase en vez de un porcentaje.
  3. **Camino:** el enlace «¿Por qué me preguntan esto?» junto a cada pregunta, y la opción «No, gracias» que no rompe el flujo.
- **Cuidado:** Dice «preliminary diagnosis» y a la vez «no es diagnóstico»: mensaje contradictorio. Publicidad de farmacéuticas mientras preguntas por tus síntomas: lo contrario de «informar, no vender». En la UE, sexo, edad y síntomas sin cuenta son dato de salud.
- **No verificado:** El final del flujo, la pantalla de resultados y si pide correo o teléfono al final. El modelo de IA que usan.

### Numan · Reino Unido · NUEVA
- **URL y fecha:** https://www.numan.com/subscribe · consultada el 29 nov 2026
- **Qué hacen y para quién:** Telemedicina para hombres: disfunción eréctil, peso, caída del pelo, testosterona, complementos y analíticas [V]. Farmacia registrada (GPhC) y regulada por la CQC [V].
- **Recorrido (web → cuenta → resultado → plan → recompra):** Camino «Hair loss» recorrido hoy [V]:
  0. «What can we help you with today?»: rejilla de seis tarjetas con foto y «Continue».
  1. «The really important bit»: lo que declaras al pulsar «Next».
  2. Edad por tramos. 3. Tipo de caída. 4. Desde cuándo. 5. Alergias. 6. Síntomas del cuero cabelludo. 7. Otras condiciones. 8. Qué te importa más. 9. Enfermedades y medicación. 10. «Would you like your GP to be informed?».
  11. Correo **opcional**: «Get access to special offers… Email address (optional)» con botón «Skip».
  12. «Please select your treatment», con precio.
  13. Interludio: «Hair regrowth timeline: what to expect».
  14. Planes de pago.
  - Correo: pantalla 11, opcional. Datos de salud: de la 5 a la 9, sin cuenta. Pago y cuenta: después de la 14 [I].
  - Si una respuesta te excluye, pantalla «No suitable treatment» [V].
- **Pantallas clave:**
  - `capturas/f5_numan_subscribe-paso1.jpg`: seis tarjetas con foto y botón «Continue». La pregunta «What can we help you with today?» va debajo.
  - `capturas/f5_numan_aviso-importante.jpg`: «The really important bit». Una lista de declaraciones, entre ellas el aviso de efectos adversos de la finasterida y «A clinician will review your suitability».
  - `capturas/f5_numan_no-apto-deriva-medico.jpg`: «No suitable treatment». «Sudden hair loss can have a number of causes and we recommend you seek advice from your usual GP». Ofrece escribir a los clínicos y «Review your answers».
  - `capturas/f5_numan_correo-opcional.jpg`: el correo como paso opcional y con «Skip», separado de la cuenta.
  - `capturas/f5_numan_interludio-calendario.jpg`: calendario de expectativas en tres tramos (1–2 meses, 3–6, 6 y más). Empieza por «There will likely be no visible change in the first two months».
- **Cómo enseñan resultados complejos:** No hay informe. Una tarjeta con el tratamiento «Most effective», sus tres componentes en una línea cada uno y «Learn more» [V]. El calendario de expectativas va antes del precio [V].
- **Cómo usan la IA:** No vi IA en el flujo. Lo que se anuncia es la revisión humana: «Our clinicians review every case… sometimes we say no» [V].
- **Modelo de negocio y precio:** Suscripción. Kit de pelo: 40,00 £/mes con cobro trimestral; 36,00 £/mes semestral; 32,00 £/mes anual (tachado 48,00 £) [V, flujo propio, 29 nov 2026]. Consulta médica suelta: 60,00 £ [V].
- **Qué le robamos (2 o 3 ideas para EPI10):**
  1. **Invitación a la cuenta:** separar el correo de la cuenta y hacerlo opcional con «Saltar» a la vista.
  2. **Camino y orientación:** la pantalla «esto no es para ti», digna y con derivación al médico. EPI10 la necesita para embarazo, menores, medicación o enfermedad: «habla con tu médico o tu farmacéutico».
  3. **Mi plan y suplementación:** el calendario de expectativas honesto («los dos primeros meses no notarás nada»), antes de la primera revisión mensual.
- **Cuidado:** «Most effective», «See results in 180 days or your money back» y el precio tachado son venta dura, dentro del cuestionario. Pide alergias, enfermedades y medicación sin cuenta. Es medicamento con receta: otro marco legal que el de un complemento.
- **No verificado:** El alta de cuenta y el pago. El resto de caminos (peso, testosterona). El texto del pie del correo opcional.

### Flo Health · Reino Unido · NUEVA
- **URL y fecha:** https://app.flo.health/ · consultada el 29 nov 2026
- **Qué hacen y para quién:** App de ciclo, fertilidad y embarazo. Unos 70 millones de usuarias al mes (dato de Flo de 2025) [R]. El onboarding web es un cuestionario que acaba en cuenta y suscripción.
- **Recorrido (web → cuenta → resultado → plan → recompra):** Recorrido hoy completo hasta el correo: unas 45 pantallas [V].
  1. «What's your age group?». 2. «What can we help you do?» (objetivos, varios).
  3. Felicitación. 4. Permiso para personalizar con tus respuestas («Yes, fine by me» / «No, thanks»). 5. «The survey does not take long».
  6–37. Unas 30 preguntas: regularidad de la regla, vida sexual en las últimas 24 horas, flujo, embarazos, anticonceptivos, enfermedades reproductivas, sueño, salud mental, peso y altura.
  38. Año de nacimiento.
  39–42. Interludio: «The plan tailored to your health goal is almost ready», con dos preguntas ligeras (café, chocolate).
  43. «Privacy first»: cuatro consentimientos.
  45. «Create your Flo account. Save your progress in seconds»: correo, Google o Apple.
  - Correo: pantalla 45. Datos de salud: desde la 6, sin cuenta. El consentimiento para tratar datos de salud llega en la 43, después de haberlos pedido. Pago: tras la cuenta [R].
- **Pantallas clave:**
  - `capturas/f5_flo_primera-pregunta.jpg`: cuatro tarjetas de edad con una planta que crece. Sin texto de venta.
  - `capturas/f5_flo_pregunta-delicada.jpg`: «Have you experienced any of the below in the past 24 hours?» (sexo con o sin protección, masturbación, orgasmo). Hay «Skip» arriba, pero ninguna explicación.
  - `capturas/f5_flo_interludio.jpg`: «The plan… is almost ready» con una ventana que pregunta «Do you drink more than 2 cups of coffee a day?».
  - `capturas/f5_flo_privacidad-tras-preguntas.jpg`: «Privacy first». Cuatro casillas sin marcar; dos señaladas como opcionales (ofertas y socios de marketing, AppsFlyer).
  - `capturas/f5_flo_crea-cuenta.jpg`: «Create your Flo account. Save your progress in seconds.»
- **Cómo enseñan resultados complejos:** En la web no enseñan nada antes de la cuenta. El «plan» se promete, no se muestra [V].
- **Cómo usan la IA:** No vi aviso de IA. El saludo es «Hi, I'm Flo», sin decir qué es Flo [V].
- **Modelo de negocio y precio:** Suscripción prémium. Precio: no verificado. Reseñas hablan de un cuestionario «interminable» que acaba en muro de pago [R].
- **Qué le robamos (2 o 3 ideas para EPI10):**
  1. **Invitación a la cuenta:** el texto «Guarda tu progreso en segundos», con correo, Google o Apple. Es la mejor frase de alta de la familia.
  2. **Camino:** «Skip» y «Prefiero no contestar» en todas las preguntas, y el retroceso siempre visible.
  3. **Cuenta:** las casillas sin premarcar y las opcionales señaladas. Pero colocadas al principio, no al final.
- **Cuidado:** Es el contraejemplo de la familia para EPI10. Recoge datos de salud íntimos de una visitante anónima y pide el consentimiento después. Un jurado de California declaró a Meta responsable por recoger datos de usuarias de Flo (agosto de 2025) y Flo, Google y Flurry acordaron pagar 59,5 millones de dólares [R]. La barra «almost ready» con preguntas de relleno es teatro.
- **No verificado:** El muro de pago y los precios. Qué se envía a terceros durante el cuestionario. El «Anonymous Mode» de la app.

### Curology · EE. UU. · NUEVA
- **URL y fecha:** https://app.curology.com/auth/welcome · consultada el 29 nov 2026
- **Qué hacen y para quién:** Cuidado de la piel con fórmula de prescripción personalizada, por suscripción. «5.5+ million patients served» y «93% report effective**» en la portada del cuestionario [V].
- **Recorrido (web → cuenta → resultado → plan → recompra):** Recorrido hoy hasta el paso 2 [V]:
  0. Bienvenida: «Ready to discover your personalized Rx?», con un profesional con nombre y título (Dr. Whitney Tolpinrud, MD, FAAD).
  1. «STEP 1 · What results matter most?»: objetivos de cara y cuerpo, con foto, varios a la vez.
  2. «STEP 2 · About you»: nombre que prefieres, tramo de edad y casilla «I agree to the Terms of Service, Privacy Policy and Telehealth Consent».
  - Paramos ahí. Correo, fotos y pago: no vistos.
- **Pantallas clave:**
  - `capturas/f5_curology_paso1-objetivos.jpg`: foto de una persona, «What results matter most?» y lista de objetivos con foto real de piel en cada uno.
  - `capturas/f5_curology_paso2-nombre-consentimiento.jpg`: nombre, edad por tramos, el bloque «Why we ask» y la casilla de consentimiento de telemedicina fija abajo.
- **Cómo enseñan resultados complejos:** No visto (detrás del consentimiento).
- **Cómo usan la IA:** No vi IA ni aviso. Lo que se anuncia es «Dermatologist-developed and provider-guided» [V].
- **Modelo de negocio y precio:** Suscripción con envío cada 60 días. Primera caja en oferta a 14,95 $; DayPrime Rx a 29,95 $ [V, portada, 29 nov 2026]. Fórmula a medida a 29,95 $/mes según terceros [R].
- **Qué le robamos (2 o 3 ideas para EPI10):**
  1. **Portada y camino:** el objetivo como primera pregunta, con foto y selección múltiple. Para EPI10, objetivos de bienestar (energía, descanso, digestión), nunca síntomas.
  2. **Camino:** el bloque «Por qué lo preguntamos» debajo de cada pregunta, siempre visible y no escondido tras un enlace.
  3. **Portada:** una persona en la primera pantalla y un profesional con nombre y titulación antes de empezar.
- **Cuidado:** Pide nombre y consentimiento legal en el paso 2: demasiado pronto para una web que solo informa. Fotos de afecciones de la piel como opciones: en EPI10 serían alegación implícita.
- **No verificado:** Todo lo posterior al paso 2: número de pasos, dónde pide el correo, las fotos y el pago.

### Midi Health · EE. UU. · NUEVA
- **URL y fecha:** https://www.joinmidi.com/ y https://app.prod.joinmidi.com/registration/welcome/ · consultadas el 29 nov 2026
- **Qué hacen y para quién:** Clínica virtual de menopausia y salud de la mujer a partir de los 40, cubierta por seguros [V].
- **Recorrido (web → cuenta → resultado → plan → recompra):** «Book a visit» → una sola pregunta, «What brings you to Midi?» → «Create an account» con nombre, apellidos, correo, teléfono, fecha de nacimiento, sexo al nacer y dirección [V]. Un paso antes de la cuenta.
- **Pantallas clave:**
  - `capturas/f5_midi_que-te-trae.jpg`: «What brings you to Midi? Let's get you to the right care.» Cinco o seis tarjetas (menopausia, peso, envejecimiento, infecciones, «General health concern»…); cada una con título y una línea que nombra lo que cubre.
  - `capturas/f5_midi_crea-cuenta.jpg`: el formulario completo de cuenta justo después. Junto a «Sex assigned at birth» hay un icono de información («Why we ask»).
- **Cómo enseñan resultados complejos:** No visto.
- **Cómo usan la IA:** No vi IA en la entrada.
- **Modelo de negocio y precio:** Visitas cubiertas por seguro o de pago: 250 $ la primera (30 minutos) y 150 $ las siguientes (15 minutos) [V, página de precios, 29 nov 2026]. Vende complementos propios, hoy con «up to 50% off» en la portada [V].
- **Qué le robamos (2 o 3 ideas para EPI10):**
  1. **Portada:** la tarjeta de camino con título y una línea que lista lo que entra, más la tarjeta «otra cosa» para quien no se ve en ninguna.
  2. **Portada:** el subtítulo que explica para qué sirve elegir: «Let's get you to the right care».
- **Cuidado:** Es el otro extremo: una pregunta y, enseguida, todos los datos personales. Y vende complementos con descuento junto a la consulta médica. No sirve como modelo de «informar».
- **No verificado:** El interior de la cuenta y el cuestionario clínico.

### ChatGPT Health (OpenAI) · EE. UU. · NUEVA
- **URL y fecha:** https://openai.com/index/introducing-chatgpt-health/ y https://openai.com/index/health-in-chatgpt/ · consultadas el 29 nov 2026
- **Qué hacen y para quién:** Espacio de salud dentro de ChatGPT. Anunciado el 7 de enero de 2026 con lista de espera; desde el 23 de julio de 2026, para usuarios de EE. UU. mayores de 18 con sesión iniciada, en web e iOS [V]. Según OpenAI, más de 300 millones de personas preguntan por salud cada semana [V].
- **Recorrido (web → cuenta → resultado → plan → recompra):** Exige cuenta desde el principio. Entras en «Health» → «Get started» → conectas tus datos → revisas enfermedades y medicación → preguntas [V]. Cuando una respuesta va a usar tus datos, pide permiso: «una vez» o «siempre» [V].
- **Pantallas clave:**
  - `capturas/f5_chatgpt-health_aviso.jpg`: el texto oficial: «Health is designed to support, not replace, medical care. It is not intended for diagnosis or treatment», el espacio separado y la exclusión del Espacio Económico Europeo, Suiza y el Reino Unido.
- **Cómo enseñan resultados complejos:** Compara analíticas nuevas con anteriores y resume cambios desde la última cita [V]. La barra lateral de Health muestra datos recientes, tendencias y preguntas sugeridas [V]. No vi la interfaz.
- **Cómo usan la IA:** Todo es IA y se sabe. Aviso: «can still make mistakes and does not replace the care and judgment of qualified medical professionals» [V]. Espacio separado, con memoria y archivos aparte; las conversaciones de Health no entrenan los modelos [V]. Más de 260 médicos de 60 países colaboraron [V].
- **Modelo de negocio y precio:** Incluido en los planes Free, Go, Plus y Pro [V]. Sin precio propio.
- **Qué le robamos (2 o 3 ideas para EPI10):**
  1. **Cuenta y gemelo:** el «espacio de salud separado»: lo de salud vive en una zona distinta, con reglas propias y explicadas en una frase.
  2. **Mi plan / gemelo:** el permiso por uso («usar mis datos esta vez / siempre») cada vez que el asistente vaya a tirar de la genética o de los hábitos.
  3. **Orientación e informe:** el encargo declarado: «para entender y preparar la conversación con tu profesional». En EPI10, con el farmacéutico.
- **Cuidado:** No está disponible en la UE. Un estudio en Nature Medicine (febrero de 2026) halló que infravaloró alrededor de la mitad de las urgencias en 60 casos simulados; OpenAI respondió que el estudio no refleja el uso real [R]. Conclusión para EPI10: el asistente no valora síntomas.
- **No verificado:** La interfaz real y la primera pantalla (está detrás del inicio de sesión y fuera de la UE).

### Microsoft Copilot Health · EE. UU. · NUEVA
- **URL y fecha:** https://microsoft.ai/news/introducing-copilot-health/ y https://support.microsoft.com/microsoft-copilot/copilot-health · consultadas el 29 nov 2026
- **Qué hacen y para quién:** Espacio de salud dentro de Copilot, anunciado el 12 de marzo de 2026 [V]. Vista previa solo para suscriptores de Microsoft 365 mayores de 18 en EE. UU. [V]. Hoy está **en pausa**: «Copilot Health will be temporarily unavailable» (página de soporte, octubre de 2026) [V].
- **Recorrido (web → cuenta → resultado → plan → recompra):** Con cuenta de Microsoft. Creas un «Health Profile» hablando con el asistente; puedes conectar dispositivos (más de 50) e historia clínica (más de 50.000 centros de EE. UU., vía HealthEx) [V]. El perfil se edita y se borra conversando; hay un «Delete my health data» [V].
- **Pantallas clave:**
  - `capturas/f5_copilot-health_aviso.jpg`: página de soporte. Caja «Important» con la pausa y el aviso: «not intended to diagnose or treat medical conditions and it's not a substitute for professional medical advice».
- **Cómo enseñan resultados complejos:** Respuestas con citas y enlaces a la fuente, y tarjetas de respuesta escritas por Harvard Health junto al texto generado [V].
- **Cómo usan la IA:** Espacio separado del resto de Copilot; no entrena modelos, no se usa en publicidad ni se vende a aseguradoras o empleadores [V]. Panel externo de más de 230 médicos de 24 países [V]. Lo definen como «a direct-to-consumer wellness product» [V].
- **Modelo de negocio y precio:** Dentro de la suscripción a Microsoft 365. Sin precio propio [V].
- **Qué le robamos (2 o 3 ideas para EPI10):**
  1. **Camino e informe:** la tarjeta de respuesta escrita por un experto junto a la respuesta de la IA. En EPI10: pieza fija firmada por el equipo científico + frase generada.
  2. **Cuenta:** el botón «Borrar mis datos de salud» y la lista de lo que no se hace con ellos (no publicidad, no venta, no entrenamiento).
  3. **Camino:** cada afirmación con su fuente enlazada.
- **Cuidado:** Pausado a los siete meses: los grandes también rectifican. Solo EE. UU. La etiqueta «bienestar» no evita el RGPD: en la UE es dato de salud igualmente.
- **No verificado:** La interfaz y la primera pantalla. El motivo y la duración de la pausa.

### Amazon Health AI (One Medical) · EE. UU. · NUEVA
- **URL y fecha:** https://www.aboutamazon.com/news/retail/one-medical-ai-health-assistant y https://health.amazon.com/health-ai · consultadas el 29 nov 2026
- **Qué hacen y para quién:** Asistente de salud con agentes. En la app de One Medical desde el 21 de enero de 2026 [V]. El 10 de marzo de 2026 se abrió a la web y la app de Amazon, sin exigir Prime ni One Medical [V, TechCrunch].
- **Recorrido (web → cuenta → resultado → plan → recompra):** Cuenta primero: la URL del asistente lleva al inicio de sesión de Amazon [V]. Responde preguntas generales sin acceder a tu historia; con permiso, la usa [V]. Si hace falta juicio clínico, pasa a un profesional por mensaje, vídeo o cita [V]. Renueva recetas en Amazon Pharmacy [V]: el recorrido acaba en compra.
- **Pantallas clave:**
  - `capturas/f5_amazon-health-ai_muro-cuenta.jpg`: lo único que ve un anónimo: «Sign in or create account».
- **Cómo enseñan resultados complejos:** Explica analíticas a la luz de tu historia [V]. No vi pantallas.
- **Cómo usan la IA:** Se presenta como «AI-powered health assistant», «designed to complement—not replace» la relación con tu médico [V]. Las conversaciones no se añaden solas a la historia clínica [V]. En la app se puede no usar: «tap Home» [V].
- **Modelo de negocio y precio:** One Medical: 9 $/mes o 99 $/año con Prime [V]. Hasta cinco consultas gratis por mensaje para socios Prime [V, TechCrunch]. Consulta suelta: 29 $ [R].
- **Qué le robamos (2 o 3 ideas para EPI10):**
  1. **Orientación:** el traspaso a una persona cuando hace falta criterio, con el canal dicho (mensaje, llamada, cita). En EPI10: farmacéutico o nutricionista.
  2. **Mi plan / gemelo:** «lo que hablas con el asistente no entra solo en tu ficha»: el usuario decide qué se guarda.
  3. **Portada del portal:** poder apartar el asistente y usar el portal clásico.
- **Cuidado:** El asistente y la tienda son del mismo dueño: informa y vende a la vez. Entrena con «patrones abstraídos» de las conversaciones [V, TechCrunch]. Sin nada anónimo: no sirve para la web pública de EPI10.
- **No verificado:** La interfaz. El precio de 29 $ por consulta.

### Cleveland Clinic · Health Library · EE. UU. · NUEVA
- **URL y fecha:** https://my.clevelandclinic.org/health y https://my.clevelandclinic.org/health/symptoms/21206-fatigue · consultadas el 29 nov 2026
- **Qué hacen y para quién:** Hospital académico sin ánimo de lucro con una biblioteca pública de salud. Es el modelo de «informar sin vender» de la familia.
- **Recorrido (web → cuenta → resultado → plan → recompra):** No hay cuenta ni cuestionario. Entras por buscador, por letra o por siete categorías (cuerpo, enfermedades, tratamientos, procedimientos, fármacos y complementos, pruebas, síntomas) [V]. Cada artículo acaba en «When To Call the Doctor» y en «Find a Primary Care Provider» [V].
- **Pantallas clave:**
  - `capturas/f5_cleveland_articulo-revisado.jpg`: artículo «Fatigue». Sello verde «Medically Reviewed. Last updated on 04/13/2023», resumen de cuatro líneas e índice fijo: Overview · Possible Causes · Care and Treatment · When To Call the Doctor. Los huecos de publicidad van rotulados «ADVERTISEMENT».
- **Cómo enseñan resultados complejos:** Subtítulos en forma de pregunta («What is fatigue?», «How can I ease or relieve fatigue at home?») [V]. Cuatro secciones siempre iguales [V]. Seis referencias con fecha de consulta al pie [V].
- **Cómo usan la IA:** No vi asistente ni resumen de IA en la biblioteca [V].
- **Modelo de negocio y precio:** Gratis. Capta pacientes para el hospital y lleva publicidad, con aviso: «Advertising on our site helps support our mission. We do not endorse non-Cleveland Clinic products or services» [V].
- **Qué le robamos (2 o 3 ideas para EPI10):**
  1. **Camino (piezas de contenido):** la ficha con sello «Revisado por… · Actualizado el…» arriba y cuatro secciones fijas. La última, siempre «Cuándo hablar con un profesional».
  2. **Camino:** los títulos escritos como la pregunta del visitante. Sirven de catálogo de piezas «Lego» y de SEO.
  3. **Pie de la web:** una línea de política editorial: quién escribe, quién revisa, qué no se recomienda.
- **Cuidado:** El artículo visto lleva más de tres años sin actualizar y no nombra al revisor. Los huecos de publicidad restan confianza. EPI10 debe poner nombre y número de colegiado, y no llevar anuncios.
- **No verificado:** La política editorial completa. Si tienen asistente de IA en otra parte del sitio.

### Hims & Hers · EE. UU. · V1 AMPLIADA
- **URL y fecha:** https://www.hims.com/ (bloqueada) y https://news.hims.com/newsroom/hims-hers-doctor-led-ai-native-care-experience · consultadas el 29 nov 2026
- **Qué hacen y para quién:** Telemedicina por suscripción. La v1 cubrió la baja y la demanda de la FTC. Aquí se pedía el flujo de entrada.
- **Recorrido (web → cuenta → resultado → plan → recompra):** El flujo de entrada no se pudo recorrer: hims.com y forhers.com devuelven 403 con la verificación de Cloudflare [V]. Lo nuevo de 2026, de su sala de prensa: el 6 de agosto presentaron la app de Hers «AI-native», que une en una sola conversación al profesional, al equipo de cuidados y a la IA; primero para clientas de pérdida de peso [V].
- **Pantallas clave:** Ninguna: la web no carga para el navegador automático.
- **Cómo enseñan resultados complejos:** No visto.
- **Cómo usan la IA:** Regla declarada: «The AI informs. The clinician decides. Always.» [V]. La IA sigue protocolos clínicos y llama al profesional cuando hace falta juicio [V]. Memoria solo si aceptas: «If they opt in, the platform retains their goals, medications, and exact place in their care journey» [V]. La nota no dice cómo se rotulan los mensajes de la IA [V].
- **Modelo de negocio y precio:** Suscripción. Sin cifras nuevas vistas hoy.
- **Qué le robamos (2 o 3 ideas para EPI10):**
  1. **Orientación y revisión mensual:** la frase de reparto de papeles, adaptada: «La IA informa. Tu profesional decide. Siempre.»
  2. **Mi plan / gemelo:** la memoria con permiso expreso: objetivos, fórmulas y «en qué punto estás».
  3. **Revisión/recompra:** un solo hilo con el profesional, el equipo y el asistente, en vez de tres buzones.
- **Cuidado:** Demandada por la FTC en julio de 2026 por la baja (ya en la v1). Venden medicamentos. «First-of-its-kind» es reclamo de nota de prensa.
- **No verificado:** Todo el flujo de entrada: primera pantalla, número de pasos y dónde piden el correo.

---

## Comparativa de entradas

| Referencia | Tipo de primera pantalla | Pasos antes de la cuenta | Dónde pide el correo | Aviso de IA (sí/no y texto) | Datos de salud sin cuenta |
|---|---|---|---|---|---|
| NHS 111 online | Opciones: «I want to get:» + 5 botones [V] | No hay cuenta. 33 pantallas hasta el resultado [V] | No lo pidió en 35 pantallas; nombre en la 35, para la llamada [V] | No hay IA generativa [I]. «You will not get a diagnosis»; «Class 1 medical device» [V] | Sí: edad, sexo, síntomas, embarazo, ánimo [V] |
| Buoy Health | Opciones dentro de un chat: «¿para ti o para otra persona?» [V] | Sin cuenta en 8 pantallas; final no visto [V] | No visto | Sí: «Buoy AI symptom checker… our AI technology will help determine a preliminary diagnosis» + «not a substitute for professional medical advice» [V] | Sí: sexo, edad, síntomas [V] |
| Numan | Opciones: 6 tarjetas con foto [V] | 14 o más (cuenta tras el precio [I]) | Pantalla 11, opcional, con «Skip» [V] | No hay IA visible. «Our clinicians review every case» [V] | Sí: alergias, enfermedades, medicación [V] |
| Flo Health | Opciones: tramo de edad en 4 tarjetas [V] | Unos 44 [V] | Pantalla 45: «Create your Flo account. Save your progress in seconds» [V] | No. «Hi, I'm Flo», sin decir qué es [V] | Sí, muchos e íntimos; el consentimiento llega en la 43 [V] |
| Curology | Bienvenida y luego opciones múltiples con foto [V] | No visto (paramos en el paso 2) | No visto | No hay IA visible [V] | Objetivos de piel; nombre y consentimiento en el paso 2 [V] |
| Midi Health | Opciones: «What brings you to Midi?», 5 o 6 tarjetas [V] | 1 [V] | Pantalla 2, con teléfono y dirección [V] | No | No: una sola elección de motivo [V] |
| ChatGPT Health | Pregunta abierta (chat) con preguntas sugeridas [V, texto oficial] | 0: cuenta primero [V] | Antes de entrar | Sí: «not intended for diagnosis or treatment»; «can still make mistakes» [V] | No sin cuenta |
| Copilot Health (en pausa) | Pregunta abierta (chat) [V, texto oficial] | 0: cuenta y suscripción primero [V] | Antes de entrar | Sí: «not intended to diagnose or treat medical conditions… not a substitute for professional medical advice» [V] | No sin cuenta |
| Amazon Health AI | Pregunta abierta (chat): «Explain my diagnosis» en su imagen oficial [V] | 0: inicio de sesión de Amazon [V] | Antes de entrar | Sí: «AI-powered health assistant… designed to complement—not replace» [V] | No sin cuenta |
| Cleveland Clinic | Buscador + índice por letra y categorías [V] | No hay cuenta | Nunca | No hay IA [V] | No pide ninguno [V] |
| Hims & Hers | No visto (bloqueada) | No visto | No visto | «The AI informs. The clinician decides. Always.» (nota de prensa) [V] | No visto |

Lectura rápida:
- **Nadie hace lo que quiere EPI10.** Los anónimos (NHS, Buoy, Numan, Flo) piden datos de salud sin cuenta. Los de IA (OpenAI, Microsoft, Amazon) no dejan entrar sin cuenta. El único que informa sin pedir nada (Cleveland Clinic) no guía.
- **La primera pantalla, cuando hay camino, son opciones cerradas.** La pregunta abierta solo aparece en los chats con cuenta.
- **No encontré ninguna web de salud que monte la página con IA según lo que elige el visitante** [R, una búsqueda]. Lo más cercano son demos y portales con sesión iniciada.

## Patrones de la familia

No están entre los 25 de la v1.

1. **La puerta «Quiero…».** La primera pantalla clasifica la intención, no a la persona: de cuatro a seis opciones en primera persona, cada una con una línea de qué incluye, y una «otra cosa». NHS 111 («I want to get:»), Midi («What brings you to Midi?»), Numan, Curology.
2. **El filtro de urgencias y de alcance va antes de la primera pregunta.** NHS 111 pone la pantalla roja del 999 y un solo botón, «I have none of these». Buoy fija arriba «call 911». Los asistentes de 2026 lo dicen en la primera frase: «not intended for diagnosis or treatment».
3. **El contrato de expectativas: «qué pasará ahora».** Una pantalla que dice qué vas a recibir y qué no, antes del cuestionario. NHS 111 («You will not get a diagnosis»), Numan («The really important bit»), Flo («The survey does not take long»).
4. **El resultado es un siguiente paso con persona y plazo, y hay salida digna para el «no».** NHS 111: «a nurse will call within 2 hours». Numan: «No suitable treatment… seek advice from your usual GP», con «Review your answers». Amazon y Hims: traspaso al profesional cuando hace falta juicio.
5. **«No tendrás que empezar de nuevo» es el argumento de la cuenta.** Flo: «Save your progress in seconds». NHS 111: la enfermera «will know what you've answered so far». Numan separa el correo (opcional, con «Skip») de la cuenta.
6. **El espacio de salud separado, con permiso por uso.** En 2026 los tres grandes coinciden: zona aparte, datos que no entrenan modelos, permiso cada vez que se usan, panel de médicos con cifra (260 OpenAI, 230 Microsoft) y lanzamiento fuera de la UE o solo en EE. UU.

## Las 5 ideas más robables de la familia

Ordenadas por impacto para EPI10.

1. **Portada: la puerta «Quiero…» con cuatro o cinco caminos en primera persona** (NHS 111 + Midi). Opciones cerradas, una línea de qué incluye cada una y una «otra cosa». Resuelve la primera pantalla, da la analítica de caminos desde el primer clic y no pide ningún dato.
2. **Camino: una pantalla «Qué pasará ahora» antes de empezar** (NHS 111). Tres frases: qué vas a ver, que te guía una IA, y que no es diagnóstico ni consejo médico; si es urgente, 112 o tu médico. Cubre a la vez el Reglamento de IA y el límite sanitario.
3. **Invitación a la cuenta: «Guarda tu camino en segundos»** (Flo, pero al revés que Flo). La cuenta se pide para no empezar de nuevo y para que el farmacéutico vea lo elegido. Los datos de salud y su consentimiento, casilla a casilla y sin premarcar, llegan después de la cuenta, nunca antes. El correo puede ser un paso opcional con «Saltar» (Numan).
4. **Orientación y farmacia: el siguiente paso con persona y plazo, y el «esto no es para ti» digno** (NHS 111 + Numan). El camino acaba en «habla con tu farmacéutico» o en «consulta antes con tu médico» (embarazo, menores, medicación), con «revisa tus respuestas».
5. **Piezas de contenido: la ficha firmada y el reparto de papeles** (Cleveland Clinic + Copilot + Hims). Cada pieza «Lego» lleva «Revisado por… · Actualizado el…», el título es la pregunta del visitante y termina en «Cuándo hablar con un profesional». La frase generada por IA va junto a la pieza fija firmada. Lema: «La IA informa. Tu profesional decide.»

## No se pudo verificar

- **Hims & Hers:** el flujo de entrada (Cloudflare, 403, en hims.com y forhers.com).
- **Ubie** (Japón): «Sorry, our service is currently not available in your region» desde nuestra red. Lo que hay es de terceros: más de 50 médicos supervisan el algoritmo [R].
- **Mayo Clinic** (comprobador de síntomas): «Access Denied» (403).
- **K Health:** su web ya no ofrece el comprobador al público. La portada vende «PatientGPT» a sistemas de salud («Request Access») [V]. Descartada.
- **Kry/Livi:** Livi pasó a llamarse Kry en el Reino Unido [V]. La portada es corporativa y sin flujo guiado. Descartada.
- **Wysa:** la web es ahora para empresas, aseguradoras y sanidad («Completely anonymous. No stigma», «Book Demo») [V]. El chat está en la app. Descartada.
- **Calm:** muro anti-robots. **Headspace:** portada de oferta (50 %) con una sección «AI guidance», no recorrida. **Manual:** la portada es catálogo y no encontré el cuestionario.
- **Doctolib:** asistente de IA para pacientes en despliegue limitado en Francia y, según terceros, para todos en 2027 [R]. Sin fuente primaria vista.
- **Anthropic (Claude for Healthcare)**, enero de 2026: orientado a empresas; conexión con historiales en beta para suscriptores de EE. UU. [R]. Sin fuente primaria vista.
- **Maven Clinic:** no revisada. Persona, Zoe y Ada ya están en la investigación anterior y no se repiten.
- **Finales de flujo:** el resultado de Buoy; todo Curology después del paso 2; el pago y la cuenta de Numan; el muro de pago de Flo.
- **Interfaces de ChatGPT Health, Copilot Health y Amazon Health AI:** detrás de cuenta y fuera de la UE. Solo se leyeron textos oficiales.
- **Webs de salud montadas con IA en cada visita:** una sola búsqueda, sin casos. No es prueba de que no existan.

## Fuentes

https://111.nhs.uk/
https://111.nhs.uk/help/terms
https://www.nhs.uk/nhs-services/urgent-and-emergency-care-services/when-to-use-111/how-nhs-111-online-works
https://www.england.nhs.uk/statistics/statistical-work-areas/iucadc-new-from-april-2021/111-online-statistics/
https://www.england.nhs.uk/statistics/wp-content/uploads/sites/2/2025/05/111-online-flow-diagram-2024-25.pdf
https://www.england.nhs.uk/2026/07/nhs-accelerates-artificial-intelligence-rollout-to-cut-waiting-times-and-improve-care-for-millions/
https://www.buoyhealth.com/
https://www.buoyhealth.com/symptom-checker
https://www.buoyhealth.com/how-it-works
https://www.buoyhealth.com/editorial-standards
https://www.numan.com/
https://www.numan.com/subscribe
https://www.numan.com/subscribe/hair-loss
https://www.numan.com/consultations/one-off-doctors-consultation
https://app.flo.health/
https://techcrunch.com/2025/08/05/jury-rules-meta-violated-california-privacy-laws-by-collecting-menstrual-health-data-from-flo
https://www.labaton.com/cases/frasco-v-flo-health-inc
https://curology.com/
https://app.curology.com/auth/welcome
https://support.curology.com/article/58-price
https://www.joinmidi.com/
https://www.joinmidi.com/pricing-insurance
https://app.prod.joinmidi.com/registration/welcome/
https://openai.com/index/introducing-chatgpt-health/
https://openai.com/index/health-in-chatgpt/
https://www.mountsinai.org/about/newsroom/2026/research-identifies-blind-spots-in-ai-medical-triage
https://www.nbcnews.com/health/health-news/chatgpt-health-under-triaged-half-medical-emergencies-rcna261409
https://microsoft.ai/news/introducing-copilot-health/
https://support.microsoft.com/microsoft-copilot/copilot-health
https://www.aboutamazon.com/news/retail/one-medical-ai-health-assistant
https://health.amazon.com/health-ai
https://techcrunch.com/2026/03/10/amazon-launches-its-healthcare-ai-assistant-on-its-website-and-app/
https://my.clevelandclinic.org/health
https://my.clevelandclinic.org/health/symptoms
https://my.clevelandclinic.org/health/symptoms/21206-fatigue
https://news.hims.com/newsroom/hims-hers-doctor-led-ai-native-care-experience
https://khealth.com/
https://www.kry.co.uk/
https://www.wysa.com/
https://ubiehealth.com/
https://www.nbcnews.com/tech/tech-news/anthropic-health-care-rcna252872
https://www.vintasoftware.com/blog/medplum-ai-concierge
