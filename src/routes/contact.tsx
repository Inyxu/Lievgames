import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { Mail, Send, Scroll } from 'lucide-react'

export const Route = createFileRoute('/contact')({
  component: Contact,
})

function Contact() {
  const [submitted, setSubmitted] = useState(false)

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center max-w-md mx-auto">
          <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
            style={{ background: 'oklch(0.18 0.04 78 / 0.3)', border: '1px solid oklch(0.75 0.14 78 / 0.4)' }}>
            <Mail className="w-8 h-8" style={{ color: 'oklch(0.75 0.14 78)' }} />
          </div>
          <h2 className="text-2xl font-bold mb-3"
            style={{ fontFamily: "'Cinzel', serif", color: 'oklch(0.88 0.06 85)' }}>
            Mensaje Enviado
          </h2>
          <p className="mb-6 text-lg" style={{ color: 'oklch(0.60 0.04 85)', fontFamily: "'Crimson Text', serif" }}>
            Tu mensaje ha sido recibido. Responderé en la próxima luna.
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="px-6 py-2 rounded text-sm tracking-widest transition-all duration-200"
            style={{
              fontFamily: "'Cinzel', serif",
              border: '1px solid oklch(0.75 0.14 78 / 0.5)',
              color: 'oklch(0.75 0.14 78)',
            }}>
            Enviar Otro
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <div className="max-w-2xl mx-auto px-4 py-12">
        {/* Page header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12" style={{ background: 'linear-gradient(to right, transparent, oklch(0.75 0.14 78 / 0.5))' }} />
            <Scroll size={18} style={{ color: 'oklch(0.75 0.14 78)' }} />
            <div className="h-px w-12" style={{ background: 'linear-gradient(to left, transparent, oklch(0.75 0.14 78 / 0.5))' }} />
          </div>
          <h1 className="text-4xl font-bold mb-3"
            style={{ fontFamily: "'Cinzel Decorative', serif", color: 'oklch(0.88 0.06 85)' }}>
            Contacto
          </h1>
          <p style={{ color: 'oklch(0.60 0.04 85)', fontFamily: "'Crimson Text', serif", fontSize: '1.1rem' }}>
            ¿Tienes un proyecto en mente? ¿Colaboraciones? Envía un mensaje.
          </p>
        </div>

        <div className="card-rpg rounded-lg p-8">
          <form
            name="contact"
            method="POST"
            data-netlify="true"
            netlify-honeypot="bot-field"
            onSubmit={(e) => {
              e.preventDefault()
              const form = e.currentTarget
              const formData = new FormData(form)
              fetch('/contact.html', {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: new URLSearchParams(
                  formData as unknown as Record<string, string>,
                ).toString(),
              }).then(() => setSubmitted(true))
            }}
            className="space-y-6"
          >
            <input type="hidden" name="form-name" value="contact" />
            <p hidden>
              <label>Don't fill this out: <input name="bot-field" /></label>
            </p>

            {[
              { id: 'name', label: 'Nombre', type: 'text', placeholder: 'Tu nombre de aventurero' },
              { id: 'email', label: 'Correo electrónico', type: 'email', placeholder: 'tu@correo.com' },
            ].map(({ id, label, type, placeholder }) => (
              <div key={id}>
                <label htmlFor={id} className="block text-xs font-medium mb-2 tracking-widest"
                  style={{ fontFamily: "'Cinzel', serif", color: 'oklch(0.65 0.08 78)' }}>
                  {label.toUpperCase()}
                </label>
                <input
                  type={type}
                  id={id}
                  name={id}
                  required
                  className="w-full px-4 py-3 rounded outline-none transition-all"
                  style={{
                    background: 'oklch(0.11 0.02 268)',
                    border: '1px solid oklch(0.28 0.04 270)',
                    color: 'oklch(0.88 0.06 85)',
                    fontFamily: "'Crimson Text', serif",
                    fontSize: '1rem',
                  }}
                  placeholder={placeholder}
                  onFocus={(e) => { e.target.style.borderColor = 'oklch(0.75 0.14 78 / 0.6)' }}
                  onBlur={(e) => { e.target.style.borderColor = 'oklch(0.28 0.04 270)' }}
                />
              </div>
            ))}

            <div>
              <label htmlFor="message" className="block text-xs font-medium mb-2 tracking-widest"
                style={{ fontFamily: "'Cinzel', serif", color: 'oklch(0.65 0.08 78)' }}>
                MENSAJE
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={6}
                className="w-full px-4 py-3 rounded outline-none transition-all resize-none"
                style={{
                  background: 'oklch(0.11 0.02 268)',
                  border: '1px solid oklch(0.28 0.04 270)',
                  color: 'oklch(0.88 0.06 85)',
                  fontFamily: "'Crimson Text', serif",
                  fontSize: '1rem',
                }}
                placeholder="Cuéntame sobre tu proyecto o consulta..."
                onFocus={(e) => { e.target.style.borderColor = 'oklch(0.75 0.14 78 / 0.6)' }}
                onBlur={(e) => { e.target.style.borderColor = 'oklch(0.28 0.04 270)' }}
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 px-8 py-3 rounded text-sm tracking-widest font-semibold transition-all duration-200"
              style={{
                fontFamily: "'Cinzel', serif",
                background: 'oklch(0.75 0.14 78)',
                color: 'oklch(0.09 0.018 270)',
                boxShadow: '0 0 16px oklch(0.75 0.14 78 / 0.25)',
              }}>
              <Send size={14} />
              Enviar mensaje
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
