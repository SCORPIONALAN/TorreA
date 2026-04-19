import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { projectsApi, type Project } from '../lib/api'

export default function ProjectDetail() {
  const { id } = useParams()
  const [project, setProject] = useState<Project | null>(null)

  useEffect(() => {
    if (id) projectsApi.getOne(id).then(setProject).catch(() => {})
  }, [id])

  if (!project) {
    return (
      <div className="pt-[180px] pb-24 text-center font-mono text-[11px] tracking-[0.2em] uppercase" style={{ color: 'var(--color-mute)' }}>
        Cargando proyecto...
      </div>
    )
  }

  const specs = [
    { k: 'Ubicación', v: project.location || 'Ciudad de México' },
    { k: 'Año', v: project.year || '2025' },
    { k: 'Superficie', v: project.area || '450 m²' },
    { k: 'Categoría', v: project.category || 'Residencial' },
  ]

  return (
    <section className="pt-[140px]">
      {/* Head */}
      <div className="max-w-[1440px] mx-auto mb-[60px] px-6 md:px-16">
        <div className="flex flex-wrap gap-8 font-mono text-[10px] tracking-[0.2em] uppercase mb-6" style={{ color: 'var(--color-mute)' }}>
          <span>{project.category}</span>
          <span style={{ color: 'var(--color-rust)' }}>●</span>
          <span>{project.location || 'CDMX · MX'}</span>
          <span>{project.year}</span>
        </div>
        <h1
          className="font-heading font-light leading-[0.92] tracking-[-0.015em] max-w-[10ch]"
          style={{ fontSize: 'clamp(56px, 8vw, 140px)' }}
        >
          {project.title}
        </h1>
      </div>

      {/* Cover */}
      <div className="mx-6 md:mx-16 mb-20" style={{ aspectRatio: '16/9' }}>
        {project.coverImage ? (
          <img src={project.coverImage} alt={project.title} className="w-full h-full object-cover" />
        ) : (
          <div className="ph ph--ink w-full h-full">
            <span className="ph__tag">RENDER · FACHADA</span>
            <span className="ph__num">COV · 16:9</span>
          </div>
        )}
      </div>

      {/* Body: specs + copy */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-16 pb-20 grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-10 md:gap-20">
        {/* Specs sidebar */}
        <aside className="md:sticky md:top-[140px] self-start grid gap-5">
          {specs.map(s => (
            <div key={s.k} className="grid gap-5 pb-[14px]" style={{ gridTemplateColumns: 'auto 1fr', borderBottom: '1px solid var(--color-edge)' }}>
              <span className="font-mono text-[10px] tracking-[0.2em] uppercase" style={{ color: 'var(--color-mute)' }}>{s.k}</span>
              <span className="font-heading text-[18px]">{s.v}</span>
            </div>
          ))}
          <Link
            to="/proyectos"
            className="mt-4 font-mono text-[11px] tracking-[0.2em] uppercase transition-colors"
            style={{ color: 'var(--color-mute)' }}
          >
            ← Volver a obra
          </Link>
        </aside>

        {/* Copy */}
        <div>
          <p
            className="font-heading font-light leading-[1.35] mb-6"
            style={{ fontSize: 28, color: 'var(--color-ink)' }}
          >
            {project.description?.split('\n')[0] || project.description}
          </p>
          {project.description?.split('\n').slice(1).map((para: string, i: number) => (
            <p key={i} className="text-[17px] leading-[1.7] mb-6 max-w-[60ch]" style={{ color: 'var(--color-ink-2)' }}>
              {para}
            </p>
          ))}
        </div>
      </div>

      {/* Gallery */}
      {project.images && project.images.length > 0 && (
        <div className="px-6 md:px-16 pb-[120px]">
          <div className="gallery-grid">
            {project.images.map((img: string, i: number) => (
              <div key={i} className="gallery-item">
                <img
                  src={img}
                  alt={`${project.title} ${i + 1}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
