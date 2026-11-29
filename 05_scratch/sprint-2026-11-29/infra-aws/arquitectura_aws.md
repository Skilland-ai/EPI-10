# Planta de EPI10 en AWS · Arquitectura

_29 nov 2026 · Skilland para EPI10 · Borrador para revisar con Raúl_

## En una frase

Dos servidores pequeños de **Amazon Lightsail en la región de España** (`eu-south-2`), en una cuenta de AWS a nombre de EPI10: uno para **Odoo 20 Enterprise** y otro para **la planta de casos** (orquestador y generador, que es donde están los datos de salud). Las copias van a **S3 cifrado con una clave de EPI10** y el correo sale por **Amazon SES**. Cuesta unos **36 € al mes** sin impuestos (detalle en la sección 8). La licencia de Odoo va aparte.

![Vista de pájaro · Planta de EPI10 en AWS](diagramas/planta-aws-vista-pajaro-claro.png)

_Versión oscura: `diagramas/planta-aws-vista-pajaro-oscuro.png`. Fuente editable: `diagramas/planta-aws-vista-pajaro.html`._

## 1. Qué se decide aquí y qué ya estaba decidido

**Ya decidido (reunión del 27 nov):**

- Cuenta de AWS de EPI10, aislada de Skilland y mantenible por otro proveedor.
- Odoo 20 Enterprise con licencia, instalado en esa cuenta.
- Cajas separadas. Los datos de salud nunca van a Odoo.
- Subdominio de `epi10.es`. Desaparece `aporta-epi10.com`.
- Unos 45 €/mes y el montaje antes de Navidad.

**Lo que propone este documento:**

- Región, servicio y tamaño de cada caja.
- Cómo se aíslan las cajas.
- Copias, correo y DNS.
- El coste.

## 2. Región: España (`eu-south-2`)

