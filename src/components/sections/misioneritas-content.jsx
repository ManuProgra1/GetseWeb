import Reveal from '../common/reveal'
import { Icon } from '../common/icons'
import { MISIONERITAS } from '../../data/misioneritas'

const ROSA = '#cf7d96'
const ROSA_SUAVE = 'rgba(207,125,150,0.16)'
const ROSA_BORDE = 'rgba(207,125,150,0.4)'

function Flor({ size = 18, className = '', style }) {
  return (
    <svg
      viewBox="0 0 32 32"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      style={style}
    >
      <path d="M16 12.8a3.2 3.2 0 1 1 0 6.4 3.2 3.2 0 0 1 0-6.4Z" />
      <path d="M16 12.8c-1.4-2.4-1.1-5 1.6-6.1 1.6 2 1.2 4.4-1.6 6.1Z" />
      <path d="M19.2 16c2.4-1.4 5-1.1 6.1 1.6-2 1.6-4.4 1.2-6.1-1.6Z" />
      <path d="M16 19.2c1.4 2.4 1.1 5-1.6 6.1-1.6-2-1.2-4.4 1.6-6.1Z" />
      <path d="M12.8 16c-2.4 1.4-5 1.1-6.1-1.6 2-1.6 4.4-1.2 6.1 1.6Z" />
    </svg>
  )
}

