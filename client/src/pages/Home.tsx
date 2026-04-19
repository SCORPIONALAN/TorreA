import { useEffect, useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { projectsApi, type Project } from '../lib/api'

export default function Home() {
  const [projects, setProjects] = useState<Project[]>([])
  const heroRef = useRef<HTMLElement>(null)
  const heroBgRef = useRef<HTMLDivElement>(null)
  const manifestoRef = useRef<HTMLParagraphElement>(null)
  const worksRailRef = useRef<HTMLDivElement>(null)
  const worksTrackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    projectsApi.getAll().then(setProjects).catch(() => {})
  }, [])

  // Hero enter animation
  useEffect(() => {
    const hero = heroRef.current
    if (!hero) return
    const t = setTimeout(() => hero.classList.add('enter'), 150)
    return () => clearTimeout(t)
  }, [])

  // Hero parallax
  useEffect(() => {
    const bg = heroBgRef.current
    if (!bg) return
    const onScroll = () => {
      const y = window.scrollY
      bg.style.transform = `translate3d(0, ${y * 0.35}px, 0) scale(${1 + Math.min(0.08, y / 8000)})`
    }
    const onMove = (e: PointerEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20
      const y = (e.clientY / window.innerHeight - 0.5) * 20
      bg.style.marginLeft = x + 'px'
      bg.style.marginTop = y + 'px'
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('pointermove', onMove as EventListener)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('pointermove', onMove as EventListener)
    }
  }, [])

  // Manifesto word reveal on scroll
  useEffect(() => {
    const p = manifestoRef.current
    if (!p) return

    const text = p.innerHTML
    const tmp = document.createElement('div')
    tmp.innerHTML = text

    function wrapWords(node: ChildNode): Node[] {
      const out: Node[] = []
      node.childNodes.forEach(c => {
        if (c.nodeType === 3) {
          (c.textContent || '').split(/(\s+)/).forEach(w => {
            if (!w.trim()) { out.push(document.createTextNode(w)); return }
            const s = document.createElement('span')
            s.className = 'word'
            s.style.display = 'inline-block'
            s.style.opacity = '0.2'
            s.style.transition = 'opacity 0.6s'
            s.textContent = w
            out.push(s)
          })
        } else {
          const ch = (c as Element).cloneNode(false)
          wrapWords(c).forEach(w => ch.appendChild(w))
          out.push(ch)
        }
      })
      return out
    }

    p.innerHTML = ''
    wrapWords(tmp).forEach(n => p.appendChild(n))

    const words = p.querySelectorAll('.word')
    const onScroll = () => {
      const r = p.getBoundingClientRect()
      const vh = window.innerHeight
      const progress = 1 - (r.top - vh * 0.25) / (vh * 0.6)
      const n = Math.max(0, Math.min(1, progress))
      const k = Math.floor(n * words.length)
      words.forEach((w, i) => {
        ;(w as HTMLElement).style.opacity = i < k ? '1' : '0.2'
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Works carousel drag
  useEffect(() => {
    const rail = worksRailRef.current
    const track = worksTrackRef.current
    if (!rail || !track) return

    let down = false, startX = 0, scrollL = 0, v = 0
    let tx = 0, target = 0, rafId: number

    const maxScroll = () => Math.max(0, track.scrollWidth - rail.clientWidth)
    const apply = () => { track.style.transform = `translate3d(${-tx}px,0,0)` }

    const onDown = (e: PointerEvent) => {
      down = true; startX = e.clientX; scrollL = target; v = 0
      rail.setPointerCapture(e.pointerId)
    }
    const onMove = (e: PointerEvent) => {
      if (!down) return
      const dx = e.clientX - startX
      target = Math.max(0, Math.min(maxScroll(), scrollL - dx))
    }
    const onUp = () => {
      down = false
      target = Math.max(0, Math.min(maxScroll(), target - v * 120))
    }
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return
      e.preventDefault()
      target = Math.max(0, Math.min(maxScroll(), target + e.deltaY))
    }

    function loop() {
      tx += (target - tx) * 0.12
      apply()
      rafId = requestAnimationFrame(loop)
    }

    rail.addEventListener('pointerdown', onDown)
    rail.addEventListener('pointermove', onMove)
    rail.addEventListener('pointerup', onUp)
    rail.addEventListener('wheel', onWheel, { passive: false })
    rafId = requestAnimationFrame(loop)

    return () => {
      rail.removeEventListener('pointerdown', onDown)
      rail.removeEventListener('pointermove', onMove)
      rail.removeEventListener('pointerup', onUp)
      rail.removeEventListener('wheel', onWheel)
      cancelAnimationFrame(rafId)
    }
  }, [projects])

  // Reveal on scroll
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(en => {
        if (en.isIntersecting) {
          en.target.classList.add('on')
          obs.unobserve(en.target)
        }
      }),
      { threshold: 0.15 }
    )
    document.querySelectorAll('.reveal').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [projects])

  const projectNames = projects.length > 0
    ? projects.map(p => p.title)
    : ['Casa Entre Muros', 'Pabellón Obsidiana', 'Torre Altozano', 'Retiro Huasca', 'Galería Moneda', 'Capilla del Viento']
  const tickerNames = [...projectNames, ...projectNames]

  return (
    <>
      {/* ———— HERO ———— */}
      <section
        ref={heroRef}
        className="relative overflow-hidden text-white"
        style={{ height: '100vh', minHeight: 720 }}
      >
        <div ref={heroBgRef} className="absolute" style={{ inset: '-10% -5%' }}>
          {projects[0]?.coverImage ? (
            <img
              src={projects[0].coverImage}
              alt=""
              className="w-full h-full object-cover"
              style={{ filter: 'brightness(0.45)' }}
            />
          ) : (
            <div className="ph ph--ink w-full h-full">
              <span className="ph__tag">RENDER_ FACHADA.PRINCIPAL</span>
              <span className="ph__num">IMG_001 · 6048×4024</span>
            </div>
          )}
        </div>
        <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0.25), rgba(0,0,0,0.55))' }} />

        {/* Corner registration marks */}
        <div className="absolute inset-0 pointer-events-none" style={{ color: 'rgba(255,255,255,0.6)' }}>
          <span className="reg absolute top-7 left-7" />
          <span className="reg absolute top-7 right-7" />
          <span className="reg absolute bottom-7 left-7" />
          <span className="reg absolute bottom-7 right-7" />
        </div>

        {/* Content */}
        <div className="absolute inset-0 grid px-6 md:px-16 pb-12 pt-[120px]" style={{ gridTemplateRows: '1fr auto auto' }}>
          <div className="flex gap-[18px] items-center font-mono text-[10px] tracking-[0.25em] uppercase opacity-85">
            <span className="w-[6px] h-[6px] rounded-full" style={{ background: 'var(--color-rust)' }} />
            <span>Estudio de arquitectura</span>
            <span>·</span>
            <span>Fundado MMXIV</span>
            <span className="hidden md:inline">·</span>
            <span className="hidden md:inline">Ciudad de México</span>
          </div>

          <h1
            className="mt-auto font-heading font-light leading-[0.92] tracking-[-0.015em]"
            style={{ fontSize: 'clamp(56px, 9vw, 168px)' }}
          >
            <span className="block overflow-hidden">
              <span className="inline-block translate-y-[110%] transition-transform duration-[1.1s] ease-[cubic-bezier(.22,1,.36,1)] hero-line-1">
                Arquitectura que
              </span>
            </span>
            <span className="block overflow-hidden">
              <span className="inline-block translate-y-[110%] transition-transform duration-[1.1s] ease-[cubic-bezier(.22,1,.36,1)] hero-line-2" style={{ transitionDelay: '0.15s' }}>
                <em className="italic font-light">habita</em> el silencio,
              </span>
            </span>
            <span className="block overflow-hidden">
              <span className="inline-block translate-y-[110%] transition-transform duration-[1.1s] ease-[cubic-bezier(.22,1,.36,1)] hero-line-3" style={{ transitionDelay: '0.3s' }}>
                el tiempo y la luz.
              </span>
            </span>
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-3 items-end gap-3 md:gap-6 mt-12">
            <div className="font-mono text-[10px] tracking-[0.2em] uppercase opacity-80">
              <b className="block text-white/55 font-normal mb-[6px]">Obra selecta 2018–2026</b>
              Vista índice · {projects.length || 28} proyectos
            </div>
            <div className="text-center font-mono text-[10px] tracking-[0.2em] uppercase opacity-70 hidden md:block">
              Descender
              <span className="block mx-auto mt-2 w-px h-9 bg-white" style={{ animation: 'scrolldown 2.4s ease-in-out infinite', transformOrigin: 'top' }} />
            </div>
            <div className="text-right font-mono text-[10px] tracking-[0.2em] uppercase opacity-80 hidden md:block">
              <b className="block text-white/55 font-normal mb-[6px]">En foco</b>
              {projects[0]?.title || 'Casa Entre Muros'} · {projects[0]?.location || 'Valle de Bravo'}
            </div>
          </div>
        </div>

        <style>{`
          .enter .hero-line-1, .enter .hero-line-2, .enter .hero-line-3 {
            transform: translateY(0) !important;
          }
          .enter .hero-line-1 { transition-delay: 0.2s !important; }
          .enter .hero-line-2 { transition-delay: 0.35s !important; }
          .enter .hero-line-3 { transition-delay: 0.5s !important; }
        `}</style>
      </section>

      {/* ———— TICKER ———— */}
      <div className="ticker">
        <div className="ticker__track">
          {tickerNames.map((name, i) => (
            <span key={i}>{name}</span>
          ))}
        </div>
      </div>

      {/* ———— MANIFESTO ———— */}
      <section className="py-20 md:py-40 px-6 md:px-16">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-10 md:gap-20 items-start">
          <div className="font-mono text-[10px] tracking-[0.25em] uppercase flex flex-col gap-3 md:sticky md:top-[140px]" style={{ color: 'var(--color-mute)' }}>
            <span>§ 01 — Manifiesto</span>
            <span className="font-heading text-[72px] tracking-normal font-light leading-none" style={{ color: 'var(--color-ink)' }}>I.</span>
            <span>Del estudio</span>
          </div>
          <p
            ref={manifestoRef}
            className="font-heading font-light leading-[1.15]"
            style={{ fontSize: 'clamp(28px, 3.5vw, 52px)', color: 'var(--color-ink)' }}
          >
            Creemos que un edificio no se construye, <em style={{ fontStyle: 'italic', color: 'var(--color-rust)' }}>se escucha</em>. Cada muro es un intervalo entre dos silencios; cada ventana, un contrato con la luz. Trabajamos despacio para que la obra dure, y conservamos la mano como medida.
          </p>
        </div>
      </section>

      {/* ———— WORKS CAROUSEL ———— */}
      <section className="pb-[120px]">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-end px-6 md:px-16 pb-14 gap-10">
          <h2 className="reveal font-heading font-light leading-[0.95] tracking-[-0.01em]" style={{ fontSize: 'clamp(48px, 6vw, 96px)' }}>
            Obra<br /><em className="italic">selecta</em>
          </h2>
          <div className="hidden md:block" />
          <div className="reveal md:text-right font-mono text-[10px] tracking-[0.2em] uppercase" style={{ color: 'var(--color-mute)' }}>
            <div>Índice · 2018 / 2026</div>
            <div className="mt-[6px]">— arrastra horizontalmente —</div>
          </div>
        </div>

        <div ref={worksRailRef} className="overflow-hidden px-6 md:px-16" style={{ cursor: 'grab' }} data-drag>
          <div ref={worksTrackRef} className="flex gap-8 will-change-transform">
            {(projects.length > 0 ? projects : Array(6).fill(null)).map((p, i) => (
              <Link
                key={p?.id || i}
                to={p ? `/proyectos/${p.id}` : '/proyectos'}
                className={`works-card flex-shrink-0 flex flex-col gap-4 group${i % 2 === 1 ? ' works-card--stagger' : ''}`}
                data-magnet
              >
                <div className="overflow-hidden" style={{ aspectRatio: '3/4' }}>
                  {p?.coverImage ? (
                    <img
                      src={p.coverImage}
                      alt={p.title}
                      className="w-full h-full object-cover transition-transform duration-[800ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.06]"
                    />
                  ) : (
                    <div className={`ph ${i % 3 === 0 ? 'ph--ink' : ''} w-full h-full transition-transform duration-[800ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.06]`}>
                      <span className="ph__tag">{i % 2 ? 'AXONOMÉTRICO' : 'RENDER FACHADA'}</span>
                      <span className="ph__num">P_{String(i + 1).padStart(3, '0')} · 3:4</span>
                    </div>
                  )}
                </div>
                <div className="grid items-baseline gap-4" style={{ gridTemplateColumns: 'auto 1fr auto' }}>
                  <span className="font-mono text-[10px] tracking-[0.2em]" style={{ color: 'var(--color-mute)' }}>P_{String(i + 1).padStart(3, '0')}</span>
                  <span className="font-heading text-[26px] font-normal">{p?.title || `Proyecto ${i + 1}`}</span>
                  <span className="font-mono text-[10px] tracking-[0.2em] uppercase" style={{ color: 'var(--color-mute)' }}>{p?.year || '2024'}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ———— MICHELLE / PROTAGONIST ———— */}
      <section className="relative overflow-hidden py-20 md:py-40 px-6 md:px-16" style={{ background: 'var(--color-ink)', color: 'var(--color-cream)' }}>
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-[5fr_7fr] gap-10 lg:gap-20 items-center">
          <div className="relative" style={{ aspectRatio: '4/5' }}>
            <div className="ph ph--ink w-full h-full">
              <span className="ph__tag">RETRATO · MICHELLE TORRES</span>
              <span className="ph__num">PORT_01 · 35mm · 2025</span>
            </div>
            <div
              className="absolute font-heading italic font-light leading-none hidden lg:block"
              style={{ bottom: -40, left: -40, fontSize: 120, color: 'var(--color-rust)', transform: 'rotate(-6deg)' }}
            >
              Michelle
            </div>
          </div>

          <div>
            <div className="flex gap-4 mb-10 font-mono text-[10px] tracking-[0.25em] uppercase" style={{ color: 'rgba(255,255,255,0.5)' }}>
              <span>§ 02</span>
              <span className="w-[6px] h-[6px] rounded-full self-center" style={{ background: 'var(--color-rust)' }} />
              <span>Arq. Michelle Torres · Principal</span>
            </div>

            <p className="font-heading font-light leading-[1.18] mb-10" style={{ fontSize: 'clamp(32px, 3.2vw, 48px)' }}>
              <span style={{ fontSize: '1.4em', lineHeight: 0, verticalAlign: '-0.1em', color: 'var(--color-rust)' }}>"</span>
              Dibujo planos, sí, pero sobre todo diseño el modo en que alguien entrará a un cuarto a las seis de la tarde y{' '}
              <em style={{ fontStyle: 'italic', color: 'var(--color-rust)' }}>se quedará en silencio</em> un instante.
              <span style={{ fontSize: '1.4em', lineHeight: 0, verticalAlign: '-0.1em', color: 'var(--color-rust)' }}>"</span>
            </p>

            <p className="text-[15px] leading-[1.7] mb-8 max-w-[520px]" style={{ color: 'rgba(244,237,225,0.7)' }}>
              Fundadora y directora de TorreA. Arquitecta graduada en la UAM Azcapotzalco
            </p>

            <div className="grid grid-cols-3 gap-6 pt-8" style={{ borderTop: '1px solid rgba(255,255,255,0.14)' }}>
              {[
                { k: 'Fundación', v: '2014' },
                { k: 'Obras entregadas', v: '28' },
                { k: 'Premios', v: '07' },
              ].map(f => (
                <div key={f.k}>
                  <div className="font-mono text-[10px] tracking-[0.2em] uppercase mb-2" style={{ color: 'rgba(255,255,255,0.4)' }}>{f.k}</div>
                  <div className="font-heading text-[28px] font-light">{f.v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ———— PROCESS ———— */}
      <section className="py-20 md:py-40 px-6 md:px-16" style={{ background: 'var(--color-cream-2)' }}>
        <div className="max-w-[1200px] mx-auto mb-20">
          <h2 className="reveal font-heading font-light leading-[0.95]" style={{ fontSize: 'clamp(48px, 6vw, 88px)' }}>
            Un proceso en<br /><em className="italic">cuatro movimientos</em>.
          </h2>
        </div>
        <div
          className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-px"
          style={{ background: 'var(--color-edge)' }}
        >
          {[
            { n: '01 / Escucha', t: 'Conversación', ti: 'con el sitio', d: 'Recorremos el lugar en distintas horas. Registramos viento, ruido, sombras. Una obra empieza por lo que el terreno ya dice.', line: 'M_I' },
            { n: '02 / Dibujo', t: 'Trazo a', ti: 'mano', d: 'Dibujamos en papel, a escala, con lápiz blando. El programa nace dibujando, no tecleando.', line: 'M_II' },
            { n: '03 / Materia', t: 'Prueba', ti: 'física', d: 'Maquetas 1:50, pruebas de mortero, muestras de piedra. Aprobamos los materiales en la mano antes que en la pantalla.', line: 'M_III' },
            { n: '04 / Obra', t: 'Supervisión', ti: 'diaria', d: 'Acompañamos la obra hasta el último rodapié. Los detalles son el proyecto.', line: 'M_IV' },
          ].map(s => (
            <div
              key={s.line}
              className="reveal relative flex flex-col gap-4 p-6 md:p-[40px_24px] min-h-[200px] md:min-h-[340px] transition-colors duration-500"
              style={{ background: 'var(--color-cream-2)' }}
              onMouseEnter={e => (e.currentTarget.style.background = 'var(--color-cream)')}
              onMouseLeave={e => (e.currentTarget.style.background = 'var(--color-cream-2)')}
            >
              <span className="absolute top-6 right-6 font-mono text-[10px]" style={{ color: 'var(--color-mute)' }}>{s.line}</span>
              <span className="font-mono text-[10px] tracking-[0.2em]" style={{ color: 'var(--color-mute)' }}>{s.n}</span>
              <h3 className="font-heading text-[32px] font-normal leading-[1.05]">
                {s.t} <em className="italic">{s.ti}</em>
              </h3>
              <p className="text-[14px] leading-[1.6] mt-auto" style={{ color: 'var(--color-ink-2)' }}>{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ———— MAP ———— */}
      <section>
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-end px-6 md:px-16 pt-16 md:pt-[120px] pb-14 gap-5 md:gap-10">
          <h2 className="reveal font-heading font-light leading-[0.95]" style={{ fontSize: 'clamp(48px, 6vw, 88px)' }}>
            Geografía<br /><em className="italic">del estudio</em>
          </h2>
          <div className="hidden md:block" />
          <div className="reveal md:text-right font-mono text-[10px] tracking-[0.2em] uppercase" style={{ color: 'var(--color-mute)' }}>
            <div>6 ciudades · 4 estados</div>
            <div className="mt-[6px]">— activar para coordenadas —</div>
          </div>
        </div>
        <div className="relative h-[300px] md:h-[520px] overflow-hidden" style={{ background: 'var(--color-ink)' }}>
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: 'linear-gradient(rgba(244,237,225,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(244,237,225,0.06) 1px, transparent 1px)',
              backgroundSize: '80px 80px',
            }}
          />
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1200 520" preserveAspectRatio="none">
            <path d="M 120,360 Q 340,180 520,240 T 820,200 Q 960,160 1060,260" fill="none" stroke="rgba(244,237,225,0.18)" strokeWidth="1" strokeDasharray="2 6" />
            <path d="M 200,440 L 480,340 L 700,300 L 920,240 L 1040,200" fill="none" stroke="rgba(244,237,225,0.3)" strokeWidth="1" />
          </svg>
          {[
            { left: '41%', top: '58%', label: 'CDMX · 6 obras' },
            { left: '62%', top: '40%', label: 'Monterrey · 3' },
            { left: '75%', top: '45%', label: 'Valle de Bravo · 4' },
            { left: '86%', top: '28%', label: 'Mérida · 2' },
            { left: '22%', top: '74%', label: 'Oaxaca · 3' },
            { left: '55%', top: '78%', label: 'Huasca · 1' },
          ].map(pin => (
            <div
              key={pin.label}
              className="absolute font-mono text-[10px] tracking-[0.15em]"
              style={{ left: pin.left, top: pin.top, transform: 'translate(-50%, -50%)', color: 'var(--color-cream)' }}
            >
              <span
                className="block w-[10px] h-[10px] rounded-full"
                style={{ background: 'var(--color-rust)', animation: 'pulse 2.4s ease-out infinite' }}
              />
              <span
                className="map-pin-label absolute top-[-8px] left-[18px] whitespace-nowrap uppercase px-2 py-1"
                style={{ background: 'var(--color-ink)', border: '1px solid rgba(255,255,255,0.15)' }}
              >
                {pin.label}
              </span>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