- **Datos en España.** Los informes nutrigenéticos son datos de salud, una categoría especial del RGPD. La región de España los deja en territorio español, que es lo más fácil de explicar a EPI10 y a un auditor.
- **Lightsail está disponible en `eu-south-2`.** Lo confirma la lista oficial de precios de AWS ([índice de regiones de Lightsail](https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AmazonLightsail/current/region_index.json), publicado el 13 nov 2026). Cuesta lo mismo que en Fráncfort.
- **Excepción, el correo:** SES no tiene servidor SMTP en `eu-south-2`. La [tabla oficial de endpoints de SES](https://docs.aws.amazon.com/general/latest/gr/ses.html) (consultada el 29 nov 2026) no lo incluye; en la UE, solo están Fráncfort, Irlanda, Londres, París y Estocolmo. Odoo envía por SMTP, así que **SES va en París (`eu-west-3`)**. Por ahí solo pasan avisos y correos al laboratorio, nunca informes.

## 3. Las cajas

### Por qué Lightsail y no EC2

Con el mismo tamaño, EC2 en España se sale del presupuesto. Lightsail incluye en su precio fijo el disco, la IP pública y 3-4 TB de tráfico.

| Opción (España, bajo demanda) | Qué incluye | USD/mes |
| --- | --- | --- |
| **Lightsail 4 GB + Lightsail 2 GB** (recomendada) | 2 vCPU cada una, 80 GB + 60 GB de SSD, IP pública y tráfico | **36,00** |
| EC2 t4g.medium + t4g.small | Además: 80 GB + 60 GB de gp3 (12,32 $) y dos IPv4 públicas (7,30 $) | 59,91 |
| Una sola Lightsail de 8 GB | Todo junto | 44,00 (sin separar las cajas) |

Fuentes, en la sección 8. En las Lightsail el precio por hora tiene un tope mensual: 0,03225 $/h para la de 4 GB, que se queda en 24 $ al mes.

**Lo que se pierde con Lightsail:**

- **CPU con ráfagas.** Rinde al 20 % sostenido por vCPU en los planes de 2 y 4 GB y acumula créditos para picos ([AWS, rendimiento base](https://docs.aws.amazon.com/lightsail/latest/userguide/baseline-cpu-performance.html), consultado el 29 nov 2026). Para 5-10 personas en Odoo y un generador que lanza unos pocos borradores al día, sobra.
- **No admite roles de IAM en la instancia.** Las copias y el correo usan claves de acceso de IAM con permisos mínimos (sección 6). No lo he visto escrito en la documentación de Lightsail: hay que confirmarlo en la consola el día del montaje.
- **Más adelante se puede pasar a EC2** exportando una instantánea, si EPI10 crece o el proveedor que lo herede lo prefiere.

### Caja 1 · Odoo (Lightsail 4 GB: 2 vCPU, 80 GB SSD, 4 TB de tráfico)

| Servicio | Memoria máxima | Qué hace |
| --- | --- | --- |
| Caddy | 192 MB | HTTPS de `app.epi10.es` y `odoo.app.epi10.es` |
| Puerta | 96 MB | La entrada única (`puerta/server.mjs`). Comprueba la cuenta contra Odoo |
| Portada | (la sirve Caddy) | Página de entrada estática |
| Odoo 20 Enterprise | 2,3 GB | 3 workers y 1 hilo de cron. Imagen propia con los addons de Enterprise (ver `ensayo_odoo20.md`) |
| PostgreSQL de Odoo | 1 GB | Solo escucha dentro de la caja |
| Swap | 2 GB en fichero | Colchón para actualizaciones de módulos y para construir la imagen |

**La puerta va en la caja de Odoo, no en la de salud.** Las cuentas son las de Odoo. Así, si cae la planta de casos, Pedro sigue trabajando en Odoo. Si cae Odoo, no entra nadie en ningún sitio, igual que hoy.

### Caja 2 · Planta de casos (Lightsail 2 GB: 2 vCPU, 60 GB SSD, 3 TB de tráfico)

| Servicio | Memoria máxima | Qué hace |
| --- | --- | --- |
| Caddy | 192 MB | HTTPS de `generador.app.epi10.es` y `panel.app.epi10.es`. Pregunta a la puerta de la caja 1 en cada petición |
| Orquestador (app) | 768 MB | Casos, generador de borradores, panel |
| PostgreSQL del orquestador | 384 MB | Casos, historial y borradores: **aquí están los datos de salud** |
| stripe-cli | 128 MB | Solo mientras haya compras de prueba |
| Swap | 2 GB en fichero | Para construir la imagen del orquestador |

Son los mismos límites de memoria que hoy en `aporta-epi10.com`, donde todo cabe en un solo VPS.

### Caja 3 (fase 2, no ahora)

La web y la app de clientes de febrero irán en su propia caja. Con una Lightsail de 2 GB (12 $) el total se queda en unos 47 € al mes. Si la web es estática, puede ir en S3 + CloudFront por céntimos. Se decide en el workshop de la fase 2.

## 4. Red y aislamiento

**Hacia fuera:**

- Cada caja tiene su **IP estática** (incluida en el plan; solo se cobra si se queda sin asignar).
- **Cortafuegos de Lightsail** en las dos cajas: abiertos 80 y 443 a todo el mundo. El 22 (SSH), solo desde las IP de quien mantenga, con clave y sin contraseña. Lo demás, cerrado.
- Desde fuera siguen cerrados, como hoy: `/jsonrpc`, `/xmlrpc` y `/web/database` de Odoo, y los webhooks.

**Entre las dos cajas:**

- El cortafuegos de Lightsail **no filtra el tráfico por IP privada**: «las reglas no afectan al tráfico que entra por la dirección IP privada» ([AWS, firewall de Lightsail](https://docs.aws.amazon.com/lightsail/latest/userguide/understanding-firewall-and-port-mappings-in-amazon-lightsail.html), consultado el 29 nov 2026).
- Por eso las cajas se hablan por un **túnel WireGuard** (`wg0`) y cada una tiene su cortafuegos (nftables) que solo deja pasar lo que toca:

| De → a | Puerto en `wg0` | Para qué |
| --- | --- | --- |
| Caja 2 → caja 1 | 8080 | La planta pregunta a la puerta quién es cada persona (`forward_auth`) |
| Caja 2 → caja 1 | 8069 | El orquestador lee y escribe casos en Odoo (JSON-RPC, usuario técnico) |
| Caja 1 → caja 2 | 3000 | Odoo avisa al orquestador (webhook) y «Borrar cliente» |

- El túnel cifra todo lo que pasa entre cajas y no depende de Lightsail: otro proveedor lo mueve tal cual.
- Los contenedores publican esos puertos **solo en la IP de `wg0`**, nunca en la pública.

**Qué datos viven en cada caja:**

| | Caja 1 (Odoo) | Caja 2 (planta) |
| --- | --- | --- |
| Contacto, etapa, tareas, cita, código del kit | Sí | Copia mínima para seguir el caso |
| Contabilidad de EPI10 y de Publiservic | Sí | No |
| PDF del laboratorio, borradores, informes | **No** (ver aviso) | Sí |
| Cuentas de las personas | Sí (son las de Odoo) | No |

> **⚠ Aviso, a corregir antes de migrar.** Hoy el generador deja el Word del borrador **adjunto en la ficha de Odoo** (`epi10-orquestador/src/modules/informes/integracion/word-en-odoo.ts`, del 25 nov). El Word no lleva el nombre, pero está colgado del caso de ese cliente: es un dato de salud y está en Odoo. Choca con la decisión del 27 nov. Propuesta: en la ficha, la tarjeta «Informe» abre o descarga el Word desde el generador, y ya no se guarda en Odoo. Además, se borran los Word adjuntos que haya. Es la decisión 3 de `informe.md`.

También conviene recordar en los trainings que las notas de la ficha de Odoo no llevan datos clínicos.

## 5. Dominio y DNS en `epi10.es`

**Cómo está hoy** (consulta pública de DNS, 29 nov 2026):

- La zona `epi10.es` la sirven **`dns1.publiservic.com` y `dns2.publiservic.com`**. Los registros los crea quien gestiona esos DNS (Publiservic, previsiblemente Alejandro), no AWS.
- La web (`epi10.es` y `www`) apunta a `217.76.130.142` (`llgn216.servidoresdns.net`).
- El correo de las personas es de Google (`MX 1 smtp.google.com`).
- El SPF solo incluye `_spf.serviciodecorreo.es`, no Google. No hay DMARC. No lo tocamos, pero se lo diremos a EPI10: hoy su correo puede caer en spam.

**Propuesta de nombres:** todo cuelga de `app.epi10.es`. Así la cookie de la entrada única (`PUERTA_DOMINIO=app.epi10.es`) no se envía a la web pública de EPI10 ni a otros subdominios.

| Nombre | Tipo | Valor | Para qué |
| --- | --- | --- | --- |
| `app.epi10.es` | A | IP estática de la caja 1 | Portada y entrada |
| `odoo.app.epi10.es` | A | IP estática de la caja 1 | Odoo |
| `generador.app.epi10.es` | A | IP estática de la caja 2 | Generador |
| `panel.app.epi10.es` | A | IP estática de la caja 2 | Vista técnica |
| `<token>._domainkey.epi10.es` (×3) | CNAME | `<token>.dkim.eu-west-3.amazonses.com` | Firma DKIM de SES (3 registros; los tokens los da SES) |
| `envios.epi10.es` | MX | `10 feedback-smtp.eu-west-3.amazonses.com` | «MAIL FROM» propio de SES (rebotes) |
| `envios.epi10.es` | TXT | `"v=spf1 include:amazonses.com ~all"` | SPF de ese subdominio |
| `_dmarc.epi10.es` | TXT | `"v=DMARC1; p=none; rua=mailto:<buzón de EPI10>"` | Recomendado. Solo informa, no bloquea |
| `app.epi10.es` | CAA | `0 issue "letsencrypt.org"` | Opcional |

- Los valores de SES salen de su documentación ([MAIL FROM](https://docs.aws.amazon.com/ses/latest/dg/mail-from.html) y [Easy DKIM](https://docs.aws.amazon.com/ses/latest/dg/send-email-authentication-dkim-easy.html), consultadas el 29 nov 2026). La zona DKIM depende de la región: con SES en París es `dkim.eu-west-3.amazonses.com`.
- **El SPF de la raíz (`epi10.es`) no se toca:** SES usa `envios.epi10.es` como remitente técnico. El correo de Google de EPI10 no se ve afectado.
- Los registros A, con TTL de 300 s durante la migración.
- `compra.aporta-epi10.com` (web de compra de prueba) **no se lleva** a AWS. La web de verdad es de la fase 2 (decisión 4 de `informe.md`).

## 6. Correo saliente: Amazon SES (París)

- **Remitente:** dominio `epi10.es` verificado en SES con Easy DKIM. Las direcciones las elige EPI10, p. ej. `odoo@epi10.es` o `no-responder@epi10.es`.
- **Odoo:** servidor de correo saliente `email-smtp.eu-west-3.amazonaws.com`, puerto 587 con STARTTLS. Usa credenciales SMTP de un usuario de IAM propio (`epi10-ses-smtp`), que **solo** puede `ses:SendRawEmail` desde la identidad `epi10.es`.
- **Así se podrá:**
  - mandar el correo automático al laboratorio al pedir el test (lo pidieron el 27 nov);
  - que funcione «He olvidado mi contraseña» (hoy no hay correo saliente).
- **Sandbox:** una cuenta nueva solo puede enviar a direcciones verificadas, con un máximo de 200 correos al día. La salida a producción se pide en la consola y AWS responde en un máximo de 96 h ([AWS, acceso de producción](https://docs.aws.amazon.com/ses/latest/dg/request-production-access.html), consultado el 29 nov 2026). **Se pide en cuanto se cree la identidad**, en asíncrono, después de la sesión de alta.

## 7. Copias de seguridad

Hoy hay una copia diaria cifrada con GPG en el VPS, que hermes-node se trae cada mañana (CON-570). En AWS se monta en **tres capas**, todas dentro de la cuenta de EPI10.

**1. Instantáneas automáticas de Lightsail**

- Diarias en las dos cajas. Lightsail conserva las 7 últimas ([AWS, instantáneas automáticas](https://docs.aws.amazon.com/lightsail/latest/userguide/amazon-lightsail-configuring-automatic-snapshots.html), consultado el 29 nov 2026).
- Sirven para recuperar una caja entera en minutos.
- **Ojo:** si se borra la instancia, se borran sus instantáneas automáticas.

**2. Copia lógica cada noche a S3** (lo que ya hace `copia-epi10.sh`, adaptado):

- Volcados de las dos bases y el filestore de Odoo, con sumas SHA-256 y comprobación de lectura (`pg_restore -l`).
- **Cifrados con GPG con una clave nueva de EPI10.** En las cajas solo está la pública. La privada se genera en la sesión y la guarda EPI10 en su gestor de contraseñas; Skilland guarda una copia sellada si EPI10 quiere (decisión 6).
- Se suben a un bucket de S3 en España:
  - acceso público bloqueado;
  - versionado y **Object Lock** de 35 días: nadie puede borrarlas antes de tiempo, ni siquiera con las claves de la caja;
  - cifrado en el servidor con una **clave de KMS de la cuenta de EPI10**.
- Cada caja sube con su propio usuario de IAM, que **solo puede escribir** (`s3:PutObject` en su prefijo). No puede leer ni borrar: si alguien entra en la caja, no destruye las copias.
- **Retención, la de hoy:**
  - las diarias, 35 días;
  - la del día 1 de cada mes, 400 días; pasa a Glacier Instant Retrieval a los 30 días.

**3. Fuera de la cuenta, opcional**

- Hoy hermes-node (de Skilland) guarda copia de todo.
- Con la decisión de aislar, propongo **dejar de traerlas** cuando se apague `aporta-epi10.com`. A cambio, una réplica del bucket en París (pocos céntimos más).
- Lo decide Raúl (decisión 6).

**Prueba de restauración:** una vez al mes en hermes-node, con la clave privada de EPI10 descifrando en el equipo de quien la hace. El procedimiento es el de hoy, `restaurar-epi10.sh prueba`.

## 8. Coste mensual

Precios **bajo demanda y sin impuestos**, en USD (AWS factura en dólares por defecto). Cambio del BCE del 27 nov 2026: **1 € = 1,0957 $** ([API del BCE](https://data-api.ecb.europa.eu/service/data/EXR/D.USD.EUR.SP00.A?lastNObservations=1&format=csvdata), consultada el 29 nov 2026).

| Concepto | Supuesto | Precio unitario | USD/mes | €/mes |
| --- | --- | --- | --- | --- |
| Lightsail 4 GB, caja 1 | 24 h × 30 días | 0,03225 $/h (tope del plan: 24 $) | 24,00 | 21,90 |
| Lightsail 2 GB, caja 2 | 24 h × 30 días | 0,01612 $/h (tope del plan: 12 $) | 12,00 | 10,95 |
| Instantáneas de Lightsail | ~30 GB de instantáneas entre las dos (estimado) | 0,05 $/GB-mes | 1,50 | 1,37 |
| S3 Standard (copias) | ~20 GB con la retención y Publiservic dentro (estimado) | 0,023 $/GB-mes | 0,46 | 0,42 |
| Peticiones a S3 | ~3.000 PUT al mes | 0,0053 $/1.000 | 0,02 | 0,02 |
| KMS, clave propia de EPI10 | 1 clave | 1 $/clave-mes | 1,00 | 0,91 |
| SES (París) | ~2.000 correos al mes | 0,0001 $/correo | 0,20 | 0,18 |
| Tráfico de salida | Dentro de los 4 + 3 TB incluidos | 0 | 0 | 0 |
| IP públicas | Incluidas en los planes de Lightsail | 0 | 0 | 0 |
| AWS Budgets (alarma de coste) | Presupuestos sin acciones | 0 | 0 | 0 |
| **Total** | | | **39,18** | **≈ 35,76** |

- **Margen:** unos 9 € hasta los 45 €. Llega para la caja de la fase 2 si es de 1 GB (7 $). Con una de 2 GB, el total sube a unos 47 €.
- **Impuestos:** EPI10 está en Canarias (IGIC, fuera del IVA de la UE). No he verificado cómo factura AWS a una empresa canaria; se verá en la primera factura.
- **Créditos:** según la reunión, Raúl consiguió por el Startup Program que no paguen la cuota de 3.200 €. Si además hay créditos de AWS Activate, este coste baja a 0 mientras duren. No lo tengo por escrito.

**Fuentes** (lista oficial de precios de AWS, consultada el 29 nov 2026):

- Lightsail, España: [`AmazonLightsail/current/eu-south-2/index.json`](https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AmazonLightsail/current/eu-south-2/index.json), publicado el 13 nov 2026. Incluye las instantáneas (0,05 $/GB-mes) y la IP estática sin asignar (0,005 $/h).
- S3, España: [`AmazonS3/current/eu-south-2/index.json`](https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AmazonS3/current/eu-south-2/index.json), del 27 nov 2026.
- KMS, España: [`awskms/current/eu-south-2/index.json`](https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/awskms/current/eu-south-2/index.json), del 25 nov 2026.
- SES, París: [`AmazonSES/current/eu-west-3/index.json`](https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AmazonSES/current/eu-west-3/index.json), del 4 nov 2026.
- AWS Budgets: [`AWSBudgets/current/index.json`](https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AWSBudgets/current/index.json), del 11 sep 2026.
- EC2, España (comparativa): datos de la página de precios de EC2 (`b0.p.awsstatic.com/pricing/2.0/meteredUnitMaps/ec2/USD/current/ec2-ondemand-without-sec-sel/EU (Spain)/Linux/index.json`), del 24 nov 2026:
  - t4g.medium a 0,0368 $/h;
  - t4g.small a 0,0184 $/h;
  - gp3 a 0,088 $/GB-mes;
  - IPv4 pública a 0,005 $/h.
- Los JSON descargados se guardaron en el scratchpad de la sesión. Antes de contratar, conviene repasarlos en la [calculadora de AWS](https://calculator.aws/).

**La licencia de Odoo va aparte** (no es de AWS). Plan **Personalizado**, el único que permite instalarlo en un servidor propio y el que exige tener varias empresas (EPI10 y Publiservic):

- **22,90 €** por usuario y mes con pago anual, durante los primeros 12 meses;
- **27,90 €** a partir del segundo año;
- usuario ligero, a **4,90 €**.

Detalle y fuente en `checklist_sesion_contratacion.md`.

## 9. Detalle técnico

```mermaid
flowchart LR
  subgraph Internet
    N[Navegador del equipo]
    A[(API de Anthropic)]
    OS[(Odoo S.A. · licencia)]
    DNS[(DNS epi10.es · Publiservic)]
  end
  subgraph AWS["Cuenta AWS de EPI10"]
    subgraph ES["eu-south-2 · España"]
      subgraph C1["Caja 1 · Lightsail 4 GB"]
        CA1[Caddy :443]
        PU[Puerta :8080]
        OD[Odoo 20 EE :8069]
        PG1[(PostgreSQL Odoo)]
      end
      subgraph C2["Caja 2 · Lightsail 2 GB"]
        CA2[Caddy :443]
        APP[Orquestador + generador :3000]
        PG2[(PostgreSQL orquestador)]
        SC[stripe-cli]
      end
      S3[(S3 copias · Object Lock · SSE-KMS)]
      KMS[KMS · clave de EPI10]
      SNAP[(Instantáneas Lightsail ×7)]
    end
    subgraph FR["eu-west-3 · París"]
      SES[SES · SMTP]
    end
  end
  N -->|app. y odoo.app.epi10.es| CA1
  N -->|generador. y panel.app.epi10.es| CA2
  CA1 --> PU --> OD --> PG1
  CA1 --> OD
  CA2 -->|forward_auth por wg0| PU
  CA2 --> APP --> PG2
  APP -->|JSON-RPC por wg0| OD
  OD -->|webhook por wg0| APP
  APP -->|PDF sin nombres| A
  OD -->|SMTP 587| SES
  OD -.->|registro de la suscripción| OS
  C1 -.->|copia nocturna GPG| S3
  C2 -.->|copia nocturna GPG| S3
  S3 --- KMS
  C1 -.- SNAP
  C2 -.- SNAP
  SC -->|eventos de prueba| APP
```

## 10. Riesgos y lo que falta por confirmar

| Riesgo | Qué hacemos |
| --- | --- |
| 4 GB se quedan cortos al migrar Publiservic (base y adjuntos grandes) | Se mide con la copia de Alejandro (`plantilla_presupuesto_migracion_publiservic.md`). Si hace falta, se sube la caja 1 a 8 GB (44 $/mes). En Lightsail se hace desde una instantánea, en unos minutos de corte |
| CPU con ráfagas: la migración de Publiservic y el primer arranque de Enterprise gastan créditos | La migración se hace fuera de horas y se vigila la gráfica de créditos de la consola |
| Lightsail sin roles de IAM | Claves de acceso por función, con permisos mínimos y rotación anual (checklist) |
| Construir la imagen del orquestador en 2 GB | Con 2 GB de swap funciona (hoy se construye en el VPS). Si molesta, se construye fuera y se sube la imagen |
| DNS en manos de Publiservic | Pedir los registros con una semana de margen y TTL bajo (checklist) |
| El Word del informe vive hoy en Odoo | Sacarlo antes de migrar (aviso de la sección 4) |
| Enterprise necesita salida a `services.odoo.com` para registrar la suscripción | Salida a Internet permitida en la caja 1 (ya lo está por defecto) |
