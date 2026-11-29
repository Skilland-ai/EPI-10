# Referencias de primera línea · v2

29 de noviembre de 2026 · Skilland para EPI10 Salud · documento interno, tercer ingrediente de la propuesta de la fase 2

Amplía `04_outputs/fase-2/02_investigacion-apps/investigacion_apps_v1.md` (17 nov). No la repite: la v1 sigue valiendo para sus 25 patrones del portal y del informe. Aquí va lo que faltaba: la web de entrada, la farmacia, el gemelo digital, la ficha de fórmula y la IA dentro del portal.

**Cómo leerlo.** Las secciones 1 y 2 bastan para decidir. La 3 es el índice de las 77 fichas, por familia. El detalle de cada ficha (recorrido, pantallas, precio, IA, fuentes) está en `fichas/`. La lista corta para la propuesta está aparte, en `ideas_para_la_propuesta.md`.

**Marcas de solidez** (las mismas de la v1). **[V]** visto hoy en la fuente o en una captura propia. **[R]** leído solo en un buscador o en un tercero. **[I]** inferencia nuestra.

**Qué hay.**

| | |
|---|---|
| Referencias nuevas | **66** (el encargo pedía al menos 25) |
| Referencias de la v1 ampliadas | **11**: Function, Superpower, Neko, GlycanAge, 23andMe, Ritual, Thorne, Hims & Hers, Oura, WHOOP e InsideTracker |
| Capturas | **164**, en `capturas/`, con índice en `capturas/INDICE.md`. Casi todas de navegador; unas diez son imágenes oficiales de la marca o páginas de un informe de muestra, y su ficha lo dice |
| Fichas completas | siete ficheros en `fichas/`, uno por familia |
| Fecha de consulta | todo, el 29 nov 2026. Muchos precios son de Black Friday: van marcados |

---

## 1. Resumen en una página

**La conclusión.** Nadie en el mundo hace lo que EPI10 quiere hacer, entero. Pero cada trozo lo hace muy bien alguien, y se puede copiar.

- **La web guiada, anónima y que no vende no existe en salud.** Las webs que guían sin cuenta (NHS 111, Buoy, Numan, Flo) piden datos de salud a un visitante anónimo. Los asistentes de IA de 2026 (OpenAI, Microsoft, Amazon) exigen cuenta y no operan en la UE. La única que informa sin pedir nada (Cleveland Clinic) no guía [V]. La forma se copia de fuera de la salud: GOV.UK, Duolingo y Polestar.
- **El circuito farmacia → cuenta → farmacia sí existe, y en España.** ISDIN une cada envase con una cuenta mediante un QR de un solo uso dentro de la caja, y desde marzo de 2026 la farmacia escanea el QR del cliente [V]. Welleo (Bizkaia) hace el test en el mostrador, da el resultado en una app y vende suplementos propios [V]. Es la respuesta a la pregunta que la estrategia v2 dejó abierta: cómo sabemos que alguien compró.
- **«Gemelo digital» es una palabra en retirada.** Q Bio, que la lanzó en clínica, la ha quitado. Solo Superpower y Twin Health la usan ante el cliente, y los dos la definen en una frase [V]. Quien le da contenido no dibuja un muñeco: enseña un «¿qué pasa si…?» (Twin Health, Empirical).
- **La IA ya está dentro de todos los portales, y la queja es siempre la misma:** que no se puede apagar. Google Health, WHOOP y Stelo la reciben [V]. Los que mejor salen dan mandos, ponen el aviso pegado a la caja de escribir y hacen que una persona firme.
- **La ficha de fórmula con rigor ya tiene molde.** Nutri&Co, Ritual, Momentous y Welleo enseñan cada activo con forma, origen y análisis del lote. Examine pone grado a la evidencia y admite «aquí no hay buena evidencia» [V].
- **La estética «futurista y humana» que pide Tomás está en dos sitios:** el bloque azul de Lucis (una persona de perfil y tarjetas de cristal con el dato) y la portada de Aeon (silueta neutra con tarjetas unidas por líneas). Capturas: `f1_lucis_baseline-persona.jpg` y `f1_aeon_portada-figura.jpg`.

**Cinco hallazgos de negocio que no son ideas de diseño.**

1. **Welleo es competencia directa en el mostrador español.** Su web dice «+500» puntos en Europa; El Correo, citado por SPRI, habla de más de 700 farmacias en España. Las cifras no coinciden y no sabemos si está en Canarias [V/R].
2. **Fagron NutriGen (Terrassa) es el espejo de EPI10 en el canal profesional.** Test nutrigenético que solo vende el profesional y que acaba en una propuesta de suplementación «based on a magistral formulation» [V].
3. **ADNTRO (España) acepta ficheros de TellmeGen.** Una clienta de EPI10 puede subir allí su ADN y recibir cientos de informes. EPI10 no puede competir en cantidad: compite en plan y en revisión [V].
4. **El sector sigue siendo frágil.** Melio cerró en marzo de 2024. Aware entró en insolvencia tras un piloto en dos tiendas de la droguería dm. Thorne retiró sus tests en casa en marzo de 2026. Microsoft pausó Copilot Health a los siete meses. Farmapremium anuncia un traspaso de gestión [V/R].
5. **No encontramos ningún test nutrigenético vendido hoy en el mostrador de farmacias españolas con activación en línea.** Puede ser un hueco o una señal. Tampoco vimos a nadie con un QR de expositor que lleve el código de la farmacia hasta la cuenta: esa idea es nuestra [I].

**Tres avisos.**

- **Casi todo lo vistoso choca con «informar, no vende» o con las alegaciones.** Precios tachados, garantías de resultado, «revertir», «diagnóstico», edad biológica. Van marcados en `ideas_para_la_propuesta.md` §4.
- **No hemos entrado en ninguna cuenta.** Las pantallas de detrás del registro salen de material público de cada marca. Es su mejor cara, no su uso real.
- **Las cifras son casi todas de parte.** Miembros, reseñas, porcentajes de mejora. Las citamos con su fuente y sin darlas por buenas.

---

## 2. Las 10 ideas más robables, por impacto para EPI10

El orden es por lo que desbloquean. Las tres primeras resuelven decisiones abiertas de la estrategia v2.

### 1. Dos códigos y un campo: el circuito de la farmacia, cerrado

- **Qué es.** Un QR de un solo uso **dentro** del kit, que activa la cuenta. Otro dentro de cada bote, que confirma la compra y pone en marcha el reloj de la revisión. En la cuenta, «Mi farmacia» como campo y «Mi código» como QR que el farmacéutico escanea.
- **Quién.** ISDIN (QR en la solapa interior, «una única vez»; tarjeta FARMACIA IS IN: «la farmacia deberá escanear dicho código QR para vincular la transacción»; «Bonus Recompra» a 180 días) [V]. MyHealthChecked en Boots y cerascreen (código del kit) [V]. Welleo (el farmacéutico escanea el QR de la app) [V]. Apoteca Natura y Farmapremium («Mi farmacia», «farmacia de referencia») [V].
- **Por qué va la primera.** La estrategia v2 dice que la métrica de recompra «deja de poder medirse» con el canal farmacia. Esto la devuelve sin tocar el programa de gestión de ninguna farmacia.
- **Para EPI10.** Febrero: el QR del kit y «Mi farmacia». Después: el QR del bote y «Mi código». Depende de que EPI10 pueda imprimir códigos únicos en el envase [?].
- **Cuidado.** En ISDIN el escaneo abre un programa de puntos. En EPI10 debe abrir la revisión, no un catálogo.
- **Capturas:** `f4_isdin_mas-valor.jpg`, `f4_myhealthchecked_activar.jpg`, `f3_welleo_app-farmacia-y-datos.jpg`, `f4_apotecanatura_app.jpg`.

