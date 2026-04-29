import { createFileRoute } from '@tanstack/react-router'
import { allCharacters } from 'content-collections'
import { Users } from 'lucide-react'

export const Route = createFileRoute('/characters')({
  component: Characters,
})

function Characters() {
  return (
    <div className="min-h-screen">
      <div className="max-w-5xl mx-auto px-4 py-12">
        {/* Page header */}
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12" style={{ background: 'linear-gradient(to right, transparent, oklch(0.75 0.14 78 / 0.5))' }} />
            <Users size={18} style={{ color: 'oklch(0.75 0.14 78)' }} />
            <div className="h-px w-12" style={{ background: 'linear-gradient(to left, transparent, oklch(0.75 0.14 78 / 0.5))' }} />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-3"
            style={{ fontFamily: "'Cinzel Decorative', serif", color: 'oklch(0.88 0.06 85)' }}>
            Personajes
          </h1>
          <p style={{ color: 'oklch(0.60 0.04 85)', fontFamily: "'Crimson Text', serif", fontSize: '1.15rem' }}>
            Almas forjadas en tinta y concepto. Cada personaje es una historia antes de ser dibujado.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {allCharacters.map((char) => (
            <article key={char._meta.path}
              className="card-rpg rounded-lg p-7 transition-all duration-300">
              {/* Role & game */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <span className="text-xs tracking-widest px-3 py-1 rounded"
                  style={{ fontFamily: "'Cinzel', serif", background: 'oklch(0.18 0.04 78 / 0.5)', color: 'oklch(0.75 0.14 78)', border: '1px solid oklch(0.75 0.14 78 / 0.3)' }}>
                  {char.role}
                </span>
                <span className="text-xs" style={{ color: 'oklch(0.50 0.04 85)', fontFamily: "'Cinzel', serif" }}>
                  {char.game}
                </span>
              </div>

              {/* Name */}
              <h2 className="text-2xl font-bold mb-3"
                style={{ fontFamily: "'Cinzel', serif", color: 'oklch(0.88 0.06 85)' }}>
                {char.name}
              </h2>

              {/* Description */}
              <p className="leading-relaxed mb-5 text-lg" style={{ color: 'oklch(0.68 0.04 85)', fontFamily: "'Crimson Text', serif" }}>
                {char.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-5">
                {char.tags.map((tag) => (
                  <span key={tag} className="tag-badge">{tag}</span>
                ))}
              </div>

              {/* Content excerpt */}
              {char.content && (
                <>
                  <div className="h-px mb-4" style={{ background: 'linear-gradient(90deg, transparent, oklch(0.28 0.04 270), transparent)' }} />
                  <div className="text-sm leading-relaxed"
                    style={{ color: 'oklch(0.55 0.04 85)', fontFamily: "'Crimson Text', serif", fontSize: '0.95rem' }}>
                    {char.content.split('\n').filter(l => l && !l.startsWith('#')).slice(0, 2).join(' ')}
                  </div>
                </>
              )}
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
