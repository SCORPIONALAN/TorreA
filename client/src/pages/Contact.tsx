import { useState } from 'react'
import { contactApi } from '../lib/api'

const projectTypes = ['Residencial', 'Cultural', 'Corporativo', 'Interior', 'Patrimonio', 'Consultoría']

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', location: '', message: '' })
  const [selectedType, setSelectedType] = useState('Residencial')
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    try {
      await contactApi.send({ ...form, subject: selectedType })
      setStatus('sent')
      setForm({ name: '', email: '', location: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  return (
    <>
      <section className="pt-[140px] pb-20 px-6 md:px-16" style={{ minHeight: 'calc(100vh - 80px)' }}>
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20">
          {/* Left: title + info */}
          <div>
            <h1
              className="reveal font-heading font-light leading-[0.9] tracking-[-0.015em]"
              style={{ fontSize: 'clamp(56px, 8vw, 140px)' }}
            >
              Cuéntanos<br />tu <em style={{ fontStyle: 'italic', color: 'var(--color-rust)' }}>proyecto.</em>
            </h1>

            <div className="mt-16 grid gap-8">
              {[
                { k: 'Estudio', v: 'Av. Ámsterdam 217', sub: 'Col. Condesa · CDMX · 06100' },
                { k: 'Correo', v: 'estudio@torrea.mx', sub: '' },
                { k: 'Teléfono', v: '+52 55 1234 5678', sub: '' },
                { k: 'Horario', v: 'Lun — Vie · 10–18 h', sub: 'Visitas con cita previa' },
              ].map(row => (
                <div
                  key={row.k}
                  className="grid grid-cols-[90px_1fr] md:grid-cols-[140px_1fr] gap-3 md:gap-6 py-5"
                  style={{ borderTop: '1px solid var(--color-edge)' }}
                >
                  <span className="font-mono text-[10px] tracking-[0.2em] uppercase" style={{ color: 'var(--color-mute)' }}>{row.k}</span>
                  <span className="font-heading text-[18px] md:text-[22px]">
                    {row.v}
                    {row.sub && (
                      <small className="block font-mono text-[11px] tracking-[0.1em] mt-[6px]" style={{ color: 'var(--color-mute)' }}>
                        {row.sub}
                      </small>
                    )}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: form */}
          <form onSubmit={handleSubmit} className="grid gap-7 content-start">
            {/* Project type chips */}
            <div>
              <label className="block font-mono text-[10px] tracking-[0.2em] uppercase mb-[10px]" style={{ color: 'var(--color-mute)' }}>
                01 — Tipo de proyecto
              </label>
              <div className="flex flex-wrap gap-[10px]">
                {projectTypes.map(t => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setSelectedType(t)}
                    className="font-mono text-[10px] tracking-[0.18em] uppercase py-[10px] px-[14px] transition-all duration-300"
                    style={{
                      border: `1px solid ${selectedType === t ? 'var(--color-ink)' : 'var(--color-edge)'}`,
                      background: selectedType === t ? 'var(--color-ink)' : 'transparent',
                      color: selectedType === t ? 'var(--color-cream)' : 'var(--color-ink)',
                      cursor: 'pointer',
                    }}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Name + Email row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div>
                <label className="block font-mono text-[10px] tracking-[0.2em] uppercase mb-[10px]" style={{ color: 'var(--color-mute)' }}>
                  02 — Nombre
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  placeholder="Tu nombre"
                  className="w-full bg-transparent border-0 border-b py-3 font-heading text-[22px] focus:outline-none placeholder:italic placeholder-[color:var(--color-mute)]"
                  style={{ borderColor: 'var(--color-edge)', color: 'var(--color-ink)' }}
                  onFocus={e => (e.target.style.borderColor = 'var(--color-ink)')}
                  onBlur={e => (e.target.style.borderColor = 'var(--color-edge)')}
                />
              </div>
              <div>
                <label className="block font-mono text-[10px] tracking-[0.2em] uppercase mb-[10px]" style={{ color: 'var(--color-mute)' }}>
                  03 — Correo
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  placeholder="tu@correo.com"
                  className="w-full bg-transparent border-0 border-b py-3 font-heading text-[22px] focus:outline-none placeholder:italic placeholder-[color:var(--color-mute)]"
                  style={{ borderColor: 'var(--color-edge)', color: 'var(--color-ink)' }}
                  onFocus={e => (e.target.style.borderColor = 'var(--color-ink)')}
                  onBlur={e => (e.target.style.borderColor = 'var(--color-edge)')}
                />
              </div>
            </div>

            {/* Location */}
            <div>
              <label className="block font-mono text-[10px] tracking-[0.2em] uppercase mb-[10px]" style={{ color: 'var(--color-mute)' }}>
                04 — Ubicación del predio
              </label>
              <input
                type="text"
                value={form.location}
                onChange={e => setForm({ ...form, location: e.target.value })}
                placeholder="Ciudad, país"
                className="w-full bg-transparent border-0 border-b py-3 font-heading text-[22px] focus:outline-none placeholder:italic placeholder-[color:var(--color-mute)]"
                style={{ borderColor: 'var(--color-edge)', color: 'var(--color-ink)' }}
                onFocus={e => (e.target.style.borderColor = 'var(--color-ink)')}
                onBlur={e => (e.target.style.borderColor = 'var(--color-edge)')}
              />
            </div>

            {/* Message */}
            <div>
              <label className="block font-mono text-[10px] tracking-[0.2em] uppercase mb-[10px]" style={{ color: 'var(--color-mute)' }}>
                05 — Cuéntanos
              </label>
              <textarea
                rows={4}
                value={form.message}
                onChange={e => setForm({ ...form, message: e.target.value })}
                placeholder="Tamaño del terreno, intenciones, plazos…"
                className="w-full bg-transparent border-0 border-b py-3 font-heading text-[22px] focus:outline-none resize-none placeholder:italic placeholder-[color:var(--color-mute)]"
                style={{ borderColor: 'var(--color-edge)', color: 'var(--color-ink)' }}
                onFocus={e => (e.target.style.borderColor = 'var(--color-ink)')}
                onBlur={e => (e.target.style.borderColor = 'var(--color-edge)')}
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={status === 'sending'}
              className="justify-self-start mt-4 inline-flex items-center gap-4 font-mono text-[11px] tracking-[0.2em] uppercase py-5 px-7 border-0 transition-colors duration-300 disabled:opacity-50"
              style={{ background: 'var(--color-ink)', color: 'var(--color-cream)', cursor: 'pointer' }}
              onMouseEnter={e => (e.currentTarget.style.background = 'var(--color-rust)')}
              onMouseLeave={e => (e.currentTarget.style.background = 'var(--color-ink)')}
            >
              {status === 'sending' ? 'Enviando...' : status === 'sent' ? 'Enviado ✦' : 'Enviar mensaje'} <span>→</span>
            </button>

            {status === 'error' && (
              <p className="font-mono text-[11px] tracking-[0.15em] uppercase" style={{ color: 'var(--color-rust)' }}>
                Error al enviar. Intenta de nuevo.
              </p>
            )}
          </form>
        </div>
      </section>

      {/* Map */}
      <div className="relative h-[520px] overflow-hidden" style={{ background: 'var(--color-ink)' }}>
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'linear-gradient(rgba(244,237,225,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(244,237,225,0.06) 1px, transparent 1px)',
            backgroundSize: '80px 80px',
          }}
        />
        <div
          className="absolute font-mono text-[10px] tracking-[0.15em]"
          style={{ left: '50%', top: '50%', transform: 'translate(-50%, -50%)', color: 'var(--color-cream)' }}
        >
          <span
            className="block w-[10px] h-[10px] rounded-full"
            style={{ background: 'var(--color-rust)', animation: 'pulse 2.4s ease-out infinite' }}
          />
          <span
            className="absolute top-[-8px] left-[18px] whitespace-nowrap uppercase px-2 py-1"
            style={{ background: 'var(--color-ink)', border: '1px solid rgba(255,255,255,0.15)' }}
          >
            CDMX · Av. Ámsterdam 217
          </span>
        </div>
      </div>
    </>
  )
}
