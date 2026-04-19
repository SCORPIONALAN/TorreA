import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'

const links = [
  { to: '/', label: 'Índice' },
  { to: '/proyectos', label: 'Obra' },
  { to: '/nosotros', label: 'Estudio' },
  { to: '/contacto', label: 'Contacto' },
]

const pageIndex: Record<string, string> = {
  '/': '01',
  '/proyectos': '02',
  '/nosotros': '04',
  '/contacto': '05',
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [clock, setClock] = useState('— : —')
  const location = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    function tick() {
      const d = new Date()
      const h = String(d.getHours()).padStart(2, '0')
      const m = String(d.getMinutes()).padStart(2, '0')
      const s = String(d.getSeconds()).padStart(2, '0')
      setClock(`${h}:${m}:${s} MX`)
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  const idx = pageIndex[location.pathname] || '01'

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-[100] grid items-center px-6 md:px-8 py-[22px]"
        style={{
          gridTemplateColumns: '1fr auto 1fr',
          mixBlendMode: 'difference',
          color: '#fff',
        }}
      >
        <Link
          to="/"
          className="font-heading text-[22px] font-light tracking-[0.12em] uppercase"
          data-magnet
        >
          torre<b className="font-medium italic">A</b>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex gap-7">
          {links.map(l => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `relative text-[11px] tracking-[0.22em] uppercase transition-colors duration-300 pb-1 after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-px after:bg-current after:origin-left after:transition-transform after:duration-[400ms] after:ease-[cubic-bezier(.77,0,.18,1)] ${
                  isActive ? 'after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        {/* Meta info */}
        <div className="hidden md:flex justify-end gap-[18px] font-mono text-[10px] tracking-[0.1em] opacity-90">
          <span>{clock}</span>
          <span>CDMX · 19.43°N 99.13°W</span>
          <span>N° <b>{idx}</b>/05</span>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden justify-self-end relative w-7 h-5 flex flex-col justify-between"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <span
            className={`block h-[2px] w-full bg-white rounded-full transition-all duration-500 ease-[cubic-bezier(0.77,0,0.18,1)] origin-center ${
              open ? 'translate-y-[9px] rotate-45' : ''
            }`}
          />
          <span
            className={`block h-[2px] w-full bg-white rounded-full transition-all duration-300 ease-[cubic-bezier(0.77,0,0.18,1)] ${
              open ? 'opacity-0 scale-x-0' : 'opacity-100 scale-x-100'
            }`}
          />
          <span
            className={`block h-[2px] w-full bg-white rounded-full transition-all duration-500 ease-[cubic-bezier(0.77,0,0.18,1)] origin-center ${
              open ? '-translate-y-[9px] -rotate-45' : ''
            }`}
          />
        </button>
      </header>

      {/* Mobile menu */}
      <div
        className={`md:hidden fixed top-0 left-0 right-0 z-[99] overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          open ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-cream pt-20 pb-8 px-6 border-b border-edge">
          {links.map((l, i) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `block py-4 text-[11px] tracking-[0.22em] uppercase transition-all duration-500 ${
                  open ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'
                } ${isActive ? 'text-ink font-medium' : 'text-mute'}`
              }
              style={{ transitionDelay: open ? `${100 + i * 60}ms` : '0ms' }}
            >
              {l.label}
            </NavLink>
          ))}
        </div>
      </div>

      {/* Side chrome */}
      <div
        className="hidden md:block fixed top-1/2 -left-[100px] z-[99] font-mono text-[10px] tracking-[0.25em] uppercase whitespace-nowrap"
        style={{
          transform: 'translateY(-50%) rotate(-90deg)',
          transformOrigin: 'center',
          mixBlendMode: 'difference',
          color: '#fff',
        }}
      >
        TorreA — Arquitectos · Est. 2014 · MX
      </div>
      <div
        className="hidden md:block fixed top-1/2 -right-[60px] z-[99] font-mono text-[10px] tracking-[0.25em] uppercase whitespace-nowrap"
        style={{
          transform: 'translateY(-50%) rotate(90deg)',
          transformOrigin: 'center',
          mixBlendMode: 'difference',
          color: '#fff',
        }}
      >
        Scroll ↓ to descend
      </div>
    </>
  )
}
