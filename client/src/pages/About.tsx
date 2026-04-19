import { useEffect } from 'react'

const awards = [
  { yr: '2026', t: 'Bienal Iberoamericana ·', ti: 'mención', cat: 'Categoría obra construida', loc: 'Madrid · ES' },
  { yr: '2025', t: 'Dezeen Awards · longlist', ti: '', cat: 'Casa Entre Muros', loc: 'Londres · UK' },
  { yr: '2024', t: 'Arquine · publicación', ti: '', cat: 'Retiro Huasca · N.° 108', loc: 'México · MX' },
  { yr: '2023', t: 'Domus ·', ti: 'selección', cat: 'Jóvenes arquitectos MX', loc: 'Milán · IT' },
  { yr: '2022', t: 'Bienal CAM · primer lugar', ti: '', cat: 'Capilla del Viento', loc: 'CDMX · MX' },
  { yr: '2020', t: 'Premio Obras · emergente', ti: '', cat: 'Estudio del año', loc: 'CDMX · MX' },
]

export default function About() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(en => {
        if (en.isIntersecting) { en.target.classList.add('on'); obs.unobserve(en.target) }
      }),
      { threshold: 0.15 }
    )
    document.querySelectorAll('.reveal').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <>
      {/* Hero */}
      <section className="pt-[140px]">
        <div className="max-w-[1440px] mx-auto mb-[120px] px-6 md:px-16">
          <h1
            className="reveal font-heading font-light leading-[0.9] tracking-[-0.02em]"
            style={{ fontSize: 'clamp(64px, 10vw, 180px)' }}
          >
            El <em className="italic">estudio</em>,<br />por dentro.
          </h1>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-10 items-start">
            <div className="font-mono text-[10px] tracking-[0.25em] uppercase" style={{ color: 'var(--color-mute)' }}>
              § Presentación · 2026
            </div>
            <p
              className="font-heading font-light leading-[1.3] max-w-[30ch]"
              style={{ fontSize: 'clamp(22px, 2.2vw, 32px)' }}
            >
              TorreA es un taller pequeño y deliberado. Trabajamos en no más de seis obras a la vez. Cada proyecto pasa por las manos de Michelle Torres desde el boceto hasta la última visita de obra.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-[120px] px-6 md:px-16" style={{ background: 'var(--color-bone)' }}>
        <div className="max-w-[1440px] mx-auto">
          <h2
            className="reveal font-heading font-light leading-none mb-20 max-w-[18ch]"
            style={{ fontSize: 'clamp(40px, 5vw, 72px)' }}
          >
            Tres <em className="italic">apuestas</em><br />del trabajo.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { n: '§ 01', t: 'Pocos', ti: 'proyectos', p: 'Rechazamos más encargos de los que aceptamos. Trabajar con menos permite trabajar con más hondura: cada detalle recibe la atención que merece, cada visita de obra es presencial.' },
              { n: '§ 02', t: 'Materia', ti: 'real', p: 'Concreto, piedra, madera, tierra. Evitamos los acabados simuladores. Si el muro es de piedra, es de piedra; si la mesa es de encino, sigue siendo árbol.' },
              { n: '§ 03', t: 'Paciencia', ti: 'radical', p: 'El proyecto y la obra toman el tiempo que necesitan. Un buen detalle se diseña tres veces; un mal detalle se repara diez.' },
            ].map(v => (
              <div key={v.n} className="reveal pt-6" style={{ borderTop: '1px solid var(--color-edge)' }}>
                <div className="font-mono text-[10px] tracking-[0.2em] mb-4" style={{ color: 'var(--color-mute)' }}>{v.n}</div>
                <h3 className="font-heading text-[32px] font-normal mb-3">
                  {v.t} <em className="italic">{v.ti}</em>
                </h3>
                <p className="text-[15px] leading-[1.7]" style={{ color: 'var(--color-ink-2)' }}>{v.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="py-[120px] px-6 md:px-16">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-wrap justify-between items-baseline mb-10 gap-4">
            <h2 className="font-heading font-light text-[48px]">
              Reconocimientos <em className="italic">·</em> prensa
            </h2>
            <span className="font-mono text-[10px] tracking-[0.18em] uppercase" style={{ color: 'var(--color-mute)' }}>2018 — 2026</span>
          </div>
          <div>
            {awards.map((a, i) => (
              <div
                key={i}
                className="awards-row grid gap-3 md:gap-6 py-5 font-mono text-[11px] tracking-[0.15em] uppercase"
                style={{ borderTop: '1px solid var(--color-edge)' }}
              >
                <span>{a.yr}</span>
                <span className="font-heading text-[20px] md:text-[22px] tracking-normal normal-case font-normal">
                  {a.t}{a.ti && <em className="italic"> {a.ti}</em>}
                  {/* Cat + loc visible only on mobile, inline below title */}
                  <span className="block mt-1 md:hidden font-mono text-[10px] tracking-[0.15em] uppercase" style={{ color: 'var(--color-mute)' }}>
                    {a.cat} · {a.loc}
                  </span>
                </span>
                <span className="awards-col-hide">{a.cat}</span>
                <span className="awards-col-hide">{a.loc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
