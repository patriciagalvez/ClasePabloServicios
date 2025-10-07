## Resumen rápido

Este repositorio es una aplicación Angular (CLI v20.x). Lee los archivos clave antes de editar: `src/app/app.ts`, `src/app/app.routes.ts`, `src/app/app.config.ts` y `src/app/services/auth.ts`.

## Arquitectura y flujo principal

- Entrypoint: `src/main.ts` -> `App` (`src/app/app.ts`) que monta `RouterOutlet`.
- Enrutamiento: `src/app/app.routes.ts` define rutas y dos layouts principales: `layouts/principal/principal` y `layouts/auth/layoutLogin`.
- Configuración de la app: `src/app/app.config.ts` usa `ApplicationConfig` y `provideRouter(routes)` para registrar rutas.
- Estado / autenticación: `src/app/services/auth.ts` expone `BehaviorSubject` como observables (`nombreObservable`, `usuarioObservable`). Componentes se suscriben (ej. `App.ngOnInit`) y el login emite nuevos valores.
- Componentes: varios componentes usan la propiedad `imports: [...]` en el decorator y algunos son `standalone: true` (ej. `src/app/pages/login/login.ts`). Observa el patrón de importar componentes usados en templates.

## Convenciones de código del proyecto (importante)

- Metadatos de componentes: muchos componentes usan `templateUrl` y `styleUrl` (forma singular); no reemplazar automáticamente por `template`/`styleUrls` sin revisar.
- Uso de rxjs: el servicio `Auth` prefiere `BehaviorSubject` para compartir estado. Si añades nuevos servicios, sigue este patrón cuando quieras estado compartido.
- Señales: el componente raíz usa `signal` de `@angular/core` (`title = signal('PROYECTO')`). Considera compatibilidad con APIs reactivas modernas.
- Nombres y comentarios en español: el código contiene comentarios y variables en español; mantén consistencia si agregas nuevos mensajes/variables.

## Flujo típico al implementar una funcionalidad relacionada con auth / navegación

1. Añadir/actualizar la lógica de login en `src/app/services/auth.ts`. Actualmente `login()` simula un backend y emite a `nombre` y `usuario`.
2. Componentes que consumen estado: suscribirse a `nombreObservable` / `usuarioObservable` o usar `async` donde proceda.
3. Redirecciones: usar `Router.navigate([...])` (ej. `Login.login()` navega a `/productos`).

## Comandos y flujo de desarrollo

- Desarrollo local: `ng serve` (equivalente: `npm start` si el script existe). Abre `http://localhost:4200/`.
- Build producción: `ng build`.
- Tests: `ng test` (Karma). También existe tarea de workspace `npm: test`.

## Pautas específicas para agentes AI

- Antes de cambiar estructura de componentes revisa `app.routes.ts` y `app.config.ts` para no romper el enrutado.
- Mantén las propiedades de metadata tal como están (`styleUrl`, `imports`, `standalone`) a menos que el cambio sea intencional y aprobado manualmente.
- Para nuevas llamadas a backend, crea un servicio separado bajo `src/app/services/` y registra `providedIn: 'root'` (seguir patrón `Auth`). Usa `HttpClient` y actualiza `package.json` si agregas nuevas dependencias.
- Evita eliminar suscripciones existentes en `App.ngOnInit`; en lugar de eso, actualiza el payload que el `Auth` emite para mantener compatibilidad.

## Ejemplos concretos (referencias rápidas)

- Suscripción de ejemplo: `src/app/app.ts` — escucha `nombreObservable` y `usuarioObservable`.
- Ruta y layout: `src/app/app.routes.ts` — rutas principales, children y titles.
- Configuración angular moderna: `src/app/app.config.ts` — `provideZoneChangeDetection({ eventCoalescing: true })` está activado.

## Qué evitar

- No transformar automáticamente `styleUrl` en `styleUrls` ni `templateUrl` en `template` durante cambios masivos.
- No asumir que `Auth.login` llama a un backend real: actualmente es mock. Si implementas HTTP, hazlo en un nuevo PR separado y documenta el cambio.

Por favor, dime si quieres que añada ejemplos de PRs, lints o tests automáticos, o si algo está incompleto en estas instrucciones