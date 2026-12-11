# Contratos de integración futura

Estas rutas son una propuesta para la fase de backend; no están implementadas ni hacen llamadas de red en el prototipo.

| Ruta | Propósito | Reglas principales |
| --- | --- | --- |
| `POST /api/affinity` | Calcular señales de afinidad a partir de intereses y valores elegidos | Consentimiento explícito, explicación entendible, sin diagnósticos ni inferencias sensibles |
| `POST /api/translation` | Traducir un mensaje solicitado | No enviar mensajes a terceros sin consentimiento; conservar original y traducción separados |
| `POST /api/connections` | Solicitar o aceptar una conexión | Conversación privada habilitada solo tras aceptación mutua |
| `POST /api/reports` | Registrar una denuncia | Validar sesión, limitar abuso y crear un evento auditable |
| `POST /api/billing/webhook` | Recibir eventos de suscripción | Verificar firma en servidor y hacer el procesamiento idempotente |

Los Route Handlers deben validar sesión, autorización, límites de frecuencia y forma de datos en el servidor. Los tokens de proveedores nunca deben llevar el prefijo `NEXT_PUBLIC_` ni enviarse al navegador. No guardar conversaciones, fotos de identidad o fotos privadas en logs.
