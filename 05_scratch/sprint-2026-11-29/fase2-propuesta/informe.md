# Fase 2 · base de la propuesta · informe para Raúl

29 de noviembre de 2026 · sprint del 29 nov · carpeta `05_scratch/sprint-2026-11-29/fase2-propuesta/`

## En corto

La base de la propuesta está hecha: estrategia v2, investigación de interfaz generativa, arquitectura con diagrama, una maqueta navegable de la web y el índice de la propuesta con sus cinco partes. **Faltan tus cifras y nueve decisiones.** De EPI10 faltan los diseños, el catálogo y saber cómo funciona el canal farmacia.

**La idea que ordena todo:** la web informa y es anónima; el portal es el espacio privado. Ningún dato de salud se pide en la web. Con esa frontera se cumple el «no vende», se simplifica la protección de datos y cada pieza tiene su caja.

**Lo que conviene que sepas antes de hablar con Tomás:**

- **La IA no es cara.** Con un modelo pequeño, mil visitas montadas enteras por IA cuestan entre 2 y 5 dólares, con supuestos de la investigación. Lo caro es construirlo bien. Aquella frase tuya de «hay que rebajar un puntito» se cumple por diseño, no por recorte.
- **El motivo para no dejarlo todo a la IA es otro:** lo que se puede decir de un complemento, la espera en cada paso, los buscadores y la fecha.
- **La propuesta es de tres niveles.** Caminos preparados con textos aprobados; IA que entiende lo que la persona escribe; e IA que monta las piezas, como piloto en un punto. Los dos primeros, en febrero.
- **No hay ningún caso público comparable** en una marca de consumo. Es una apuesta nueva: eso gusta a Tomás, y también significa que su valor habrá que medirlo.
- **El canal farmacia rompe la medida principal de la v1** (segunda compra en 90 días), porque la compra deja de verse. Hay que decidir cómo se cierra ese circuito.

## Qué hay

| Entregable | Fichero | Estado |
|---|---|---|
| Estrategia v2 | `estrategia_v2.md` | Hecho. 18 preguntas para EPI10 |
| Investigación | `investigacion_ui_generativa.md` | Hecho. Lo no verificado va marcado |
| Arquitectura | `arquitectura_fase2.md` y `diagramas/` | Hecho. Pendiente de cuadrar con el carril de infraestructura |
| Maqueta de la web | `maqueta/` y `maqueta/capturas/` (20 capturas) | Hecho. Sin desbordes ni errores |
| Estructura de la propuesta | `estructura_propuesta.md` | Hecho. Sin cifras |

**Ver la maqueta:** http://localhost:4112 (hermes-node, con túnel abierto), o doble clic en `maqueta/index.html`.

- Prueba las cuatro opciones y escribe algo en el campo libre: «duermo mal», «colesterol», «tomo medicación».
- Marca **«Ver las piezas»**: se ve el Lego y lo que decidiría la IA.
- Cambia entre «Ella» y «Él».
- Arriba, «Ver la analítica de caminos» enseña qué aprendería EPI10. Las cifras de arriba son inventadas; la tabla de abajo es tu sesión real.
- Cada camino tiene su dirección. Ejemplo: `/index.html?camino=preocupa.area-descanso`.

## Decisiones

1. **¿La web no tiene precios ni compra, y su única salida es «crea tu cuenta»?**
   Recomendación: **sí**. Es la lectura más fiel de «informa, no vende» y deja la web sin datos de salud.

2. **¿La orientación gratuita (el cuestionario de Aitor) va detrás de la cuenta, o antes?**
   Recomendación: **servirla desde el portal sin exigir cuenta y pedir el correo al final.** Mantiene el patrón que mejor convierte y deja la web limpia. Cuesta algo más que ponerla detrás de la cuenta. En la maqueta está detrás, que es lo más simple.

3. **¿Las fórmulas se venden online en febrero?**
   Recomendación: **no**. El portal recomienda y deriva a la farmacia, y pregunta después «¿ya lo tienes?». La venta online queda como opcional en el presupuesto.

