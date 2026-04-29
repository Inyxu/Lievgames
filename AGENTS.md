# AGENTS.md — Guía de Arquitectura para Agentes de IA

Este archivo describe la arquitectura del proyecto para agentes de IA que trabajen en futuras sesiones.

## Propósito del proyecto

Portafolio web para un diseñador de videojuegos RPG. Muestra tres categorías de contenido: **juegos**, **personajes** y **escenografía**. El diseño visual sigue una estética oscura y medieval-fantástica (fantasy dark theme).

## Stack técnico

- **TanStack Start** — SSR framework con file-based routing
- **TanStack Router v1** — Type-safe routing, rutas definidas en `src/routes/`
- **React 19** — UI components
- **Vite 7** — Build tool
- **Tailwind CSS 4** — Utility-first styling
- **Content Collections** — Markdown tipado con Zod, definido en `content-collections.ts`
- **Netlify** — Despliegue, Forms para contacto

## Estructura de directorios

```
src/
  components/
    Header.tsx        ← Navegación sticky con menú mobile
    ui/               ← Componentes primitivos Radix UI
  routes/
    __root.tsx        ← Layout raíz (Header + Footer + Scripts)
    index.tsx         ← Página principal con showcase de las 3 secciones
    games.tsx         ← Lista de juegos RPG
    characters.tsx    ← Lista de personajes
    scenography.tsx   ← Lista de escenografías
    contact.tsx       ← Formulario de contacto (Netlify Forms)
    resume.tsx        ← Redirect → /
    projects.tsx      ← Redirect → /games
    blog/$slug.tsx    ← Detalle de entrada de blog (legacy)
  styles.css          ← Variables CSS RPG theme + clases utilitarias RPG
content/
  games/              ← Archivos .md de juegos
  characters/         ← Archivos .md de personajes
  scenography/        ← Archivos .md de escenografía
  blog/               ← Entradas de blog (opcionales)
```

## Sistema de diseño visual

El tema RPG usa variables CSS en `src/styles.css`:

- **Background**: `oklch(0.09 0.018 270)` — negro azulado profundo
- **Foreground**: `oklch(0.92 0.04 85)` — crema cálido
- **Primary (dorado)**: `oklch(0.75 0.14 78)` — oro antiguo
- **Tipografías**: `Cinzel` para títulos/nav, `Crimson Text` para cuerpo

Clases CSS especiales definidas en `styles.css`:
- `.card-rpg` — tarjeta con gradiente oscuro y efecto hover dorado
- `.hero-bg` — fondo con gradientes radiales para sección hero
- `.gold-glow` — text-shadow dorado para títulos principales
- `.tag-badge` — etiqueta de tag con estilo arcano
- `.section-divider` — línea separadora con gradiente dorado
- `.nav-link` — enlace de nav con underline animado al hover

## Content Collections

Definidas en `content-collections.ts`. Las colecciones activas son:

| Colección | Directorio | Campos clave |
|-----------|-----------|--------------|
| `games` | `content/games/` | title, description, genre, status (enum), tags, year, image |
| `characters` | `content/characters/` | name, role, game, description, tags, image |
| `scenography` | `content/scenography/` | title, location, game, description, tags, image |
| `blog` | `content/blog/` | title, date, summary, tags, author |

Importar en componentes: `import { allGames, allCharacters, allScenographies } from 'content-collections'`

## Decisiones no-obvias

1. **No hay rutas dinámicas para games/characters/scenography**: El volumen actual de contenido no justifica rutas de detalle; todo se muestra en listados con contenido expandido.
2. **`resume.tsx` y `projects.tsx` hacen redirect**: Se mantienen para no romper posibles URLs antiguas del template original.
3. **Estilos inline con `style={}`**: La mayor parte del theming RPG usa inline styles con valores `oklch()` directamente para mayor precisión de color, en lugar de clases Tailwind, porque Tailwind 4 no tiene estas variables de color pre-definidas en los valores inline.
4. **Google Fonts cargadas en CSS**: Las fuentes Cinzel y Crimson Text se cargan via `@import` en `styles.css`, no en el HTML, para mantener el control en el mismo archivo de estilos.

## Convenciones de código

- Componentes: PascalCase
- Rutas: kebab-case
- Importaciones con alias `@/` para `src/`
- TypeScript strict mode activo
- Sin comentarios en el código salvo WHY no-obvios
