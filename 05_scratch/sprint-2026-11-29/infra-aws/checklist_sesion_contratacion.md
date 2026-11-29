# Sesión de contratación: AWS y Odoo · checklist

_29 nov 2026 · Para la reunión con Carmen (EPI10), la semana del 30 nov, antes del puente. Duración: 30 min._

**Quién:** Carmen, con la tarjeta de EPI10, y Raúl (Skilland), que guía.

**En la sesión se contratan solo dos cosas:**

1. **La cuenta de AWS de EPI10**, con su tarjeta.
2. **Una licencia de Odoo Enterprise.** Si luego hacen falta más usuarios, se añaden.

El dominio, las cajas, el correo y lo demás se piden y se montan después, en asíncrono (al final). Skilland no paga nada ni mete ninguna tarjeta.

## Antes de la sesión (EPI10, 5 min, un día antes)

- [ ] **Un buzón de grupo de EPI10 para AWS**, p. ej. `aws@epi10.es`.
  - En Google Workspace, un grupo o un alias que reciban al menos Carmen y Tomás.
  - AWS recomienda un buzón de grupo para la cuenta raíz, no el de una persona ([buenas prácticas de la cuenta raíz](https://docs.aws.amazon.com/IAM/latest/UserGuide/root-user-best-practices.html), consultadas el 29 nov 2026).
- [ ] **Un buzón para Odoo**, p. ej. `odoo@epi10.es` (o el mismo). Recibe facturas y renovaciones.
- [ ] **Gestor de contraseñas de EPI10**, el que usen, con una carpeta compartida entre Carmen y Tomás.
- [ ] **Móvil de Carmen** con una app autenticadora. Si se puede, un segundo dispositivo (el de Tomás o una llave de seguridad).
- [ ] **Datos fiscales de EPI10** (razón social, CIF, dirección y teléfono) y **tarjeta de empresa**.

## En la sesión

### A. Cuenta de AWS (18 min)

1. **Alta en [aws.amazon.com](https://aws.amazon.com/) ▸ «Crear una cuenta».** (4 min)
   - Correo: `aws@epi10.es`.
   - Nombre de la cuenta: `EPI10 Plataforma`.
   - Tipo «Empresa», con los datos fiscales de EPI10.
   - Tarjeta de EPI10 y verificación por SMS o llamada.
   - Plan de soporte: **Básico** (gratuito).
2. **Contraseña de la raíz** generada por el gestor de contraseñas y guardada allí. (1 min)
3. **MFA en la raíz.** Menú de la cuenta ▸ «Credenciales de seguridad» ▸ «Asignar dispositivo MFA». (4 min)
   - Primero el móvil de Carmen; si está, el segundo dispositivo. AWS admite hasta 8 y recomienda más de uno.
   - **La raíz no se vuelve a usar en el día a día.**
4. **Activar la región de España.** «Configuración de la cuenta» ▸ «Regiones de AWS» ▸ **Europa (España) `eu-south-2`** ▸ «Habilitar». (1 min)
   - Hay que activarla a mano ([tabla oficial de regiones](https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions.html), consultada el 29 nov 2026).
5. **Dejar que IAM vea la facturación.** «Configuración de la cuenta» ▸ «Acceso de usuarios y roles de IAM a la información de facturación» ▸ activar. (30 s)
6. **Usuario de IAM de EPI10:** `epi10-admin`, de Carmen. (2 min)
   - Consola ▸ IAM ▸ Usuarios ▸ Crear.
   - Política `AdministratorAccess`, acceso a la consola y MFA en el primer inicio de sesión.
   - Es la cuenta de EPI10 para todo lo que no sea la raíz.
7. **Usuario de IAM de Skilland:** `skilland-mantenimiento`. (4 min)
   - Acceso a la consola, con contraseña que se cambia en el primer inicio y MFA obligatorio. Sin claves de acceso.
   - Política propia `Skilland-Mantenimiento`: el JSON del anexo, con el número de la cuenta.
   - La contraseña inicial se la pasa Carmen a Raúl por el gestor de contraseñas, no por correo.
8. **Contactos alternativos**, en «Configuración de la cuenta»: facturación, Carmen; seguridad y operaciones, Carmen y Skilland. (1 min)

### B. Una licencia de Odoo Enterprise (10 min)

**La modalidad:** **Odoo Enterprise, plan «Personalizado», con facturación anual y alojamiento «On-premise»**, con **1 usuario**.

- **Es la única que permite instalarlo en un servidor propio.** En la web de precios:
  - el plan Estándar solo funciona en Odoo Online;
  - el Personalizado admite «Odoo Online / Odoo.sh / On-premise»;
  - la opción «On-premise» solo aparece con la **facturación anual**.
- La web lo explica así: «Con el plan personalizado, puedes [...] descarga Odoo Enterprise y alójalo tú mismo».
- **Es también el plan que pide Odoo para varias empresas** en una base, como EPI10 y Publiservic: «Si instalas Studio o añades empresas a tu base de datos, pasarás automáticamente al plan Personalizado».

**Precio** (sin impuestos), tal como sale en [odoo.com/es_ES/pricing](https://www.odoo.com/es_ES/pricing), consultada el **29 nov 2026** desde una conexión en España:

| Plan | Anual (por usuario y mes) | Mensual (por usuario y mes) | Dónde se aloja |
| --- | --- | --- | --- |
| Estándar | 11,90 € el primer año (después, 14,90 €) | 14,80 € (después, 18,60 €) | Solo Odoo Online |
| **Personalizado** | **22,90 € el primer año (después, 27,90 €)** | 27,90 € (después, 33,90 €) | Odoo Online, Odoo.sh o **On-premise (solo anual)** |
| Usuario ligero | 4,90 € | | Gastos, ausencias, fichajes y evaluaciones propias |

- El descuento «es válido durante 12 meses, para las licencias de usuario adquiridas inicialmente».
- Odoo ajusta el precio al país desde el que se consulta: el que vale es el del configurador el día de la compra.

**Con 1 usuario:**

- 22,90 € × 12 = **274,80 €** el primer año;
- 27,90 € × 12 = **334,80 €** a partir del segundo.

**Lo que hay que saber de una sola licencia:**

- Según el [contrato de suscripción de Odoo Enterprise 20.0](https://www.odoo.com/documentation/20.0/legal/terms/enterprise.html) (consultado el 29 nov 2026), cuenta como usuario toda cuenta activa que no sea ligera ni de portal.
- En el Odoo de hoy entran al menos Carmen, Aitor y Andrea, y además existen `admin` (Skilland) y el usuario técnico `epi10-integracion`. Con una sola licencia, el resto se paga en cuanto se activen.
- Si se supera lo contratado, el contrato da **30 días** para ampliar la suscripción o desactivar cuentas. Después se cobra la diferencia. Es lo previsto: «si luego hacen falta más, se añaden».
- Que el usuario técnico cuente o no, no lo dice el contrato. Se pregunta a Odoo al comprar (paso 11).

**Pasos:**

9. **[odoo.com/es_ES/pricing-configurator](https://www.odoo.com/es_ES/pricing-configurator?plan=custom)** ▸ «Personalizado». (6 min)
   - Facturación **anual**, alojamiento **On-premise**, **1 usuario**, país España.
   - La cuenta de odoo.com se crea con `odoo@epi10.es` y los datos fiscales de EPI10.
   - Se paga con la tarjeta de EPI10.
   - **Antes de pagar, comprobar en pantalla:** 22,90 € por usuario, «On-premise» y el total anual. Guardar el presupuesto en PDF.
10. **Código de suscripción** (portal de odoo.com ▸ «Mis suscripciones»), al gestor de contraseñas. (1 min)
    - Con él se registra la base de datos y se descarga Enterprise.
    - Odoo admite una base de datos de producción por código.
11. **Una pregunta en el chat de Odoo, si da tiempo:** ¿el usuario técnico de la API (`epi10-integracion`) cuenta como usuario? (2 min)

### C. Cierre (2 min)

12. Comprobar que el gestor de contraseñas tiene:
    - raíz de AWS y su MFA;
    - `epi10-admin`;
    - contraseña inicial de `skilland-mantenimiento`;
    - cuenta de odoo.com y código de suscripción.
13. Dar a Skilland acceso al código de suscripción (entrada compartida del gestor, o el correo de Skilland como contacto en el portal de odoo.com). Lo necesitamos para descargar Enterprise y registrar la base.

## Después de la sesión, en asíncrono

Lo hace Skilland con `skilland-mantenimiento`, salvo donde se dice otra cosa.

| Qué | Quién | Cuándo |
| --- | --- | --- |
| Alarma de gasto: presupuesto mensual de 50 USD (unos 45 €), con avisos al 80 % real y al 100 % previsto a `aws@epi10.es` y a Skilland. Un presupuesto sin acciones no cuesta nada ([precios de AWS Budgets](https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AWSBudgets/current/index.json), consultados el 29 nov 2026) | Skilland | El mismo día |
| Las dos cajas de Lightsail en España (`epi10-odoo`, 4 GB; `epi10-planta`, 2 GB), sus IP estáticas y las instantáneas automáticas | Skilland | El mismo día |
| Identidad `epi10.es` en SES (París), MAIL FROM `envios.epi10.es` y solicitud de acceso de producción. AWS responde en un máximo de 96 h ([acceso de producción de SES](https://docs.aws.amazon.com/ses/latest/dg/request-production-access.html), consultado el 29 nov 2026) | Skilland | El mismo día |
| **Petición de DNS** a quien gestiona `epi10.es` (hoy, servidores de Publiservic). Registros en `arquitectura_aws.md`, sección 5. Texto en el anexo 2 | Raúl la envía; la ejecuta Publiservic | En cuanto haya IP y tokens de SES. Plazo pedido: 48 h |
| Usuarios de servicio (`/epi10-servicios/`: copias y SMTP), bucket de copias con Object Lock y clave de KMS | Skilland | Al empezar el montaje |
| Clave GPG nueva de las copias de EPI10. La privada va al gestor de EPI10 | Skilland, con Carmen | Al empezar el montaje |
| Más licencias de Odoo, cuando se sepa quién lo usará (incluido Publiservic) | Carmen, en el portal de odoo.com | Antes de dar de alta a la segunda persona |
| Montaje y migración | Skilland | `runbook_migracion.md` |

## Anexo 1 · Política `Skilland-Mantenimiento`

Permisos mínimos razonables:

- **Puede:**
  - gestionar las cajas de Lightsail en España, el bucket de copias y SES en París;
  - crear la alarma de gasto y ver costes y métricas;
  - crear y mantener **solo** los usuarios de servicio de la ruta `/epi10-servicios/`.
- **No puede:**
  - tocar usuarios de personas ni permisos de otros;
  - borrar la clave de KMS ni saltarse el Object Lock;
  - cambiar la cuenta, la facturación ni comprar compromisos;
  - trabajar en otras regiones.
- Sin MFA no puede hacer nada, salvo configurar el suyo.

Sustituir `<ID-CUENTA>` por el número de la cuenta (12 cifras, arriba a la derecha de la consola).

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "SoloConMFA",
      "Effect": "Deny",
      "NotAction": [
        "iam:CreateVirtualMFADevice", "iam:EnableMFADevice", "iam:ListMFADevices",
        "iam:ListVirtualMFADevices", "iam:ResyncMFADevice", "iam:GetUser",
        "iam:ChangePassword", "iam:GetAccountPasswordPolicy", "sts:GetSessionToken"
      ],
      "Resource": "*",
      "Condition": { "BoolIfExists": { "aws:MultiFactorAuthPresent": "false" } }
    },
    {
      "Sid": "SuPropioMFAYClave",
      "Effect": "Allow",
      "Action": [
        "iam:CreateVirtualMFADevice", "iam:EnableMFADevice", "iam:ListMFADevices",
        "iam:ResyncMFADevice", "iam:GetUser", "iam:ChangePassword",
        "iam:CreateAccessKey", "iam:DeleteAccessKey", "iam:UpdateAccessKey", "iam:ListAccessKeys"
      ],
      "Resource": [
        "arn:aws:iam::<ID-CUENTA>:user/skilland-mantenimiento",
        "arn:aws:iam::<ID-CUENTA>:mfa/*"
      ]
    },
    {
      "Sid": "LightsailEnEspana",
      "Effect": "Allow",
      "Action": "lightsail:*",
      "Resource": "*",
      "Condition": { "StringEquals": { "aws:RequestedRegion": "eu-south-2" } }
    },
    {
      "Sid": "BucketDeCopias",
      "Effect": "Allow",
      "Action": [
        "s3:CreateBucket", "s3:ListBucket", "s3:GetObject", "s3:PutObject",
        "s3:GetBucket*", "s3:PutBucketVersioning", "s3:PutBucketPublicAccessBlock",
        "s3:PutEncryptionConfiguration", "s3:PutLifecycleConfiguration",
        "s3:PutBucketObjectLockConfiguration", "s3:GetObjectRetention",
        "s3:ListBucketVersions", "s3:GetObjectVersion", "s3:PutBucketPolicy",
        "s3:PutReplicationConfiguration"
      ],
      "Resource": ["arn:aws:s3:::epi10-copias-*", "arn:aws:s3:::epi10-copias-*/*"]
    },
    {
      "Sid": "CorreoEnParis",
      "Effect": "Allow",
      "Action": "ses:*",
      "Resource": "*",
      "Condition": { "StringEquals": { "aws:RequestedRegion": "eu-west-3" } }
    },
    {
      "Sid": "ClaveKMSUsoYAlta",
      "Effect": "Allow",
      "Action": [
        "kms:CreateKey", "kms:CreateAlias", "kms:DescribeKey", "kms:ListKeys", "kms:ListAliases",
        "kms:GetKeyPolicy", "kms:Encrypt", "kms:Decrypt", "kms:GenerateDataKey", "kms:TagResource",
        "kms:EnableKeyRotation", "kms:GetKeyRotationStatus"
      ],
      "Resource": "*",
      "Condition": { "StringEquals": { "aws:RequestedRegion": "eu-south-2" } }
    },
    {
      "Sid": "UsuariosDeServicio",
      "Effect": "Allow",
      "Action": [
        "iam:CreateUser", "iam:GetUser", "iam:TagUser",
        "iam:CreateAccessKey", "iam:DeleteAccessKey", "iam:UpdateAccessKey", "iam:ListAccessKeys",
        "iam:PutUserPolicy", "iam:GetUserPolicy", "iam:ListUserPolicies", "iam:DeleteUserPolicy"
      ],
      "Resource": "arn:aws:iam::<ID-CUENTA>:user/epi10-servicios/*"
    },
    {
      "Sid": "AlarmaDeGasto",
      "Effect": "Allow",
      "Action": ["budgets:ModifyBudget", "budgets:ViewBudget", "budgets:Describe*"],
      "Resource": "*"
    },
    {
      "Sid": "VerCostesYMetricas",
      "Effect": "Allow",
      "Action": [
        "ce:Get*", "ce:Describe*", "cloudwatch:Get*", "cloudwatch:List*",
        "cloudwatch:PutMetricAlarm", "logs:Get*", "logs:Describe*", "logs:FilterLogEvents",
        "iam:ListUsers"
      ],
      "Resource": "*"
    },
    {
      "Sid": "NuncaEsto",
      "Effect": "Deny",
      "Action": [
        "kms:ScheduleKeyDeletion", "kms:DisableKey", "kms:PutKeyPolicy",
        "s3:DeleteBucket", "s3:BypassGovernanceRetention", "s3:PutObjectLegalHold",
        "account:*", "organizations:*", "billing:*", "payments:*", "savingsplans:*",
        "iam:DeleteUser", "iam:AttachUserPolicy", "iam:CreateRole", "iam:PassRole",
        "iam:CreatePolicy", "iam:CreatePolicyVersion", "iam:CreateLoginProfile",
        "iam:UpdateLoginProfile", "iam:AddUserToGroup"
      ],
      "Resource": "*"
    }
  ]
}
```

**Riesgo que queda:** Skilland puede poner una política en línea a los usuarios de `/epi10-servicios/`. En teoría, podría darles más permisos de los debidos. Esos usuarios no tienen acceso a la consola (`iam:CreateLoginProfile` está denegado), pero sus claves sí podrían usarse. Si EPI10 prefiere cerrarlo, Carmen pone esas políticas el día del montaje (están en `arquitectura_aws.md`, sección 7) y se quita `iam:PutUserPolicy` de aquí.

## Anexo 2 · Texto de la petición de DNS (para después, en asíncrono)

> Asunto: EPI10 · Registros DNS en epi10.es para la nueva plataforma
>
> Hola, Alejandro:
>
> EPI10 lleva su plataforma de trabajo a su cuenta de AWS y la publicará en `app.epi10.es`. ¿Podéis crear en la zona `epi10.es` estos registros? TTL de 300 s en los A, por favor.
>
> - `app.epi10.es` A `<IP caja 1>`
> - `odoo.app.epi10.es` A `<IP caja 1>`
> - `generador.app.epi10.es` A `<IP caja 2>`
> - `panel.app.epi10.es` A `<IP caja 2>`
> - `<token1>._domainkey.epi10.es` CNAME `<token1>.dkim.eu-west-3.amazonses.com` (y los otros dos tokens)
> - `envios.epi10.es` MX `10 feedback-smtp.eu-west-3.amazonses.com`
> - `envios.epi10.es` TXT `"v=spf1 include:amazonses.com ~all"`
> - Recomendado: `_dmarc.epi10.es` TXT `"v=DMARC1; p=none; rua=mailto:aws@epi10.es"`
>
> No tocamos la web, el correo de Google ni el SPF de `epi10.es`. Aparte, os comento que ese SPF no incluye Google (`include:_spf.google.com`), y el correo de EPI10 puede acabar en spam.
>
> ¿Nos confirmáis cuando estén? Gracias.