4. **¿Hasta dónde llega la IA en febrero?**
   Recomendación: **caminos preparados y texto libre enrutado por IA, seguro. La IA montando piezas, como piloto en un solo punto**, y solo si los textos están aprobados a mediados de enero. Conviene decirle a Tomás desde ya que el piloto se mide y se puede apagar.

5. **¿El portal sigue sobre OpenEMR?**
   Recomendación: **sí para febrero**; se revisa después con uso real. No lo he contrastado con el código en este sprint: confírmalo tú o quien estime.

6. **¿Qué modelo de IA y dónde?**
   Recomendación: **Amazon Bedrock con perfil europeo, en la cuenta de EPI10.** Sin claves, en su factura y procesado en la UE. Falta comprobar disponibilidad y precio en su consola.

7. **¿«Gemelo digital» como nombre del perfil del cliente?**
   Recomendación: **sí, con la definición de la estrategia v2 §3**: genética, hábitos y revisiones. Sin avatar, sin predicción y sin «prevención» junto a una fórmula.

8. **¿Qué es «funcionando en febrero»?**
   Recomendación: proponer a EPI10 **«abierto, con las primeras farmacias, la última semana de febrero»**, y tres fechas límite suyas: 4 dic (diseños y catálogo), 18 dic (farmacia y caminos) y 15 ene (textos y Stripe).

9. **¿Se le enseña ya la maqueta a Tomás?**
   Recomendación: **sí, esta semana**, como el «algo fresco rápido» que pidió, diciendo que la fotografía y los modelos de InOcean y Arantxa entran cuando lleguen. Antes de enviarla, mira los textos: son de ejemplo y nadie de EPI10 los ha visto.

## Lo que solo tú puedes dar

- **Las cifras** de la parte económica: horas, tarifa y el presupuesto anterior de la fase 2. La estructura de partidas y los diez supuestos están en `estructura_propuesta.md` §5.
- **Tus días fuera en diciembre.** Las fases están pensadas para no necesitarte entre el 14 dic y el 8 ene, pero las fechas son supuestas.
- **Si la fase 2 se presenta también al CDTI o a Sodecán.** Cambia el desglose del presupuesto.
- **Los diseños y el catálogo**, cuando Carmen los envíe. Dónde encaja cada uno está en `estructura_propuesta.md` §2.

## Avisos

- **Lo que no pude verificar** (detalle en la investigación): el precio oficial del modelo en Bedrock para Europa (uso el de un agregador), el texto literal del Reglamento 1924/2006 y la latencia real en Europa.
- **Textos de la maqueta.** Los hábitos de ejemplo y las frases sobre genética son inventados para enseñar el diseño. No son criterio de EPI10. Las fichas de fórmula no llevan composición ni declaraciones: van marcadas «por llegar».
- **El camino recorrido en la web**, si se guarda junto a una cuenta, pasa a ser un dato de salud. La maqueta lo pasa al portal en el enlace; en la web real hay que decidirlo con el asesor legal (`arquitectura_fase2.md` §3).
- **hermes-node:** no deja arrancar servicios nuevos con `hn up`. El directorio temporal del usuario está lleno: 771 MB de 773, casi todo en la carpeta `quickshell` del escritorio. No lo he tocado. La maqueta se sirve con un proceso suelto en el puerto 4112, que no sobrevivirá a un reinicio del HP.
- **Carril de infraestructura:** su `arquitectura_aws.md` no existía aún al cerrar. Mi documento remite a él para redes, discos, copias y dominios.
- **No he escrito a nadie ni he tocado** `aporta-epi10.com`, Linear ni los repos de código.

## Siguiente paso

Revisar las nueve decisiones, poner las cifras y enviar a Carmen la propuesta con la maqueta. Si quieres, el siguiente encargo es montar el documento final de la propuesta con la marca, a partir de `estructura_propuesta.md`.
