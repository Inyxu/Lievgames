import { createFileRoute } from '@tanstack/react-router'
import { allGames } from 'content-collections'
import { Swords, Calendar } from 'lucide-react'

export const Route = createFileRoute('/games')({
  component: Games,
})

function Games() {
  return (
    <div className="min-h-screen">
      <div className="max-w-5xl mx-auto px-4 py-12">
        {/* Page header */}
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12" style={{ background: 'linear-gradient(to right, transparent, oklch(0.75 0.14 78 / 0.5))' }} />
            <Swords size={18} style={{ color: 'oklch(0.75 0.14 78)' }} />
            <div className="h-px w-12" style={{ background: 'linear-gradient(to left, transparent, oklch(0.75 0.14 78 / 0.5))' }} />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-3"
            style={{ fontFamily: "'Cinzel Decorative', serif", color: 'oklch(0.88 0.06 85)' }}>
            Juegos
          </h1>
          <p style={{ color: 'oklch(0.60 0.04 85)', fontFamily: "'Crimson Text', serif", fontSize: '1.15rem' }}>
            Universos en construcción. Cada proyecto es un mundo por descubrir.
          </p>
        </div>

        <div className="space-y-8">
          {allGames.map((game) => (
            <article key={game._meta.path}
              className="card-rpg rounded-lg overflow-hidden transition-all duration-300">
              <div className="p-8">
                {/* Header row */}
                <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="text-xs tracking-widest px-3 py-1 rounded"
                        style={{ fontFamily: "'Cinzel', serif", background: 'oklch(0.18 0.04 78 / 0.5)', color: 'oklch(0.75 0.14 78)', border: '1px solid oklch(0.75 0.14 78 / 0.3)' }}>
                        {game.genre}
                      </span>
                      <span className="text-xs px-3 py-1 rounded"
                        style={{ background: 'oklch(0.18 0.04 300 / 0.4)', color: 'oklch(0.7 0.08 300)', border: '1px solid oklch(0.4 0.08 300 / 0.3)' }}>
                        {game.status}
                      </span>
                    </div>
                    <h2 className="text-2xl md:text-3xl font-bold"
                      style={{ fontFamily: "'Cinzel', serif", color: 'oklch(0.88 0.06 85)' }}>
                      {game.title}
                    </h2>
                  </div>
                  {game.year && (
                    <div className="flex items-center gap-2 text-sm" style={{ color: 'oklch(0.50 0.04 85)' }}>
                      <Calendar size={14} />
                      <span style={{ fontFamily: "'Cinzel', serif" }}>{game.year}</span>
                    </div>
                  )}
                </div>

                {/* Description */}
                <p className="leading-relaxed mb-6 text-lg" style={{ color: 'oklch(0.68 0.04 85)', fontFamily: "'Crimson Text', serif" }}>
                  {game.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {game.tags.map((tag) => (
                    <span key={tag} className="tag-badge">{tag}</span>
                  ))}
                </div>
              </div>

              {/* Divider with ornament */}
              <div className="px-8 py-0">
                <div className="h-px" style={{ background: 'linear-gradient(90deg, transparent, oklch(0.28 0.04 270), transparent)' }} />
              </div>

              {/* Content excerpt */}
              {game.content && (
                <div className="px-8 py-6">
                  <div className="prose-rpg text-sm leading-relaxed line-clamp-4"
                    style={{ color: 'oklch(0.58 0.04 85)', fontFamily: "'Crimson Text', serif", fontSize: '1rem' }}>
                    {game.content.split('\n').filter(l => l && !l.startsWith('#')).slice(0, 3).join(' ')}
                  </div>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
