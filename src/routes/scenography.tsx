import { createFileRoute } from '@tanstack/react-router'
import { allScenographies } from 'content-collections'
import { Mountain } from 'lucide-react'

export const Route = createFileRoute('/scenography')({
  component: Scenography,
})

function Scenography() {
  return (
    <div className="min-h-screen">
      <div className="max-w-5xl mx-auto px-4 py-12">
        {/* Page header */}
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12" style={{ background: 'linear-gradient(to right, transparent, oklch(0.75 0.14 78 / 0.5))' }} />
            <Mountain size={18} style={{ color: 'oklch(0.75 0.14 78)' }} />
            <div className="h-px w-12" style={{ background: 'linear-gradient(to left, transparent, oklch(0.75 0.14 78 / 0.5))' }} />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-3"
            style={{ fontFamily: "'Cinzel Decorative', serif", color: 'oklch(0.88 0.06 85)' }}>
            Escenografía
          </h1>
          <p style={{ color: 'oklch(0.60 0.04 85)', fontFamily: "'Crimson Text', serif", fontSize: '1.15rem' }}>
            Mundos que respiran y recuerdan. Diseños conceptuales de ambientes para juegos RPG.
          </p>
        </div>

        <div className="space-y-10">
          {allScenographies.map((scene, index) => (
            <article key={scene._meta.path}
              className="card-rpg rounded-lg overflow-hidden transition-all duration-300">
              <div className={`md:grid gap-0 ${index % 2 === 0 ? 'md:grid-cols-[3fr_2fr]' : 'md:grid-cols-[2fr_3fr]'}`}>
                {/* Visual placeholder (left or right depending on index) */}
                {index % 2 !== 0 && (
                  <div className="hidden md:flex items-center justify-center"
                    style={{ background: 'oklch(0.11 0.02 268)', minHeight: '240px', borderRight: '1px solid oklch(0.28 0.04 270)' }}>
                    <ScenePlaceholder title={scene.title} />
                  </div>
                )}

                {/* Content */}
                <div className="p-8">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="text-xs tracking-widest px-3 py-1 rounded"
                      style={{ fontFamily: "'Cinzel', serif", background: 'oklch(0.15 0.04 160 / 0.5)', color: 'oklch(0.65 0.15 160)', border: '1px solid oklch(0.45 0.12 160 / 0.4)' }}>
                      {scene.location}
                    </span>
                    <span className="text-xs" style={{ color: 'oklch(0.50 0.04 85)', fontFamily: "'Cinzel', serif" }}>
                      {scene.game}
                    </span>
                  </div>

                  <h2 className="text-2xl md:text-3xl font-bold mb-4"
                    style={{ fontFamily: "'Cinzel', serif", color: 'oklch(0.88 0.06 85)' }}>
                    {scene.title}
                  </h2>

                  <p className="leading-relaxed mb-5 text-lg" style={{ color: 'oklch(0.68 0.04 85)', fontFamily: "'Crimson Text', serif" }}>
                    {scene.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-5">
                    {scene.tags.map((tag) => (
                      <span key={tag} className="tag-badge">{tag}</span>
                    ))}
                  </div>

                  {scene.content && (
                    <>
                      <div className="h-px mb-4" style={{ background: 'linear-gradient(90deg, transparent, oklch(0.28 0.04 270), transparent)' }} />
                      <div className="text-sm leading-relaxed"
                        style={{ color: 'oklch(0.55 0.04 85)', fontFamily: "'Crimson Text', serif", fontSize: '0.95rem' }}>
                        {scene.content.split('\n').filter(l => l && !l.startsWith('#')).slice(0, 2).join(' ')}
                      </div>
                    </>
                  )}
                </div>

                {index % 2 === 0 && (
                  <div className="hidden md:flex items-center justify-center"
                    style={{ background: 'oklch(0.11 0.02 268)', minHeight: '240px', borderLeft: '1px solid oklch(0.28 0.04 270)' }}>
                    <ScenePlaceholder title={scene.title} />
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}

function ScenePlaceholder({ title }: { title: string }) {
  return (
    <div className="text-center p-6 space-y-3">
      <div className="text-5xl opacity-20" style={{ fontFamily: "'Cinzel', serif" }}>⛰</div>
      <p className="text-xs tracking-wider opacity-30" style={{ fontFamily: "'Cinzel', serif", color: 'oklch(0.75 0.14 78)' }}>
        Arte conceptual
      </p>
      <p className="text-xs opacity-20" style={{ color: 'oklch(0.75 0.14 78)', maxWidth: '120px' }}>
        {title}
      </p>
    </div>
  )
}
