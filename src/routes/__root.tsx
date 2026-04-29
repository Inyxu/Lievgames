import { HeadContent, Outlet, Scripts, createRootRoute } from '@tanstack/react-router'
import { Header } from '@/components/Header'

import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'RPG Portfolio — Arte y Diseño de Videojuegos',
      },
      {
        name: 'description',
        content: 'Portafolio de diseño conceptual para videojuegos RPG: personajes, escenografía y proyectos de juegos.',
      },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <HeadContent />
      </head>
      <body>
        <Header />
        <main>
          {children}
        </main>
        <footer className="border-t mt-24 py-8 text-center"
          style={{
            borderColor: 'oklch(0.28 0.04 270)',
            color: 'oklch(0.50 0.04 85)',
            fontFamily: "'Cinzel', serif",
            fontSize: '0.8rem',
            letterSpacing: '0.08em',
          }}>
          <p>⚔ RPG Portfolio — Diseño Conceptual de Videojuegos ⚔</p>
        </footer>
        <Scripts />
      </body>
    </html>
  )
}
