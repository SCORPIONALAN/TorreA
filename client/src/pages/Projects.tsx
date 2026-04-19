import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { projectsApi, type Project } from '../lib/api'

const categories = ['Todos', 'Residencial', 'Cultural', 'Corporativo', 'Patrimonio']

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([])
  const [filter, setFilter] = useState('Todos')

  useEffect(() => {
    projectsApi.getAll().then(setProjects).catch(() => {})
  }, [])

  const filtered = filter === 'Todos' ? projects : projects.filter(p => p.category === filter)

  return (
    <section className="pt-[140px] pb-[120px] px-6 md:px-16">
      {/* Head */}
      <div className="max-w-[1440px] mx-auto mb-16 grid grid-cols-1 md:grid-cols-2 gap-10 items-end reveal">
        <h1
          className="font-heading font-light leading-[0.9] tracking-[-0.015em]"
          style={{ fontSize: 'clamp(64px, 9vw, 160px)' }}
        >
          Obra<br /><em className="italic">1996—2026</em>
        </h1>
        <p className="text-[15px] leading-[1.7] max-w-[420px] md:justify-self-end" style={{ color: 'var(--color-ink-2)' }}>
          Un registro en revisión continua: cada obra representa años de escucha al lugar. Pasa el cursor sobre cualquier fila para ver el proyecto.
        </p>
      </div>

      {/* Filters */}
      <div
        className="max-w-[1440px] mx-auto mb-12 flex flex-wrap gap-4 md:gap-6 items-center py-[18px]"
        style={{ borderTop: '1px solid var(--color-edge)', borderBottom: '1px solid var(--color-edge)' }}
      >
        <span className="font-mono text-[10px] tracking-[0.2em] uppercase" style={{ color: 'var(--color-mute)' }}>Filtro</span>
        {categories.map(c => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            className={`relative font-mono text-[10px] tracking-[0.2em] uppercase px-[2px] py-[6px] bg-transparent border-0 after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-px after:bg-current after:origin-left after:transition-transform after:duration-300 ${
              filter === c ? 'after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100'
            }`}
            style={{ color: 'var(--color-ink-2)', cursor: 'pointer' }}
          >
            {c}{c === 'Todos' ? ` · ${projects.length}` : ''}
          </button>
        ))}
      </div>

      {/* Project list */}
      <div className="max-w-[1440px] mx-auto" style={{ borderTop: '1px solid var(--color-edge)' }}>
        {filtered.map((p, i) => (
          <Link
            key={p.id}
            to={`/proyectos/${p.id}`}
            className="project-row group grid items-center gap-2 md:gap-6 py-[22px] px-2 relative transition-all duration-[400ms] ease-[cubic-bezier(.22,1,.36,1)] hover:px-6"
            style={{ borderBottom: '1px solid var(--color-edge)' }}
            onMouseEnter={e => (e.currentTarget.style.background = 'var(--color-bone)')}
            onMouseLeave={e => (e.currentTarget.style.background = '')}
          >
            <span className="font-mono text-[10px] tracking-[0.15em]" style={{ color: 'var(--color-mute)' }}>
              P_{String(i + 1).padStart(3, '0')}
            </span>
            <span className="font-heading text-[22px] md:text-[30px] font-normal leading-none truncate">
              {p.title}
            </span>
            <span className="font-mono text-[11px] tracking-[0.15em] uppercase hidden md:block" style={{ color: 'var(--color-ink-2)' }}>
              {p.category}
            </span>
            <span className="font-mono text-[11px] tracking-[0.15em] uppercase hidden md:block" style={{ color: 'var(--color-ink-2)' }}>
              {p.year}
            </span>
            <span className="font-mono text-[11px] tracking-[0.15em] uppercase hidden md:block" style={{ color: 'var(--color-ink-2)' }}>
              {p.location || 'CDMX · MX'}
            </span>
            <span className="justify-self-end font-mono text-[11px] transition-transform duration-[400ms] group-hover:translate-x-[6px]">
              ↗
            </span>

            {/* Hover preview */}
            <div
              className="absolute z-[2] pointer-events-none opacity-0 group-hover:opacity-100 group-hover:scale-100 scale-[0.85] transition-all duration-[400ms] ease-[cubic-bezier(.22,1,.36,1)] hidden md:block"
              style={{ right: 80, top: '50%', transform: 'translateY(-50%)', width: 220, aspectRatio: '3/4' }}
            >
              {p.coverImage ? (
                <img src={p.coverImage} alt="" className="w-full h-full object-cover" />
              ) : (
                <div className="ph ph--ink w-full h-full">
                  <span className="ph__tag">P_{String(i + 1).padStart(3, '0')}</span>
                </div>
              )}
            </div>
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-center py-16 font-mono text-[11px] tracking-[0.2em] uppercase" style={{ color: 'var(--color-mute)' }}>
          No hay proyectos en esta categoría.
        </p>
      )}
    </section>
  )
}