export default function MisioneritasContent() {
  return (
    <>
      {/* Presentación */}
      <section className="relative isolate overflow-hidden bg-ink py-16 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(60% 55% at 6% 0%, rgba(207,125,150,0.28), transparent 62%), radial-gradient(45% 45% at 96% 4%, rgba(169,139,196,0.18), transparent 66%)',
          }}
        />
        <div className="shell relative">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <Reveal className="mx-auto w-full max-w-[18rem]">
              <div className="relative aspect-square">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full border"
                  style={{ borderColor: ROSA_BORDE }}
                />
                <div aria-hidden="true" className="absolute inset-[7%] rounded-full border border-bone/10" />
                <div
                  aria-hidden="true"
                  className="absolute inset-[13%] rounded-full opacity-30 blur-2xl"
                  style={{
                    background: 'conic-gradient(from 120deg, #cf7d96, #a98bc4, #7fb7a8, #e3b04b, #cf7d96)',
                  }}
                />
                <img
                  src={MISIONERITAS.emblema}
                  alt={MISIONERITAS.emblemaAlt}
                  loading="lazy"
                  className="absolute inset-[10%] h-[80%] w-[80%] rounded-full object-cover shadow-[0_30px_60px_-30px_rgba(0,0,0,0.65)]"
                />
              </div>
              <p className="mt-6 text-center font-mono text-[0.55rem] uppercase tracking-[0.24em] text-bone/45">
                Departamento de discipulado
              </p>
            </Reveal>

            <div>
              <Reveal
                as="p"
                className="eyebrow flex items-center gap-3"
                style={{ color: ROSA }}
              >
                <Flor size={12} />
                {MISIONERITAS.nombre}
              </Reveal>
              <h2 className="display mt-5 text-[clamp(2rem,4vw,3.4rem)] text-bone">
                Porque nos <em className="italic" style={{ color: ROSA }}>interesamos</em>, servimos
              </h2>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-bone/65 sm:text-base">
                {MISIONERITAS.introduccion}
              </p>

              <div className="mt-8 border-l-2 pl-5" style={{ borderColor: ROSA }}>
                <p className="font-mono text-[0.56rem] uppercase tracking-[0.24em] text-bone/40">
                  Lema del ministerio
                </p>
                <p className="mt-2 font-display text-[clamp(1.4rem,2.4vw,1.9rem)] leading-tight text-bone/90 italic">
                  “{MISIONERITAS.lema}”
                </p>
              </div>
            </div>
          </div>

          <div className="mt-14 grid gap-4 sm:grid-cols-3">
            {MISIONERITAS.datos.map((dato, index) => (
              <Reveal
                key={dato.etiqueta}
                delay={index * 0.07}
                className="border border-bone/10 bg-night/40 p-6"
              >
                <p className="font-mono text-[0.55rem] uppercase tracking-[0.24em]" style={{ color: ROSA }}>
                  {dato.etiqueta}
                </p>
                <p className="mt-3 font-display text-3xl leading-none text-bone">{dato.valor}</p>
                <p className="mt-3 text-xs leading-relaxed text-bone/55">{dato.detalle}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Propósito y enfoque */}
      <section className="bg-bone py-16 text-ink sm:py-24">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Reveal as="p" className="eyebrow flex items-center gap-3" style={{ color: ROSA }}>
                <Flor size={12} />
                Propósito y enfoque
              </Reveal>
              <h2 className="display mt-5 max-w-[22ch] text-[clamp(1.9rem,3.6vw,3rem)]">
                Formar niñas y jóvenes con los pies en la tierra y el corazón en Dios.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-ink/60">
              El ministerio trabaja tres áreas que se sostienen entre sí: la formación personal, el
              servicio a otros y la vida de la iglesia.
            </p>
          </div>

          <div className="mt-10 grid gap-px overflow-hidden border border-ink/10 bg-ink/10 md:grid-cols-3">
            {MISIONERITAS.pilares.map((pilar, index) => (
              <Reveal
                key={pilar.titulo}
                delay={index * 0.06}
                className="group relative bg-bone p-7 transition-colors duration-500 hover:bg-[#faf7ea]"
              >
                <span
                  className="grid h-11 w-11 place-items-center rounded-full"
                  style={{ backgroundColor: ROSA_SUAVE, color: ROSA }}
                >
                  <Icon name={pilar.icono} size={18} />
                </span>
                <h3 className="mt-6 font-display text-2xl leading-none">{pilar.titulo}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/65">{pilar.texto}</p>
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 h-px w-0 transition-all duration-700 group-hover:w-full"
                  style={{ backgroundColor: ROSA }}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Grupos y distintivos */}
      <section className="relative isolate overflow-hidden bg-[#101a16] py-16 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(55% 50% at 92% 0%, rgba(207,125,150,0.22), transparent 65%), radial-gradient(45% 40% at 2% 96%, rgba(126,159,208,0.14), transparent 66%)',
          }}
        />
        <div className="shell relative">
          <Reveal as="p" className="eyebrow flex items-center gap-3" style={{ color: ROSA }}>
            <Flor size={12} />
            Organización
          </Reveal>
          <h2 className="display mt-5 max-w-[20ch] text-[clamp(1.9rem,3.8vw,3.2rem)] text-bone">
            Grupos y distintivos
          </h2>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-bone/60 sm:text-base">
            Los programas se dividen por edades y cada etapa tiene su propio nombre y distintivo.
            En Guatemala y en Getsemaní, los grupos se organizan según la edad de las participantes.
          </p>

          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {MISIONERITAS.grupos.map((grupo, index) => (
              <Reveal
                key={grupo.nombre}
                delay={index * 0.05}
                className="flex items-center justify-between gap-4 border border-bone/10 bg-night/40 p-5"
              >
                <div className="flex items-center gap-3">
                  <span
                    className="grid h-9 w-9 place-items-center rounded-full"
                    style={{ backgroundColor: `${grupo.tono}26`, color: grupo.tono }}
                  >
                    <Flor size={15} />
                  </span>
                  <p className="font-display text-xl leading-none text-bone">{grupo.nombre}</p>
                </div>
                <span className="font-mono text-[0.55rem] text-bone/30">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-6 flex items-start gap-3 border border-bone/10 bg-ink/30 p-5 text-xs leading-relaxed text-bone/45">
            <Icon name="users" size={16} className="mt-0.5 shrink-0 text-[#cf7d96]" />
            <span>{MISIONERITAS.gruposNota}</span>
          </Reveal>
        </div>
      </section>

      {/* Actividades y promesas */}
      <section className="bg-bone py-16 text-ink sm:py-24">
        <div className="shell grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <Reveal as="p" className="eyebrow" style={{ color: ROSA }}>
              Actividades
            </Reveal>
            <h2 className="display mt-4 max-w-[18ch] text-[clamp(1.8rem,3.2vw,2.6rem)]">
              Lo que se vive en el ministerio
            </h2>
            <ul className="mt-8 divide-y divide-ink/10 border-y border-ink/10">
              {MISIONERITAS.actividades.map((actividad, index) => (
                <li
                  key={actividad}
                  className="flex items-start gap-4 py-4 text-sm text-ink/70 sm:text-base"
                >
                  <span className="mt-0.5 font-mono text-[0.55rem] text-ink/35">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {actividad}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <Reveal as="p" className="eyebrow" style={{ color: ROSA }}>
              Las promesas
            </Reveal>
            <h2 className="display mt-4 max-w-[18ch] text-[clamp(1.8rem,3.2vw,2.6rem)]">
              Compromisos que se recitan y se viven
            </h2>
            <div className="mt-8 space-y-3">
              {MISIONERITAS.promesas.map((promesa, index) => (
                <Reveal
                  key={promesa.titulo}
                  delay={index * 0.06}
                  className="border p-5"
                  style={{ borderColor: ROSA_BORDE, backgroundColor: 'rgba(207,125,150,0.07)' }}
                >
                  <div className="flex items-center gap-3">
                    <Flor size={16} style={{ color: ROSA }} />
                    <p className="font-display text-xl leading-none">{promesa.titulo}</p>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-ink/65">{promesa.texto}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        <div className="shell mt-12">
          <Reveal className="flex items-start gap-3 border border-ink/15 px-5 py-4 text-xs leading-relaxed text-ink/50">
            <Flor size={16} className="mt-0.5 shrink-0" style={{ color: ROSA }} />
            <span>{MISIONERITAS.nota}</span>
          </Reveal>
        </div>
      </section>
    </>
  )
}
