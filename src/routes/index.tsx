import { createFileRoute, Link } from '@tanstack/react-router'
import { allGames, allCharacters, allScenographies } from 'content-collections'
import { Swords, Users, Mountain, ChevronRight } from 'lucide-react'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  const recentGames = allGames.slice(0, 2)
  const recentCharacters = allCharacters.slice(0, 3)
  const recentScenography = allScenographies.slice(0, 2)

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="hero-bg min-h-[80vh] flex items-center justify-center text-center px-4 relative overflow-hidden">
        {/* Decorative runes */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden>
          <div className="absolute top-1/4 left-8 text-6xl opacity-5 rotate-12"
            style={{ fontFamily: "'Cinzel', serif" }}>ᚱ</div>
          <div className="absolute top-1/3 right-12 text-8xl opacity-5 -rotate-6"
            style={{ fontFamily: "'Cinzel', serif" }}>ᚦ</div>
          <div className="absolute bottom-1/4 left-1/4 text-5xl opacity-5 rotate-45"
            style={{ fontFamily: "'Cinzel', serif" }}>ᛗ</div>
          <div className="absolute bottom-1/3 right-1/4 text-7xl opacity-5 -rotate-12"
            style={{ fontFamily: "'Cinzel', serif" }}>ᚹ</div>
        </div>

        <div className="relative z-10 max-w-3xl mx-auto">
          {/* Ornament */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="h-px w-16" style={{ background: 'linear-gradient(to right, transparent, oklch(0.75 0.14 78 / 0.6))' }} />
            <Swords size={20} style={{ color: 'oklch(0.75 0.14 78)' }} />
            <div className="h-px w-16" style={{ background: 'linear-gradient(to left, transparent, oklch(0.75 0.14 78 / 0.6))' }} />
          </div>

          <p className="text-sm tracking-[0.25em] mb-4" style={{ color: 'oklch(0.65 0.08 78)', fontFamily: "'Cinzel', serif" }}>
            DISEÑO CONCEPTUAL DE VIDEOJUEGOS
          </p>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight gold-glow"
            style={{ color: 'oklch(0.88 0.06 85)', fontFamily: "'Cinzel Decorative', serif" }}>
            Mundos<br />
            <span style={{ color: 'oklch(0.75 0.14 78)' }}>que Perduran</span>
          </h1>

          <p className="text-lg md:text-xl mb-10 leading-relaxed"
            style={{ color: 'oklch(0.68 0.04 85)', fontFamily: "'Crimson Text', serif", fontSize: '1.2rem' }}>
            Portafolio de arte conceptual y diseño para videojuegos RPG.
            Personajes épicos, mundos inmersivos y narrativas que trascienden.
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/games"
              className="px-8 py-3 font-semibold rounded transition-all duration-200 text-sm tracking-widest"
              style={{
                fontFamily: "'Cinzel', serif",
                background: 'oklch(0.75 0.14 78)',
                color: 'oklch(0.09 0.018 270)',
                boxShadow: '0 0 20px oklch(0.75 0.14 78 / 0.3)',
              }}>
              Ver Juegos
            </Link>
            <Link to="/characters"
              className="px-8 py-3 font-semibold rounded transition-all duration-200 text-sm tracking-widest"
              style={{
                fontFamily: "'Cinzel', serif",
                border: '1px solid oklch(0.75 0.14 78 / 0.5)',
                color: 'oklch(0.75 0.14 78)',
              }}>
              Personajes
            </Link>
          </div>

          {/* Bottom ornament */}
          <div className="flex items-center justify-center gap-4 mt-12">
            <div className="h-px w-24" style={{ background: 'linear-gradient(to right, transparent, oklch(0.28 0.04 270))' }} />
            <span style={{ color: 'oklch(0.35 0.04 270)', fontSize: '0.7rem' }}>✦</span>
            <div className="h-px w-24" style={{ background: 'linear-gradient(to left, transparent, oklch(0.28 0.04 270))' }} />
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="border-y py-6" style={{ borderColor: 'oklch(0.22 0.03 268)', background: 'oklch(0.11 0.02 268)' }}>
        <div className="max-w-4xl mx-auto px-4 grid grid-cols-3 gap-4 text-center">
          {[
            { icon: Swords, label: 'Juegos', count: allGames.length },
            { icon: Users, label: 'Personajes', count: allCharacters.length },
            { icon: Mountain, label: 'Escenarios', count: allScenographies.length },
          ].map(({ icon: Icon, label, count }) => (
            <div key={label} className="flex flex-col items-center gap-1">
              <Icon size={18} style={{ color: 'oklch(0.75 0.14 78)' }} />
              <span className="text-2xl font-bold" style={{ color: 'oklch(0.88 0.06 85)', fontFamily: "'Cinzel', serif" }}>
                {count}
              </span>
              <span className="text-xs tracking-widest" style={{ color: 'oklch(0.55 0.04 85)', fontFamily: "'Cinzel', serif" }}>
                {label.toUpperCase()}
              </span>
            </div>
          ))}
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 py-16 space-y-20">
        {/* Games section */}
        <section>
          <SectionHeader title="Juegos" subtitle="Universos en construcción" to="/games" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            {recentGames.map((game) => (
              <Link key={game._meta.path} to="/games"
                className="card-rpg rounded-lg p-6 block transition-all duration-300 group">
                <div className="flex items-start justify-between mb-3">
                  <span className="text-xs tracking-widest px-2 py-1 rounded"
                    style={{ fontFamily: "'Cinzel', serif", background: 'oklch(0.18 0.04 78 / 0.5)', color: 'oklch(0.75 0.14 78)', border: '1px solid oklch(0.75 0.14 78 / 0.3)' }}>
                    {game.genre}
                  </span>
                  <span className="text-xs px-2 py-1 rounded"
                    style={{ background: 'oklch(0.18 0.04 300 / 0.4)', color: 'oklch(0.7 0.08 300)', border: '1px solid oklch(0.4 0.08 300 / 0.3)' }}>
                    {game.status}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors"
                  style={{ fontFamily: "'Cinzel', serif", color: 'oklch(0.88 0.06 85)' }}>
                  {game.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: 'oklch(0.60 0.04 85)' }}>
                  {game.description}
                </p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {game.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="tag-badge">{tag}</span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </section>

        <div className="section-divider" />

        {/* Characters section */}
        <section>
          <SectionHeader title="Personajes" subtitle="Almas forjadas en tinta y concepto" to="/characters" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            {recentCharacters.map((char) => (
              <Link key={char._meta.path} to="/characters"
                className="card-rpg rounded-lg p-5 block transition-all duration-300 group">
                <p className="text-xs tracking-widest mb-1" style={{ fontFamily: "'Cinzel', serif", color: 'oklch(0.65 0.08 78)' }}>
                  {char.role}
                </p>
                <h3 className="text-lg font-bold mb-2 transition-colors"
                  style={{ fontFamily: "'Cinzel', serif", color: 'oklch(0.88 0.06 85)' }}>
                  {char.name}
                </h3>
                <p className="text-xs mb-3" style={{ color: 'oklch(0.50 0.04 85)' }}>
                  {char.game}
                </p>
                <p className="text-sm leading-relaxed line-clamp-3" style={{ color: 'oklch(0.60 0.04 85)' }}>
                  {char.description}
                </p>
              </Link>
            ))}
          </div>
        </section>

        <div className="section-divider" />

        {/* Scenography section */}
        <section>
          <SectionHeader title="Escenografía" subtitle="Mundos que respiran y recuerdan" to="/scenography" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            {recentScenography.map((scene) => (
              <Link key={scene._meta.path} to="/scenography"
                className="card-rpg rounded-lg p-6 block transition-all duration-300 group">
                <p className="text-xs tracking-widest mb-2" style={{ fontFamily: "'Cinzel', serif", color: 'oklch(0.65 0.08 78)' }}>
                  {scene.location}
                </p>
                <h3 className="text-xl font-bold mb-1 transition-colors"
                  style={{ fontFamily: "'Cinzel', serif", color: 'oklch(0.88 0.06 85)' }}>
                  {scene.title}
                </h3>
                <p className="text-xs mb-3" style={{ color: 'oklch(0.50 0.04 85)' }}>
                  {scene.game}
                </p>
                <p className="text-sm leading-relaxed" style={{ color: 'oklch(0.60 0.04 85)' }}>
                  {scene.description}
                </p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {scene.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="tag-badge">{tag}</span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}

function SectionHeader({ title, subtitle, to }: { title: string; subtitle: string; to: string }) {
  return (
    <div className="flex items-end justify-between">
      <div>
        <h2 className="text-3xl font-bold" style={{ fontFamily: "'Cinzel', serif", color: 'oklch(0.88 0.06 85)' }}>
          {title}
        </h2>
        <p className="mt-1 text-sm" style={{ color: 'oklch(0.55 0.04 85)', fontFamily: "'Crimson Text', serif", fontSize: '1rem' }}>
          {subtitle}
        </p>
      </div>
      <Link to={to as '/games' | '/characters' | '/scenography'}
        className="flex items-center gap-1 text-sm transition-colors"
        style={{ fontFamily: "'Cinzel', serif", color: 'oklch(0.65 0.08 78)', fontSize: '0.8rem', letterSpacing: '0.05em' }}>
        Ver todo <ChevronRight size={14} />
      </Link>
    </div>
  )
}