### 2. La portada es una pregunta: «Quiero…», con tarjetas y una caja con ejemplo

- **Qué es.** La primera pantalla clasifica la intención, no a la persona. De cuatro a seis tarjetas en primera persona, cada una con una línea de qué incluye, una «otra cosa» y, al lado, una caja de texto con un ejemplo humano ya escrito.
- **Quién.** NHS 111 («I want to get:») y Midi («What brings you to Midi?») [V]. Lucis (seis tarjetas «What's yours?» con foto) y Mito (caja con ejemplos que rotan) [V]. Nourished (dos puertas: «guíame» o «déjame explorar») [V]. Perplexity (tarjetas junto a la caja) [V].
- **Por qué.** Resuelve a la vez «elige tu camino», «guiada por IA» y la analítica: cada clic ya es un dato, sin pedir ninguno.
- **Para EPI10.** Es la portada de la maqueta, afinada: los motivos en primera persona y los ejemplos de la caja sobre hábitos, nunca sobre enfermedad.
- **Capturas:** `f5_nhs111_primera-pregunta.jpg`, `f5_midi_que-te-trae.jpg`, `f1_lucis_elige-motivo.jpg`, `f1_mito_portada-pregunta.jpg`.

### 3. El camino vive en la dirección web, y el resultado se llama «Información basada en tus respuestas»

- **Qué es.** Cada elección añade un tramo a la URL. Arriba, «Tus respuestas», con «Cambiar» en cada una y «Empezar de nuevo». El final no se titula «tu plan» ni «tu resultado».
- **Quién.** GOV.UK (`/y/usa/no/tourism`; una ruta incompleta enseña la pregunta que falta, no un error) [V]. Polestar (estado codificado en `?state=…` y barra fija de resumen) [V]. Duolingo (un paso, una dirección) [V]. Buoy (cada respuesta queda escrita arriba con «Editar») [V].
- **Por qué.** Un camino con dirección se comparte por WhatsApp, se imprime en el QR de un expositor y se mide con analítica corriente, sin cuenta ni cookies. Y el título es la fórmula exacta de «informar, no vender».
- **Para EPI10.** La maqueta ya lo hace (`?camino=preocupa.area-descanso`). Falta «Tus respuestas → Cambiar» y el título.
- **Cuidado.** Nada de salud legible en la URL. Para eso, el estado codificado de Polestar.
- **Capturas:** `f6_govuk_resultado-ruta.jpg`, `f6_govuk_ruta-incompleta.jpg`, `f6_polestar_configurador.jpg`.

### 4. Un informe de ejemplo abierto y «tu año, mes a mes», con una persona con nombre

- **Qué es.** Dos piezas que sustituyen a la tabla de precios. Un informe de muestra navegable, sin registro. Y una línea de tiempo del año de un cliente inventado: mes 1, 2, 4… con lo que pasa en cada uno.
- **Quién.** Thriva («Sam, 48» y un informe completo público) [V]. TruDiagnostic (tres PDF rotulados «datos ilustrativos»), Nucleus (catálogo público de fichas), ADNTRO («Ver ejemplo real», pero pide correo) [V]. Dassault («Emma», un personaje con nombre) y Biograph («Welcome back, John») [V].
- **Por qué.** Es la pieza que mejor cumple «informa, no vende»: enseña el test, el informe, el plan, la farmacia y las revisiones sin un solo precio.
- **Para EPI10.** «Lucía, 47»: su informe de ejemplo y su año. Resuelve también «una persona en portada».
- **Capturas:** `f1_thriva_ano-ejemplo.jpg`, `f1_thriva_informe-muestra.jpg`, `f2_trudiagnostic_informe.jpg`, `f2_dassault_emma.jpg`.

### 5. La ficha de fórmula en seis bloques, que acaba en «encuentra tu farmacia»

- **Qué es.** (1) Función, con un titular humano y debajo la declaración autorizada literal. (2) Cómo tomarla. (3) Cada activo con dosis, % VRN, forma y origen. (4) Etiqueta completa y advertencias. (5) Análisis del lote. (6) Referencias, con grado de evidencia. Sin carrito.
- **Quién.** Nutri&Co (proveedor, mapa y PDF de análisis; mosaico de «Contribue à…»; «disponible en farmacia») [V]. Ritual (tarjeta de ingrediente con origen; página de estudios con estado) [V]. Momentous (análisis por lote; registro de cambios de fórmula) [V]. Welleo y Heights (titular humano sobre frase reglada) [V]. Examine (número de estudios, grado A–D, «escrito por, revisado por, actualizado el») [V].
- **Por qué.** Tomás pidió «ficha técnica, principios activos e investigaciones» en cada suplemento. Este es el molde, y es el contenido principal de una web que informa.
- **Cuidado.** Las tres europeas se salen de la raya en algún titular. Nadie cita a la EFSA junto a cada frase. Revisión jurídica antes de publicar.
- **Capturas:** `f3_nutriandco_composicion-origen-analisis.jpg`, `f3_nutriandco_declaraciones-y-tabla.jpg`, `f3_ritual_ingredientes-trazables.jpg`, `f3_momentous_coa-lotes.jpg`, `f3_examine_magnesio-cabecera.jpg`.

### 6. «Guarda tu camino», al final, con un motivo honesto. Y los datos de salud, después

- **Qué es.** Primero se deja recorrer. La cuenta se ofrece al final, con una razón concreta: no empezar de nuevo. El correo es un paso opcional con «Saltar». Los datos de salud y su consentimiento, casilla a casilla, llegan después de la cuenta.
- **Quién.** Duolingo (ocho pasos sin cuenta) [V]. Flo («Save your progress in seconds»; pero pide el consentimiento en la pantalla 43, tras unas 30 preguntas íntimas: es el contraejemplo) [V]. Numan (correo opcional con «Skip») [V]. Perplexity (el enlace anónimo dura 14 días, según su ayuda) [V]. Prose («Guardar y salir», «Retoma aquí») [V]. NHS 111 («no tendrás que empezar de nuevo») [V].
- **Por qué.** Es la única salida de la web. Apoya la decisión 2 del informe de la fase 2 y fija el orden que protege a EPI10 con el RGPD.
- **Para EPI10.** «Tu camino se guarda 14 días en este enlace. Crea tu cuenta para conservarlo y para que tu farmacéutico lo vea».
- **Capturas:** `f5_flo_crea-cuenta.jpg`, `f5_numan_correo-opcional.jpg`, `f5_flo_privacidad-tras-preguntas.jpg`, `f6_duolingo_paso8-meta-diaria.jpg`.

### 7. El gemelo digital, definido en una línea y hecho pantalla: «¿qué pasa si…?» y «qué sabemos de ti»

- **Qué es.** Tres piezas. Una definición en verbos. Un simulador: tres hábitos con casilla y vista previa de cómo cambia el estado del área. Y una pantalla con lo que EPI10 sabe de la persona, con el origen de cada dato y cinco controles (ver, añadir, editar, borrar, apagar).
- **Quién.** Superpower (define «Twin» ante el cliente; «63 resultados añadidos a tu gemelo») [V]. Twin Health (curva prevista con interruptores; «Conoce, entiende, decide») [V]. Empirical (simulador «elige tus acciones») [V]. WHOOP («My Memory», siete categorías y cinco controles) y Oura (interruptor por dato, origen rotulado) [V]. Q Bio (selector de fechas; etiqueta de origen) [V]. Apoteca Natura (cada dato dice de dónde viene) [V].
- **Por qué.** Da contenido real a la palabra que EPI10 usará ante el CDTI, sin avatar 3D ni predicciones. Y convierte los derechos del RGPD en una función visible.
- **Cuidado.** El simulador solo puede mover el estado del plan («en marcha»), nunca un valor de salud. Y la palabra se está retirando del escaparate: que lleve siempre su definición debajo.
- **Capturas:** `f2_twinhealth_app-pantallas.jpg`, `f1_superpower_gemelo-tablet.jpg`, `f7_whoop_memoria-categorias.jpg`, `f1_empirical_predecir.jpg`, `f2_qbio_dashboard-resumen.jpg`.

### 8. La etiqueta genética condicionada al hábito, resuelta con el cuestionario

- **Qué es.** El resultado genético no dice «riesgo alto». Dice «a vigilar **solo si** tomas poca vitamina D». Y como EPI10 tiene el cuestionario, cierra la frase: «…y tú nos dijiste que tomas poca: por eso es tu prioridad 1».
- **Quién.** Nutrigenomix (la condición dentro de la etiqueta; «2 de cada 5 personas la tienen») [V, informe de muestra de 2023]. GenoPalate («no todo el mundo con esta variante lo nota») [V]. ADNTRO («la genética explica una parte; tus hábitos, otra») [V]. Nucleus (dos columnas: genética y total) [V]. InsideTracker (la genética como banda dentro de cada área) [V].
- **Por qué.** Va más allá del patrón 10 de la v1. Une genética y hábitos en una frase, quita el determinismo y explica por qué esa es la prioridad. Ninguna de las referencias puede cerrar la frase: EPI10 sí.
- **Capturas:** `f2_nutrigenomix_informe-ficha-nutriente.jpg`, `f2_genopalate_informe-pantallas.jpg`, `f2_nucleus_resumen-riesgos.jpg`.

### 9. Un plan de siete días con cierre, y una revisión que acaba en «qué cambiamos y qué mantenemos»

- **Qué es.** Entre dos revisiones mensuales, un mini-plan: hasta tres preguntas, dos o tres opciones con «qué hacer · por qué · qué dicen tus datos», una sola activa, siete círculos de sí o no y «¿cómo te ha ido?». La revisión mensual termina en dos columnas y en una fecha: «próxima revisión en N días».
- **Quién.** Oura (planes de 7 días del Advisor, lanzados el 3 nov 2026) [V]. Prose («Review & Refine»; dos puertas: ajuste fino o «mi vida ha cambiado») [V]. Thriva (un objetivo, tres acciones y una barra hasta la próxima revisión) [V]. Boots («Your next blood test is due in 12 weeks») [V]. Neko («One scan tells you where you are. A second tells you where you're heading.») [V]. Seed y Numan (línea de tiempo «qué esperar y cuándo») [V].
- **Por qué.** La v1 avisó: «cuando ya has aprendido, el valor cae». Esto da algo nuevo cada semana sin sensor, y ata la revisión a la vuelta a la farmacia.
- **Capturas:** `f7_oura_planes-pantallas.jpg`, `f1_thriva_app-objetivos.jpg`, `f1_neko_ciclo.jpg`, `f3_seed_cronologia-beneficios.jpg`.

### 10. «La IA propone, la persona firma», con el aviso pegado a la caja y mandos a la vista

- **Qué es.** Cuatro reglas juntas. Antes del camino, una pantalla «qué pasará ahora». El aviso de IA, dentro o debajo de la caja de escribir, siempre visible. Mandos: tono, frecuencia y «prefiero sin asistente». Y lo que importa lo firma una persona, con nombre, foto, contador y plazo.
- **Quién.** NHS 111 («You will not get a diagnosis», antes de empezar) [V]. Thriva (aviso dentro de la caja) y Oura («Advisor is AI and can make mistakes. Not for medical diagnosis or treatment») [V]. Sword (la IA recomienda al clínico y el clínico ajusta) [V]. Withings («4/4» revisiones, 24 horas, «100 % hecho por una persona») [V]. Hims & Hers («The AI informs. The clinician decides. Always.», nota de prensa) [V]. Doctolib («no diagnostico», datos en Europa) [R].
- **Por qué.** Cubre el Reglamento de IA y el límite sanitario con diseño, no con letra pequeña. Y evita la queja que hunde las valoraciones de Google Health, WHOOP y Stelo.
- **Capturas:** `f5_nhs111_que-pasara.jpg`, `f1_thriva_app-resultado-y-asistente.jpg`, `f7_sword_ia-clinico.jpg`, `f7_withings_cardio-checkup-nota.jpg`.

**En reserva** (buenas, de menor impacto o para después de febrero): compartir con el farmacéutico como interruptor del cliente y un informe trimestral para la farmacia (Apoteca Natura, Farmapremium); privacidad en tres frases de portada y un «centro de confianza» (ADNTRO, Made of Genes); seguimiento del kit con los pasos del laboratorio y entrega del informe por partes (GlycanAge, Ultrahuman); lecturas nuevas del mismo ADN cada trimestre (GenoPalate, ADNTRO); «esto eligen los demás» (Neal.fun, Duolingo); el bote permanente y la recarga (Seed).

---

## 3. Fichas por familia

Una fila por referencia. La columna «Qué le robamos» da la idea principal; las otras dos o tres, el recorrido, las pantallas y las fuentes están en la ficha completa. **N** = nueva. **A** = de la v1, ampliada.

### F1 · Longevidad y biomarcadores → `fichas/f1_longevidad_biomarcadores.md`

| Referencia | Qué es y precio visto (29 nov 2026) | Qué le robamos | Captura |
|---|---|---|---|
| **Function Health** · EE. UU. · A | Membresía de analíticas. 365 $/año; 295 $ con código hasta el 30 nov [V] | Tres tarjetas con una miniatura real en portada. «Compartir con…» por piezas. Botones para llevar tus datos a tu propia IA | `f1_function_tres-pasos`, `f1_function_familia-compartir` |
| **Superpower** · EE. UU. · A | Membresía con analítica y tienda. 199 $/año; 179 $ en Black Friday [V] | Es la única que define «Twin» ante el cliente. Curva «hoy → 3 meses → 6 meses». «63 resultados añadidos a tu gemelo» | `f1_superpower_gemelo-tablet`, `f1_superpower_como-funciona` |
| **Neko Health** · Suecia · A | Escáner corporal en clínica. 299 £ en Reino Unido [V]; 499 $ en Nueva York [R] | La frase de la segunda visita. Círculo de tres puntos. Reservar la siguiente antes de salir | `f1_neko_ciclo`, `f1_neko_portada` |
| **Mito Health** · EE. UU. · N | Analíticas «a nuestro coste». 9 $/mes o 99 $/año [V] | Caja de pregunta con ejemplo humano que rota. Un cuestionario que también dice lo que **no** necesitas. Declarar los incentivos en una frase | `f1_mito_portada-pregunta`, `f1_mito_precio-honesto` |
| **Lucis** · Francia · N | Membresía preventiva con coach de IA. 199 €/año [V] | **El bloque azul con persona y tarjetas de cristal.** Seis tarjetas «¿Cuál es tu motivo?». Una frase que sitúa antes de las prioridades | `f1_lucis_baseline-persona`, `f1_lucis_elige-motivo` |
| **Thriva** · Reino Unido · N | Programa anual: tres análisis, médico y asistente. 360 £/año; 299 £ en Black Friday. Cupo de 8.000 socios [V] | **«Tu año, mes a mes»** con «Sam, 48» e informe de muestra abierto. Un objetivo, tres acciones y barra hasta la revisión. Aviso de IA dentro de la caja | `f1_thriva_ano-ejemplo`, `f1_thriva_informe-muestra`, `f1_thriva_app-objetivos` |
| **Aware → Aeon** · Alemania/Suiza · N, con aviso | Aware: analíticas, piloto en dos tiendas dm, insolvencia. Aeon compró sus activos. Sin precio a la vista [V/R] | **Silueta neutra con tarjetas unidas por líneas.** La lección del mostrador: empezar con pocas tiendas y medir | `f1_aeon_portada-figura`, `f1_aeon_tres-pasos` |
| **Biograph** · EE. UU. · N | Clínica de gama muy alta. Core, 7.500 $ el primer año [V] | Cada paso del «cómo funciona» con su pantalla de muestra y un nombre. Cinco áreas, una palabra por área | `f1_biograph_tres-pasos` |
| **Lifeforce** · EE. UU. · N | Analítica trimestral, clínico y tienda. 149 $/mes [V] | La repetición como paso numerado. Tres preguntas en lenguaje de persona como cabecera del informe | `f1_lifeforce_repetir`, `f1_lifeforce_lifescore` |
| **Prenuvo** · Canadá/EE. UU. · N | Resonancia de cuerpo entero. Desde 1.999 $ en oferta [V] | Una entrada «¿Te inquieta el resultado?» en el menú. «Compártelo con tu médico» como paso | `f1_prenuvo_portada` |
| **Empirical Health** · EE. UU. · N | Una analítica centrada en el corazón. 190 $, pago único [V] | **Simulador «elige tus acciones»** ordenado por impacto. Medir → Predecir → Prevenir | `f1_empirical_predecir`, `f1_empirical_portada` |

Descartada: Melio (España), cerrada el 31 mar 2024 [V].

### F2 · Genética, epigenética y gemelo digital → `fichas/f2_genetica_gemelo_digital.md`

| Referencia | Qué es y precio visto | Qué le robamos | Captura |
|---|---|---|---|
| **GlycanAge** · Reino Unido/Croacia · A | Edad biológica por glicanos. 499 € suelto; 449 € cada 12 meses [V] | Seguimiento del kit con lo que pasa en el laboratorio. «He leído tu informe» como saludo del asistente | `f2_glycanage_app-pantallas`, `f2_glycanage_planes-precios` |
| **23andMe** · EE. UU. · A | Sigue vendiendo tras la quiebra. Ancestry, 99 USD [V] | La lección: decir qué pasa con tus datos si la empresa cierra. Un «centro de confianza» con nombre | `f2_23andme_portada` |
| **Nucleus Genomics** · EE. UU. · N | Genoma completo. 499 USD [V] | Tira de recuento («6 de 2.180»). Catálogo público de lo que se analiza. Dos columnas: genética y total | `f2_nucleus_resumen-riesgos`, `f2_nucleus_explore` |
| **TruDiagnostic** · EE. UU. · N | Epigenética. Precio no visto (error 429) [V] | El titular del informe es una frase. Fila de cinco puntos. «Desde tu última revisión» en cada área | `f2_trudiagnostic_app-pantallas`, `f2_trudiagnostic_informe` |
| **GenoPalate** · EE. UU. · N | Nutrigenética. Kit, 149 USD; informes sueltos de 29 a 89 USD [V] | Ficha de cuatro bloques por prioridad. Nota de no determinismo dentro de cada ficha. Lecturas nuevas del mismo ADN | `f2_genopalate_informe-pantallas`, `f2_genopalate_informes-sueltos` |
| **Nutrigenomix** · Canadá · N | Nutrigenética solo por profesional. Precio solo de terceros [R] | **La etiqueta condicionada al hábito.** «2 de cada 5 personas la tienen». Tabla resumen como «hoja del farmacéutico» | `f2_nutrigenomix_informe-ficha-nutriente`, `f2_nutrigenomix_informe-resumen` |
| **ADNTRO** · España · N | Genética de consumo. Kits de 109 a 169 €; suscripción de 30 €/año [V]. **Acepta ficheros de TellmeGen** | Privacidad en tres frases de portada. «Ver ejemplo real». Respuesta en tres capas y «explícamelo más fácil» | `f2_adntro_geneai` |
| **Made of Genes** · España · N | Gemelo digital para clubes deportivos. Sin precio [V] | «Qué ha movido tu resultado, cuánto y hacia dónde». Dos vistas del mismo gemelo. «Trust center» con lo que está «en curso» | `f2_madeofgenes_gemelo` |
| **Twin Health** · EE. UU./India · N | Gemelo metabólico para aseguradoras. Sin precio [V] | **El gemelo es un «¿qué pasa si…?» con interruptores.** Tres verbos. «Pregúntale a tu gemelo» | `f2_twinhealth_app-pantallas`, `f2_twinhealth_tres-verbos` |
| **Q Bio** · EE. UU. · N | Lanzó «digital twin» en clínica y **ya no usa el término** [V] | El aviso sobre el nombre. Selector de fechas del perfil. Etiqueta de origen en cada dato | `f2_qbio_dashboard-resumen`, `f2_qbio_biomarcador-detalle` |
| **Dassault Systèmes** · Francia · N | Emma Twin y Living Heart, para industria [V] | Un personaje de ejemplo con nombre. El verbo «probar sin riesgo» | `f2_dassault_emma` |
| **Unlearn** · EE. UU. · N | Gemelos para ensayos clínicos [V] | «Previsión», no «copia». Tú en línea continua y «tú en tres meses» en línea de puntos | — |

Vistas y no fichadas: January AI (no usa el término), CircleDNA/DNAfit, myDNA, Overgenes, Eugenomic.

### F3 · Suplementación, ficha de producto y recompra → `fichas/f3_suplementacion.md`

| Referencia | Qué es y precio visto | Qué le robamos | Captura |
|---|---|---|---|
| **Welleo** · España · N · **competidor** | Test en el mostrador, app y suplementos propios. Tests de 15 a 19 €; suplementos de 15 a 32 € [V] | **La farmacia escanea el QR de la cuenta.** «Tus datos, tu decisión»: interruptor por dato y por farmacia, y registro de quién ha mirado. Protocolo por ciclos | `f3_welleo_app-farmacia-y-datos`, `f3_welleo_ficha-formula-declaraciones`, `f3_welleo_portada-tres-pasos` |
| **Nutri&Co** · Francia · N | Complementos con la ficha más completa. Magnesio, 19,90 € [V]. También en farmacia | **Bloque «Ingredientes y análisis»** con proveedor, mapa y PDF del lote. Mosaico de declaraciones autorizadas. «Disponible en farmacia» donde otros ponen el carrito | `f3_nutriandco_composicion-origen-analisis`, `f3_nutriandco_declaraciones-y-tabla` |
| **Heights** · Reino Unido · N | Gama corta. 48 €/mes [V]. En Boots desde enero de 2026 | Titular humano y frase reglada debajo. «Tómalo al menos 3 meses», dicho antes. El bote como cartel | `f3_heights_vitals-cabecera` |
| **Nourished + UPSA** · Reino Unido/Francia · N | Gominolas impresas a medida. 35,99 £/mes [V]. Gamas fijas de UPSA en farmacias [V/R] | **Dos gamas, dos canales, una marca:** lo fijo en el mostrador y lo personal en la cuenta. Dos puertas: «guíame» o «déjame explorar» | `f3_nourished_portada-ia` |
| **Seed** · EE. UU. · N | Probiótico por suscripción. 49,99 $/mes [V] | Línea de tiempo «qué esperar y cuándo». Bote permanente y recarga. Fórmula agrupada por función | `f3_seed_cronologia-beneficios`, `f3_seed_kit-y-recargas` |
| **AG1** · EE. UU. · N · ficha floja | Un polvo diario. 79 $/mes en EE. UU. (Glossy, may 2025) [V]. Web europea bloqueada | «Que la ciencia sea el marketing». Un solo gesto diario | — |
| **Momentous** · EE. UU. · N | Suplementos de rendimiento. Precio no visto [V] | **«Tu lote»:** el análisis de cada lote a un clic. Registro de cambios de fórmula. Comité con cara | `f3_momentous_coa-lotes` |
| **Examine.com** · Canadá · N | Enciclopedia de evidencia que no vende suplementos. 102 $/año [V] | **Instantánea de evidencia** con grado A–D, incluida la D. «Escrito por, revisado por, actualizado el». Una IA que solo contesta desde su base | `f3_examine_magnesio-cabecera` |
| **Prose** · EE. UU. · N | Champú a medida. Desde 31,45 $ [V] | **La revisión que acaba en «qué cambiamos y qué mantenemos».** Dos puertas en la revisión. El nombre en la etiqueta | `f3_prose_frascos-con-nombre`, `f6_prose_consulta` |
| **Ritual** · EE. UU. · A | 33 $/mes; 19,80 $ en Black Friday [V] | Tarjeta de ingrediente de tres datos y lupa. Página de estudios con estado y normas. Certificado de trazabilidad | `f3_ritual_ingredientes-trazables`, `f3_ritual_ensayos-normas-y-estado` |
| **Thorne** · EE. UU. · A | **Ya no vende tests en casa** (retirados en marzo de 2026). Taia es hoy «Shop with Taia» [V] | Conversación de ejemplo visible antes de empezar. La lección: quien más apostó por «kit propio → plan → suplemento» lo dejó | `f3_thorne_tests-redirige-a-portada`, `f3_thorne_taia-portada` |

Sin ficha: Vitl y Cuure (activas, vistas por encima), Loewi (dominio en venta).

### F4 · Salud en farmacia → `fichas/f4_farmacia.md`

Familia nueva: la v1 no trataba el canal físico. Siete de las diez operan en España. La ficha incluye la tabla completa «Cómo cierran el circuito farmacia → cuenta → farmacia».

| Referencia | Qué es y precio visto | Qué le robamos | Captura |
|---|---|---|---|
| **MyHealthChecked en Boots** · Reino Unido · N | Tests de ADN y sangre en el lineal de Boots. ADN, 54 £ [V]. **El caso más parecido a EPI10** | El QR va dentro de la caja y abre la cuenta. El servicio se hace en la farmacia y el resultado vive en la cuenta. «Tu próxima revisión toca en 12 semanas» | `f4_myhealthchecked_activar`, `f4_boots_analitica-en-tienda` |
| **cerascreen** · Alemania · N | Tests en casa, también en farmacias en línea. De 34,90 a 159,90 € [V] | Tarjeta de activación aparte dentro del estuche. Página «Activa tu test» con dos puertas | `f4_cerascreen_como-funciona`, `f4_cerascreen_shop-apotheke` |
| **Fagron Genomics** · España · N | NutriGen: nutrigenética solo por profesional, que acaba en fórmula magistral. Sin tarifas públicas [V] | Dos etiquetas con el mismo código. Consentimiento por duplicado dentro del estuche. Plan de suplementación en tres fases | `f4_fagron_nutrigen` |
| **Apoteca Natura** · Italia/España · N | Red de farmacias con app propia. Declara 1.500 farmacias [V] | **«Mi farmacia» como campo de la cuenta.** Compartir con el farmacéutico es un interruptor del cliente. Cada dato dice de dónde viene | `f4_apotecanatura_app`, `f4_apotecanatura_localizador` |
| **ISDIN** · España · N | LOVE ISDIN y tarjeta FARMACIA IS IN. Gratis [V]. **El mecanismo más completo** | **QR de un solo uso dentro de cada envase. QR personal que escanea la farmacia.** Puntos también para quien atiende | `f4_isdin_mas-valor`, `f4_isdin_love` |
| **La Roche-Posay Spotscan+** · Francia · N | Análisis de piel con IA que acaba en rutina. Gratis [V] | Un umbral visible que deriva al profesional. El QR abre una herramienta, no una página de marca. Decir con qué se entrenó la IA | `f4_lrp_spotscan`, `f4_lrp_localizador` |
| **LUDA Partners** · España · N | Red digital de farmacias. Declara más de 4.100 [V] | **La marca enseña y la farmacia cobra.** La farmacia más cercana con existencias. Entrar sin coste ni permanencia | `f4_luda_portada` |
| **Farmapremium** · España · N | Fidelización de parafarmacia. Anuncia un traspaso de gestión [V] | «Farmacia de referencia». Un informe trimestral para la farmacia | `f4_farmapremium_portada` |
| **Superdrug Online Doctor** · Reino Unido · N | Consulta en línea de una cadena de farmacias [V] | Lo digital decide y el mostrador entrega. «Tu farmacéutico responsable». Preguntar gratis desde la cuenta | `f4_superdrug_como-funciona` |
| **Plenufar 7** · España · N | Campaña del Consejo General de Colegios Farmacéuticos, con Cinfa e IMDEA [V, vía tercero] | Precedente colegial: un cuestionario de hábitos en el mostrador que acaba en perfil. De 100 variables a 26 | `f4_plenufar_nutritipos` |

### F5 · Webs guiadas o conversacionales en salud → `fichas/f5_web_guiada_salud.md`

La ficha incluye la tabla «Comparativa de entradas» (primera pantalla, pasos antes de la cuenta, dónde piden el correo, aviso de IA, datos de salud sin cuenta).

| Referencia | Qué es | Qué le robamos | Captura |
|---|---|---|---|
| **NHS 111 online** · Reino Unido · N | Triaje público. 33 pantallas hasta el resultado, sin cuenta ni correo [V] | **La puerta «Quiero…». La pantalla «Qué pasará ahora».** El resultado como siguiente paso con persona y plazo | `f5_nhs111_primera-pregunta`, `f5_nhs111_que-pasara`, `f5_nhs111_resultado-enfermera` |
| **Buoy Health** · EE. UU. · N | Comprobador de síntomas conversacional [V] | Cada respuesta queda escrita arriba con «Editar». Barra con el nombre de la fase. «¿Por qué me preguntan esto?» | `f5_buoy_inicio-chat` |
| **Numan** · Reino Unido · N | Telemedicina para hombres [V] | **Correo opcional con «Saltar».** La pantalla «esto no es para ti», digna. Calendario de expectativas honesto | `f5_numan_correo-opcional`, `f5_numan_no-apto-deriva-medico`, `f5_numan_interludio-calendario` |
| **Flo Health** · Reino Unido · N · **contraejemplo** | Unas 45 pantallas hasta la cuenta. Consentimiento en la 43 [V] | El texto «Guarda tu progreso en segundos». «Skip» y «Prefiero no contestar» en todo. Casillas sin premarcar, pero al principio | `f5_flo_crea-cuenta`, `f5_flo_privacidad-tras-preguntas` |
| **Curology** · EE. UU. · N | Fórmula de prescripción para la piel [V] | El objetivo como primera pregunta. «Por qué lo preguntamos» siempre visible. Un profesional con nombre antes de empezar | `f5_curology_paso1-objetivos` |
| **Midi Health** · EE. UU. · N | Clínica virtual de menopausia [V] | Tarjeta de camino con título y una línea de lo que entra, más «otra cosa» | `f5_midi_que-te-trae` |
| **ChatGPT Health** · EE. UU. · N | Espacio de salud de ChatGPT. Solo EE. UU., con cuenta [V] | Espacio de salud separado. Permiso por uso. «Para preparar la conversación con tu profesional» | `f5_chatgpt-health_aviso` |
| **Microsoft Copilot Health** · EE. UU. · N | Anunciado en marzo de 2026. **En pausa** [V] | Tarjeta de respuesta de un experto junto a la de la IA. «Borrar mis datos de salud» | `f5_copilot-health_aviso` |
| **Amazon Health AI** · EE. UU. · N | Asistente de One Medical, abierto a Amazon en marzo de 2026 [V] | Traspaso a una persona con el canal dicho. Poder apartar el asistente | `f5_amazon-health-ai_muro-cuenta` |
| **Cleveland Clinic** · EE. UU. · N | Biblioteca pública de salud. Informa sin pedir nada [V] | Ficha con «Revisado por… · Actualizado el…» y cuatro secciones fijas. Títulos escritos como la pregunta del visitante | `f5_cleveland_articulo-revisado` |
| **Hims & Hers** · EE. UU. · A | Flujo de entrada bloqueado. Solo nota de prensa de agosto de 2026 [V] | «La IA informa. Tu profesional decide. Siempre.» | — |

Descartadas: K Health, Kry/Livi y Wysa (sus webs ya son corporativas). Bloqueadas: Ubie, Mayo Clinic, Calm.

### F6 · Fuera de la salud → `fichas/f6_fuera_de_salud.md`

| Referencia | Qué es | Qué le robamos | Captura |
|---|---|---|---|
| **GOV.UK** · visado · Reino Unido · N | Asistente público de preguntas encadenadas. Informa; no vende [V] | **El camino es la dirección web. «Tus respuestas → Cambiar». «Información basada en tus respuestas»** | `f6_govuk_resultado-ruta`, `f6_govuk_ruta-incompleta`, `f6_govuk_resultado-movil` |
| **Duolingo** · EE. UU. · N | Alta web: ocho pasos sin cuenta [V] | La cuenta se pide después de dar valor. Un guía con cara y tarjetas. Cada paso, su dirección | `f6_duolingo_paso1-idioma`, `f6_duolingo_paso8-meta-diaria` |
| **The Pudding** · EE. UU. · N | «A Journey Through Infertility», en dos perspectivas [V] | **El camino no elegido sigue visible, apagado, con «cambiar a…».** Glosario dentro de la frase | `f6_pudding_ivf-elige`, `f6_pudding_ivf-camino` |
| **Polestar** · Suecia · N | Configurador [V] | El estado entero viaja en la URL. Barra fija de resumen. «Descarga tu configuración» | `f6_polestar_configurador`, `f6_polestar_eleccion` |
| **Lemonade** · EE. UU. · N | Alta conversacional. Solo la primera pantalla [V] | «¿Ya empezaste? Recupero tus datos». La promesa de tiempo junto al botón | `f6_lemonade_maya-chat` |
| **Neal.fun** · EE. UU. · N | «Absurd Trolley Problems» [V] | Enseñar qué eligieron los demás. Cero preámbulo | `f6_nealfun_trolley-dilema` |
| **Perplexity** · EE. UU. · N · también contraejemplo | Buscador conversacional. Un muro de registro tapó la respuesta [V] | Sesión anónima con dirección y caducidad declarada. Tarjetas junto a la caja | `f6_perplexity_portada`, `f6_perplexity_respuesta` |
| **Prose** · EE. UU./Francia · N | Consulta de cabello [V] | «Guardar y salir» y «Retoma aquí». La pantalla previa dice qué se va a preguntar y para qué | `f6_prose_consulta` |
| **Apple** · Watch Series 12 · N | Página de producto con relato al hacer scroll [V] | «Lo esencial» antes del relato. La frase de límite pegada a cada función. Pastillas que cambian una sola imagen | `f6_apple_watch12` |
| **Stripe** · portada · N | Enseña un producto abstracto con piezas de interfaz [V] | **Enseñar el portal con trozos reales del portal.** Titular en dos tonos | `f6_stripe_portada` |

Hueco: fuera de la salud no encontramos ninguna web con azules, persona en portada y datos sobre el cuerpo. Ese tono está en F1 (Lucis y Aeon).

### F7 · El portal y la app: IA, revisión y motivos para volver → `fichas/f7_portal_app_ia.md`

| Referencia | Qué es y precio visto | Qué le robamos | Captura |
|---|---|---|---|
| **Oura** · Finlandia · A | Advisor con memoria, tono y planes de 7 días. Health Panels, 99 $ [V] | **El mini-plan de 7 días.** Ajustes del asistente a la vista. Interruptor por dato | `f7_oura_planes-pantallas`, `f7_oura_advisor-ayuda` |
| **WHOOP** · EE. UU. · A | «My Memory», Healthspan y Advanced Labs, desde 150 $ [V] | **«Lo que sé de ti», con cinco controles.** Tarjeta «dato → acción → añadir a mi plan». «Ver el porqué» | `f7_whoop_memoria-categorias`, `f7_whoop_advanced-labs-pasos` |
| **InsideTracker** · EE. UU. · A | Su IA, Terra, se vende ya a otras marcas. 149 $ [V] | La genética como banda en cada área. Reglas explícitas debajo de la IA. El asistente como pestaña, no como globo | `f7_insidetracker_app-pantallas` |
| **Google Health** · EE. UU. · N | Fitbit rehecho alrededor de un entrenador con Gemini. Muy criticado [V] | «Pregunta sobre este dato». «Resume lo que sabes de mí». «Hablar luego» | `f7_google_health-coach-hoy` |
| **Apple Salud** · EE. UU. · N | Canceló su entrenador de pago y lanzó algo menor. En beta [V/R] | Un vídeo corto de un profesional por resultado. Lanzar pequeño | `f7_apple_salud-ia` |
| **Withings+** · Francia · N | Revisión por cardiólogo con contador [V] | **Revisión humana con contador y plazo.** Informe firmado con nombre y foto. Tabla «gratis / con plan» | `f7_withings_cardio-checkup-nota`, `f7_withings_plus-gratis-vs-pago` |
| **Ultrahuman** · India · N | Anillo, glucosa y analíticas, con la capa de IA Jade [V/R] | Entrega del informe por partes. Dos velocidades de respuesta. Áreas nombradas por la pregunta del cliente | `f7_ultrahuman_blood-vision` |
| **Bevel** · EE. UU. · N | App sin aparato propio [V] | Botón «estoy de viaje / enfermo / ya he vuelto». Portal gratis y asistente con cupo | `f7_bevel_portada` |
| **Stelo y Lingo** · EE. UU. · N | Sensores de glucosa sin receta [V] | Tres tarjetas y una pregunta. Un dato difícil, una frase llana. «Lo que más pesó y lo que menos» | `f7_lingo_app` |
| **Amazon One Medical** · EE. UU. · N | Asistente que conoce tu historia clínica. Con la lección del cierre de Forward [V/R] | «Antes → ahora → objetivo» en una frase. «Lo que hablas aquí no se añade a tu plan si no lo pides» | `f7_amazon_health-ai-pantallas` |
| **Doctolib** · Francia · N | Asistente de pacientes, en despliegue. Fuentes que no cuadran [R] | Estrenar el asistente en un nicho. Los «no» en la primera pantalla. «Tus datos se tratan en Europa» | — |
| **Sword Health** · Portugal · N | Fisioterapia digital con clínico e IA [V] | **«La IA propone, la persona firma».** Panel del profesional con puntos de color. Reparto escrito de papeles | `f7_sword_ia-clinico` |

---

## 4. Patrones nuevos (no estaban en los 25 de la v1)

La v1 numeró del 1 al 25. Seguimos la cuenta. Cada patrón lleva la familia donde está el detalle.

### F · La entrada: una web que guía sin vender

**26. La puerta «Quiero…».** La primera pantalla clasifica la intención con cuatro a seis opciones en primera persona y una «otra cosa». NHS 111, Midi, Lucis, Curology [V]. · COPIAR · F5, F1

**27. Opciones y caja, juntas.** Tarjetas pulsables al lado de un campo libre con un ejemplo ya escrito. En salud, la pregunta abierta sola solo aparece en chats con cuenta. Mito, Perplexity, Nourished [V]. · COPIAR · F1, F6

**28. El contrato de expectativas.** Antes de la primera pregunta: qué vas a recibir, qué no, y adónde ir si es urgente. NHS 111, Numan, Prose [V]. · COPIAR · F5

**29. El camino vive en la dirección.** Ruta legible o estado codificado. GOV.UK, Polestar, Duolingo [V]. · COPIAR · F6

**30. «Tus respuestas» a la vista, y la otra puerta sin cerrar.** «Cambiar» en cada respuesta; el camino no elegido, apagado, con «cambiar a…». GOV.UK, Buoy, The Pudding [V]. · COPIAR · F6, F5

**31. Guardar tiene un motivo y un momento.** Después de dar valor, con una razón concreta, y con el correo opcional. Duolingo, Flo, Numan, Prose [V]. · COPIAR, con el orden de EPI10: salud después de la cuenta · F6, F5

**32. El año como calendario y el informe abierto.** Un cliente de ejemplo, mes a mes, y un informe de muestra sin registro. Thriva, Lucis, Biograph, TruDiagnostic [V]. · COPIAR · F1, F2

**33. Enseñar el producto con sus propias piezas.** Miniaturas reales con datos de ejemplo, en vez de texto. Stripe, Function, Apple [V]. · COPIAR · F6, F1

### G · La farmacia

**34. El código de un solo uso va dentro del envase.** Solo lo tiene quien compró, y no exige integrar nada. ISDIN, MyHealthChecked, cerascreen, Fagron [V]. · COPIAR · F4

**35. El cliente lleva su código y la farmacia lo escanea.** ISDIN, Welleo, Farmapremium [V]. · ADAPTAR · F4, F3

**36. «Mi farmacia» es un dato de la cuenta, y compartir con ella es un interruptor.** Apoteca Natura, ISDIN, Farmapremium, Welleo [V]. · COPIAR · F4, F3

**37. La marca enseña y la farmacia cobra.** LUDA, La Roche-Posay, Nutri&Co [V]. · COPIAR: es «informar, no vende» con la venta cerrada · F4, F3

**38. Lo fijo en el mostrador, lo personal en la cuenta.** Nourished con UPSA; Boots con MyHealthChecked [V]. · ADAPTAR · F3, F4

**39. El profesional tiene su puerta y su informe.** Fagron, Apoteca Natura, ISDIN, Nutrigenomix [V]. · ADAPTAR, después de febrero · F4, F2

### H · El gemelo digital y la genética

**40. El gemelo responde a «¿qué pasa si…?».** No es un muñeco. Twin Health, Empirical, Unlearn, Dassault [V]. · ADAPTAR: solo sobre el estado del plan · F2, F1

**41. La palabra se retira del escaparate.** Q Bio la quitó; January AI no la usa; una encuesta citada por Computerworld (dic 2025) dice que el 48 % no la conocía [V/R]. · AVISO: siempre con su definición · F2

**42. El riesgo genético, condicionado al hábito dentro de la etiqueta.** Nutrigenomix, GenoPalate, ADNTRO [V]. · COPIAR · F2

**43. Un ADN, muchas entregas.** Lecturas nuevas sobre el mismo test. GenoPalate, ADNTRO [V]. · ADAPTAR: sin precio, como contenido de la revisión · F2

**44. La privacidad se vende como característica.** Tres frases en portada y un centro de confianza. ADNTRO, GenoPalate, Nucleus, Made of Genes [V]. · COPIAR · F2

**45. Primero todo; después, solo lo que estás trabajando.** La segunda medición se estrecha y se vende desde la portada como parte del método. Thriva, Function, Neko, Superpower [V]. · ADAPTAR: el test es la medición ancha; cada revisión mira dos o tres cosas · F1

### I · La fórmula

**46. Cada ingrediente, con su origen y su análisis.** Ritual, Nutri&Co, Momentous [V]. · COPIAR · F3

**47. La evidencia tiene página propia, con reglas y con sitio para el «no hay».** Examine, Ritual [V]. · COPIAR, con revisión jurídica · F3

**48. Titular humano, frase reglada debajo.** Welleo, Heights, Nutri&Co [V]. · ADAPTAR: útil y frágil · F3

**49. «Qué esperar y cuándo».** Una línea de tiempo antes de empezar. Seed, Heights, Numan [V]. · ADAPTAR: con hábitos y revisiones, no con efectos · F3, F5

**50. La fórmula tiene historial.** Qué cambió y por qué. Momentous, Prose, Examine [V]. · COPIAR · F3

### J · La IA dentro del portal

**51. La memoria del asistente es una pantalla.** WHOOP, Oura, Google [V]. · COPIAR: es el gemelo y es el RGPD · F7

**52. El asistente lleva mandos y un aviso fijo.** Donde faltan los mandos llegan las peores críticas. Oura, Google, Amazon, Thriva [V]. · COPIAR · F7, F1

**53. De la pregunta a un plan corto con cierre.** Oura, Stelo, Lingo [V]. · COPIAR · F7

**54. Dato → acción → «añadir a mi plan», en la misma tarjeta.** WHOOP, InsideTracker [V]. · COPIAR · F7

**55. La persona entra por umbral, por cupo o por firma, y se enseña.** Withings, Sword, Thriva, Oura [V]. · COPIAR · F7, F1

**56. Tus datos salen hacia tu propia IA.** Botones de Claude, ChatGPT y Perplexity en la portada de Function; servidor MCP en Lucis; `llms.txt` en Mito [V]. Es nuevo de 2026. · OBSERVAR: no para febrero · F1

**57. El espacio de salud separado, con permiso por uso.** OpenAI, Microsoft, Amazon [V]. · ADAPTAR: es la frontera web y portal de la estrategia v2, con otro nombre · F5

**Un dato que contradice a la v1.** La guía de diseño de GOV.UK documenta que quitar un indicador de progreso de 12 pasos no cambió la finalización [V, F6]. El patrón 1 de la v1 pedía un «contador honesto». No lo invalida, pero hay que medirlo.

---

## 5. Lo que no se pudo verificar

**Lo general.**

- **Ninguna pantalla de detrás del registro.** No se crearon cuentas, no se pagó y no se dieron datos personales. Las pantallas de app salen de páginas de producto, centros de ayuda, fichas de las tiendas de aplicaciones, notas de prensa e informes de muestra.
- **Precios en Black Friday.** Casi todos los precios se vieron el 29 nov con oferta. Las fichas dan el precio normal cuando la página lo enseña.
- **Cifras de parte.** Socios, farmacias adheridas, reseñas, porcentajes de mejora. Ninguna auditada.
- **Rendimiento y accesibilidad.** Solo percibidos en captura. No se midió nada.
- **Animaciones.** Las capturas se hacen con movimiento reducido.

**Por familia** (el detalle, al final de cada ficha).

- **F1.** Neko devolvió error 429 (solo hay portada del Reino Unido). El cuestionario de Mito no avanzó. Precios dudosos: Biograph Black (17.500 $ en su página; 15.000 $ en un buscador), la membresía Core de Prenuvo, Aware y Aeon. La demanda de Function contra Superpower, sin resolución encontrada.
- **F2.** La web oficial de Nutrigenomix solo devolvió el aviso de cookies: su informe de muestra es de 2023 y lo aloja una clínica. Precios de TruDiagnostic (error 429). El interior de la demo de ADNTRO (pide correo). Por qué Q Bio dejó el término. Las dos críticas académicas al término «gemelo digital», solo en resumen de buscador.
- **F3.** AG1, bloqueada: es la ficha más floja. Los buscadores de farmacias de Welleo y de Nutri&Co, y **si Welleo está en Canarias**. El aviso «te quedan unos días» no apareció en ninguna marca. Qué sustituye a los tests de Thorne.
- **F4.** boots.com y nutergia.es, bloqueadas. Ningún panel de farmacia por dentro. **Qué gana la farmacia en dinero:** no hay márgenes ni comisiones con fuente. El uso real de Spotscan+ en mostradores españoles. No se estudiaron Randox, Medichecks, Lykon, Well, Apoteket, DocMorris, Atida ni PromoFarma.
- **F5.** Hims & Hers (Cloudflare), Ubie, Mayo Clinic y Calm, bloqueadas. Las interfaces de ChatGPT Health, Copilot Health y Amazon Health AI: solo textos oficiales. Los finales de Buoy y de Curology. **Que no exista una web de salud montada con IA en cada visita sale de una sola búsqueda:** no es prueba.
- **F6.** Warby Parker, bloqueada. La página de respuesta de Perplexity. Lo que hay tras la primera pantalla de Lemonade. No se probaron Klarna, Rufus, Zalando, IKEA, Tesla, ni los premios Awwwards y Webby de 2026.
- **F7.** Qué modelo usan y dónde procesan Oura, WHOOP, Withings, Bevel, Ultrahuman y Apple. El estado real del asistente de Doctolib y de la app Salud de Apple. Tasas de baja con número: solo hay valoraciones y quejas de foros.

**Legal.** Igual que en la v1: todo lo legal es una lista para el asesor de EPI10, no un dictamen. No hemos contrastado con un jurista ninguna de las adaptaciones propuestas, ni la fidelización en parafarmacia, ni el incentivo al personal de la farmacia.

**Sobre el método.**

- Siete subagentes, uno por familia, con un formato de ficha común y la regla de marcar cada afirmación.
- Las capturas se hicieron con un navegador sin cabeza en hermes-node. La cola se saturó (unos 40 segundos por captura y más de una hora de espera), así que parte de las tandas se adelantó en el ASUS con el mismo guion. Los recorridos clic a clic de F5 se hicieron con un navegador local.
- En esos recorridos se respondió con datos ficticios y sin dar correo, teléfono ni apellidos. Dos detalles: en Flo, el robot pulsó «Accept all» en la pantalla de consentimientos de una sesión anónima que se descartó; en NHS 111 se llegó a la pantalla de resultado sin pedir la llamada.
- Las capturas son de terceros: sirven como referencia interna, no para publicar ni para enseñar al cliente sin citar el origen.

---

## 6. Ficheros

- `referencias_v2.md` — este documento.
- `ideas_para_la_propuesta.md` — lista corta para la web y el portal, con lo que choca marcado.
- `fichas/f1_…` a `fichas/f7_…` — las 77 fichas completas, con patrones, ideas, lo no verificado y fuentes por familia.
- `capturas/` — 164 capturas. `capturas/INDICE.md` las lista por familia y marca.
- `herramientas/` — el guion de capturas (`cap.cjs`, `capturar.sh`) y el encargo común de los subagentes.
