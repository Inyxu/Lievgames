import { createFileRoute, Link } from '@tanstack/react-router'
import { allBlogs } from 'content-collections'
import { marked } from 'marked'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Calendar } from 'lucide-react'

export const Route = createFileRoute('/blog/$slug')({
  component: BlogPost,
})

function BlogPost() {
  const { slug } = Route.useParams()
  const post = allBlogs.find((p) => p._meta.path === slug)

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4" style={{ fontFamily: "'Cinzel', serif", color: 'oklch(0.88 0.06 85)' }}>
            Entrada no encontrada
          </h1>
          <Link to="/" className="transition-colors" style={{ color: 'oklch(0.75 0.14 78)' }}>
            Volver al inicio
          </Link>
        </div>
      </div>
    )
  }

  const html = marked(post.content)

  return (
    <div className="min-h-screen">
      <div className="max-w-3xl mx-auto px-4 py-12">
        <Link
          to="/"
          className="inline-flex items-center gap-2 mb-8 transition-colors"
          style={{ color: 'oklch(0.65 0.08 78)' }}
        >
          <ArrowLeft size={16} />
          Volver
        </Link>

        <article>
          <header className="mb-8">
            <h1 className="text-4xl font-bold mb-4"
              style={{ fontFamily: "'Cinzel', serif", color: 'oklch(0.88 0.06 85)' }}>
              {post.title}
            </h1>
            <div className="flex items-center gap-3 mb-4" style={{ color: 'oklch(0.55 0.04 85)' }}>
              <Calendar size={16} />
              <time>
                {new Date(post.date).toLocaleDateString('es-ES', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </time>
              <span>·</span>
              <span>{post.author}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <Badge key={tag} variant="secondary">
                  {tag}
                </Badge>
              ))}
            </div>
          </header>

          <div
            className="prose prose-invert prose-lg max-w-none"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        </article>
      </div>
    </div>
  )
}
