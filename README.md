# I Rally & Concentración Histórica Classic Motor (DIW-T1-32)

Frontend de la plataforma web oficial del I Rally & Concentración Histórica Classic Motor.
Trabajo evaluable DIW-T1 · Joyfe · DAW · Navidad 2026/2027.

## Enlaces

- Repositorio público: https://github.com/Trastindi/DIW-T1-32
- Aplicación desplegada en producción: https://trastindi.github.io/DIW-T1-32/

## Tecnologías y decisiones

- Angular (solo Standalone Components) con `provideRouter`: `/home`, `/catalogue`, `/catalogue/:id`, `/schedule`, `/register` y `/guia-estilo`.
- Signals (`signal`, `computed`) para el filtrado en tiempo real del catálogo (texto, categoría y potencia mínima).
- Mapa del itinerario con Leaflet y OpenStreetMap (`schedule.ts`), con carga diferida de la ruta.
- Datos desde un JSON local: `public/data/coches.json`, leído con `HttpClient`.
- SCSS modular en `src/styles/` con tokens centralizados en `_variables.scss` (colores, fuentes, espaciados, puntos de ruptura). Sin frameworks CSS.
- Metodología BEM, con un máximo de 3 niveles de anidamiento en SCSS.
- Mobile-first con media queries en 375px, 768px y 1440px (mixins en `_mixins.scss`).
- HTML5 semántico, `lang="es"`, `alt` en todas las imágenes y `:focus-visible` global.
- Formulario de inscripción con Reactive Forms y validación de campos.

## Ejecución local

```bash
npm install
npm start      # http://localhost:4200
npm run build
npm test
```

## Despliegue

GitHub Pages mediante GitHub Actions (`.github/workflows/deploy.yml`), con `404.html` como fallback de rutas.
También se incluye `vercel.json` para desplegar en Vercel.

## Declaración de uso de herramientas de apoyo e Inteligencia Artificial

- Herramientas consultadas: asistente de IA (Perplexity Computer) y documentación oficial de Angular.
- Áreas con asistencia: migración a SCSS y tokens, estructura BEM, filtro con Signals en el catálogo, formulario reactivo, guía de estilo, tests y configuración de despliegue. Los datos de potencia y categoría de los vehículos son aproximados.
- Validaciones realizadas: compilación de producción sin errores ni avisos, tests unitarios, revisión visual a 375px, 768px y 1440px y revisión manual del código.

> «El alumno debe ser capaz de explicar y modificar en directo cualquier parte de su código; lo que no sepa explicar no se considerará de su autoría».
