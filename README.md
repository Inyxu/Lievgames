# RPG Portfolio — Arte y Diseño Conceptual de Videojuegos

Un portafolio web enfocado en diseño conceptual para videojuegos de rol (RPG). Muestra juegos, personajes y escenografías con una estética visual oscura y medieval-fantástica.

## ¿Qué incluye?

- **Juegos** — Proyectos de videojuegos RPG con descripción, género y estado de desarrollo
- **Personajes** — Mockups y diseños conceptuales de personajes: historia, apariencia y arco narrativo
- **Escenografía** — Diseños de ambientes y locaciones para mundos de fantasía
- **Contacto** — Formulario de contacto con Netlify Forms

## Tecnologías

| Capa | Tecnología |
|------|------------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Estilos | Tailwind CSS 4 + tipografías Google Fonts (Cinzel, Crimson Text) |
| Contenido | Content Collections (markdown con tipado Zod) |
| Despliegue | Netlify |

## Cómo ejecutar localmente

```bash
npm install
npm run dev
```

Visita `http://localhost:3000` (o el puerto que indique la consola).

Para emular Netlify localmente (formularios, edge functions, etc.):

```bash
npx netlify dev
```

## Estructura del contenido

El contenido se gestiona con archivos Markdown en `/content/`:

```
content/
  games/          ← Proyectos de juegos RPG
  characters/     ← Diseños de personajes
  scenography/    ← Diseños de escenografía
  blog/           ← Entradas opcionales de blog
```

Cada tipo tiene un esquema Zod definido en `content-collections.ts`.

## Agregar contenido nuevo

Crea un archivo `.md` en la carpeta correspondiente con el frontmatter requerido:

**Juego** (`content/games/mi-juego.md`):
```yaml
---
title: "Nombre del Juego"
description: "Descripción breve"
genre: "RPG por turnos"
status: "En desarrollo"
tags: ["RPG", "Fantasía"]
year: "2025"
---
Contenido en markdown...
```

**Personaje** (`content/characters/mi-personaje.md`):
```yaml
---
name: "Nombre del Personaje"
role: "Guerrero"
game: "Mi Juego"
description: "Descripción breve"
tags: ["Guerrero", "Protagonista"]
---
```

**Escenografía** (`content/scenography/mi-escena.md`):
```yaml
---
title: "Nombre del Lugar"
location: "Región del Mundo"
game: "Mi Juego"
description: "Descripción breve"
tags: ["Interior", "Ruinas"]
---
```
