# CARNIVAL — Where Minds Meet

Primera fase: prototipo responsive de interfaz y navegación, con perfiles y conversaciones de demostración. No conecta autenticación, IA, traducción, mensajería, pagos ni almacenamiento real.

## Arquitectura propuesta

- **Web:** Next.js App Router y TypeScript. Vercel detecta Next.js desde `package.json` y configura el build de forma automática.
- **Interfaz:** componentes accesibles y estilos CSS propios. Las pantallas consumen datos demo desde `lib/demo-data.ts`; esa capa se reemplazará por servicios tipados cuando exista backend.
- **Backend futuro:** Route Handlers de Next.js para afinidad y traducción asistidas por IA, conexiones mutuas, conversaciones y moderación. Las claves y credenciales permanecerán en el servidor y se configurarán como variables privadas en Vercel.
- **Identidad y datos:** integrar autenticación por Apple, Google y correo junto con una base de datos relacional con políticas de acceso por usuario. Verificación privada de identidad y fotos requerirán almacenamiento privado y autorización mutua antes de revelar contenido.
- **Pagos:** proveedor de suscripciones con webhooks verificados en servidor. Free y Premium conservan el mismo precio sin importar género.
- **Móvil:** mantener la lógica y los contratos de dominio fuera de la interfaz para reutilizarlos más adelante en una app móvil.

## Estructura

```text
app/                 Rutas, layout global y estilos
components/           Interfaz interactiva del prototipo
lib/                  Tipos y datos de demostración
docs/                 Contratos y fases futuras
```

## Fases de desarrollo

1. **Diseño y navegación:** shell responsive, descubrimiento, perfiles con máscaras, conexiones, mensajes demo, Ágora, preferencias y configuración.
2. **Identidad y backend:** modelo de perfil, preferencias, autenticación y persistencia con controles de acceso.
3. **Conexiones y comunicación:** afinidad explicable sin diagnósticos, aceptación mutua, chat y traducción bajo demanda.
4. **Confianza y privacidad:** bloqueo, denuncias, moderación, verificación privada e intercambio de fotos con permiso mutuo.
5. **Monetización y lanzamiento:** suscripciones, pruebas de seguridad, accesibilidad, observabilidad y preparación móvil.

## Desarrollo local

Se requiere Node.js 20.9 o posterior. Tras aprobar la instalación de dependencias, ejecutar `npm install`, `npm run dev` y abrir `http://localhost:3000`.

## Despliegue en Vercel

Importar este repositorio en Vercel y conservar el preset **Next.js** y el comando de build `npm run build`. Las variables de servicios se añadirán al proyecto de Vercel al implementar esas integraciones; no hay secretos ni llamadas reales en esta fase. Los precios de demostración son USD 7.99 al mes y USD 59.99 al año.
