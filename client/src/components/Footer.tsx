import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer
      className="relative overflow-hidden px-6 md:px-16 pt-16 md:pt-[100px] pb-10"
      style={{ background: 'var(--color-ink)', color: 'var(--color-cream)' }}
    >
      {/* Giant typographic mark */}
      <div
        className="max-w-[1440px] mx-auto mb-[60px]"
        style={{
          fontFamily: 'var(--font-heading)',
          fontWeight: 300,
          fontSize: 'clamp(56px, 16vw, 280px)',
          lineHeight: 0.85,
          letterSpacing: '-0.03em',
        }}
      >
        Construir<br />
        <em style={{ fontStyle: 'italic', color: 'var(--color-rust)' }}>despacio.</em>{' '}
        <span
          style={{
            WebkitTextStroke: '1px rgba(244,237,225,0.4)',
            WebkitTextFillColor: 'transparent',
            color: 'transparent',
            fontStyle: 'italic',
          }}
        >
          Durar.
        </span>
      </div>

      {/* Columns */}
      <div
        className="max-w-[1440px] mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-[2fr_1fr_1fr_1fr] gap-8 md:gap-10 pt-10"
        style={{ borderTop: '1px solid rgba(255,255,255,0.14)' }}
      >
        <div>
          <h4 className="font-mono text-[10px] tracking-[0.25em] uppercase mb-[18px]" style={{ color: 'rgba(255,255,255,0.5)' }}>
            TorreA · Arquitectos
          </h4>
          <p className="text-sm leading-[1.9]" style={{ color: 'rgba(244,237,225,0.8)' }}>
            Con mucho amor y cariño esta pagina fue diseñada y desarrollada por el equipo de TorreA. Para cualquier comentario o sugerencia, no dudes en contactarnos. ¡Gracias por visitarnos!
          </p>
        </div>
        <div>
          <h4 className="font-mono text-[10px] tracking-[0.25em] uppercase mb-[18px]" style={{ color: 'rgba(255,255,255,0.5)' }}>
            Navegar
          </h4>
          <div className="flex flex-col text-sm leading-[1.9]" style={{ color: 'rgba(244,237,225,0.8)' }}>
            <Link to="/">Índice</Link>
            <Link to="/proyectos">Obra</Link>
            <Link to="/nosotros">Estudio</Link>
            <Link to="/contacto">Contacto</Link>
          </div>
        </div>
        <div>
          <h4 className="font-mono text-[10px] tracking-[0.25em] uppercase mb-[18px]" style={{ color: 'rgba(255,255,255,0.5)' }}>
            Contacto
          </h4>
          <div className="flex flex-col text-sm leading-[1.9]" style={{ color: 'rgba(244,237,225,0.8)' }}>
            <span>estudio@torrea.mx</span>
            <span>+52 55 1234 5678</span>
          </div>
        </div>
        <div>
          <h4 className="font-mono text-[10px] tracking-[0.25em] uppercase mb-[18px]" style={{ color: 'rgba(255,255,255,0.5)' }}>
            Social
          </h4>
          <div className="flex flex-col text-sm leading-[1.9]" style={{ color: 'rgba(244,237,225,0.8)' }}>
            <a href="#">Instagram ↗</a>
            <a href="#">Arquine ↗</a>
            <a href="#">Dezeen ↗</a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        className="max-w-[1440px] mx-auto mt-16 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 font-mono text-[10px] tracking-[0.2em] uppercase"
        style={{ color: 'rgba(244,237,225,0.4)' }}
      >
        <span>© MMXXVI · TorreA Arquitectos</span>
        <span>Diseño editorial · Ed. 01 / 2026</span>
      </div>
    </footer>
  )
}
