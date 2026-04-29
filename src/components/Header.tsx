import { Link, useLocation } from '@tanstack/react-router'
import { useState } from 'react'
import { Menu, X, Swords } from 'lucide-react'

const navLinks = [
  { to: '/' as const, label: 'Inicio' },
  { to: '/games' as const, label: 'Juegos' },
  { to: '/characters' as const, label: 'Personajes' },
  { to: '/scenography' as const, label: 'Escenografía' },
  { to: '/contact' as const, label: 'Contacto' },
]

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 backdrop-blur-md"
      style={{ background: 'oklch(0.09 0.018 270 / 0.92)' }}>
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 flex items-center justify-center rounded"
            style={{ background: 'oklch(0.75 0.14 78 / 0.15)', border: '1px solid oklch(0.75 0.14 78 / 0.4)' }}>
            <Swords size={16} style={{ color: 'oklch(0.75 0.14 78)' }} />
          </div>
          <span className="font-bold text-lg tracking-wide"
            style={{ fontFamily: "'Cinzel', serif", color: 'oklch(0.75 0.14 78)' }}>
            RPG Portfolio
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.to
            return (
              <Link
                key={link.to}
                to={link.to}
                className="nav-link text-sm tracking-wider transition-colors"
                style={{
                  fontFamily: "'Cinzel', serif",
                  color: isActive ? 'oklch(0.75 0.14 78)' : 'oklch(0.70 0.04 85)',
                  letterSpacing: '0.08em',
                }}
              >
                {link.label}
              </Link>
            )
          })}
        </nav>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 rounded transition-colors"
          style={{ color: 'oklch(0.75 0.14 78)' }}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <nav className="md:hidden border-t border-border/40 px-4 py-4 space-y-3"
          style={{ background: 'oklch(0.09 0.018 270 / 0.98)' }}>
          {navLinks.map((link) => {
            const isActive = location.pathname === link.to
            return (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className="block py-2 px-3 rounded transition-colors"
                style={{
                  fontFamily: "'Cinzel', serif",
                  fontSize: '0.875rem',
                  letterSpacing: '0.08em',
                  color: isActive ? 'oklch(0.75 0.14 78)' : 'oklch(0.70 0.04 85)',
                  background: isActive ? 'oklch(0.75 0.14 78 / 0.08)' : 'transparent',
                }}
              >
                {link.label}
              </Link>
            )
          })}
        </nav>
      )}
    </header>
  )
}
