import Reveal from '../common/reveal'
import { Icon } from '../common/icons'
import { JOVENES } from '../../data/jovenes'

const ORO = '#e6c9a1'
const PINO = '#33504a'
const ORO_SUAVE = 'rgba(230,201,161,0.13)'
const ORO_BORDE = 'rgba(230,201,161,0.34)'

function Llamita({ size = 18, className = '', style }) {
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
      <path d="M16 4c3.6 5 6.4 8 6.4 12.2a6.4 6.4 0 0 1-12.8 0C9.6 13.9 12 12 13 8.6c1.4 1.6 2.4 2.6 3 4" />
      <path d="M16 18.4a2.8 2.8 0 1 1 0 5.6 2.8 2.8 0 0 1 0-5.6Z" />
    </svg>
  )
}

export default function JovenesContent() {
  return (
    <>
      {/* Presentación */}
      <section className="relative isolate overflow-hidden bg-ink py-16 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(60% 55% at 6% 0%, rgba(51,80,74,0.65), transparent 62%), radial-gradient(45% 45% at 96% 4%, rgba(230,201,161,0.16), transparent 66%)',
          }}
        />
        <div className="shell relative">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <Reveal className="mx-auto w-full max-w-[18rem]">
              <div className="relative aspect-square">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full border"
                  style={{ borderColor: ORO_BORDE }}
                />
                <div aria-hidden="true" className="absolute inset-[7%] rounded-full border border-bone/10" />
                <div
                  aria-hidden="true"
                  className="absolute inset-[13%] rounded-full opacity-25 blur-2xl"
                  style={{
                    background: 'conic-gradient(from 90deg, #33504a, #e6c9a1, #76792e, #33504a)',
                  }}
                />
                <img
                  src={JOVENES.emblema}
                  alt={JOVENES.emblemaAlt}
                  loading="lazy"
                  className="absolute inset-[10%] h-[80%] w-[80%] rounded-full object-cover shadow-[0_30px_60px_-30px_rgba(0,0,0,0.65)]"
                />
              </div>
              <p className="mt-6 text-center font-mono text-[0.55rem] uppercase tracking-[0.24em] text-bone/45">
                Sociedad de Jóvenes
              </p>
            </Reveal>

            <div>
              <Reveal as="p" className="eyebrow flex items-center gap-3" style={{ color: ORO }}>
                <Llamita size={12} />
                {JOVENES.nombre}
              </Reveal>
              <h2 className="display mt-5 text-[clamp(2rem,4vw,3.4rem)] text-bone">
                Una sola <em className="italic" style={{ color: ORO }}>misión</em>
              </h2>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-bone/65 sm:text-base">
                {JOVENES.introduccion}
              </p>

              <div className="mt-8 border-l-2 pl-5" style={{ borderColor: ORO }}>
                <p className="font-mono text-[0.56rem] uppercase tracking-[0.24em] text-bone/40">
                  Palabra para la juventud
                </p>
                <p className="mt-2 font-display text-[clamp(1.2rem,2vw,1.6rem)] leading-snug text-bone/90 italic">
                  “{JOVENES.versiculo.texto}”
                </p>
                <p className="mt-3 font-mono text-[0.58rem] uppercase tracking-[0.2em] text-bone/45">
                  {JOVENES.versiculo.referencia}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-14 grid gap-4 sm:grid-cols-3">
            {JOVENES.datos.map((dato, index) => (
              <Reveal
                key={dato.etiqueta}
                delay={index * 0.07}
                className="border border-bone/10 bg-night/40 p-6"
              >
                <p className="font-mono text-[0.55rem] uppercase tracking-[0.24em]" style={{ color: ORO }}>
                  {dato.etiqueta}
                </p>
                <p className="mt-3 font-display text-3xl leading-none text-bone">{dato.valor}</p>
                <p className="mt-3 text-xs leading-relaxed text-bone/55">{dato.detalle}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* La triple misión */}
      <section className="bg-bone py-16 text-ink sm:py-24">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Reveal as="p" className="eyebrow flex items-center gap-3" style={{ color: PINO }}>
                <Llamita size={12} />
                La misión
              </Reveal>
              <h2 className="display mt-5 max-w-[24ch] text-[clamp(1.9rem,3.6vw,3rem)]">
                Tres frentes, una misma misión.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-ink/60">
              El trabajo juvenil no se queda en la reunión del sábado: se sostiene en tres frentes
              que se complementan entre sí.
            </p>
          </div>

          <div className="mt-10 grid gap-px overflow-hidden border border-ink/10 bg-ink/10 md:grid-cols-3">
            {JOVENES.mision.map((frente, index) => (
              <Reveal
                key={frente.numero}
                delay={index * 0.06}
                className="group relative bg-bone p-7 transition-colors duration-500 hover:bg-[#faf7ea]"
              >
                <div className="flex items-center justify-between">
                  <span
                    className="grid h-11 w-11 place-items-center rounded-full"
                    style={{ backgroundColor: ORO_SUAVE, color: PINO }}
                  >
                    <Icon name={frente.icono} size={18} />
                  </span>
                  <span className="font-mono text-[0.55rem] tracking-[0.2em] text-ink/30">
                    {frente.numero}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-2xl leading-none">{frente.titulo}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/65">{frente.texto}</p>
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 h-px w-0 transition-all duration-700 group-hover:w-full"
                  style={{ backgroundColor: PINO }}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Objetivos y convicción */}
      <section className="relative isolate overflow-hidden bg-[#101a16] py-16 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(55% 50% at 94% 0%, rgba(51,80,74,0.55), transparent 65%), radial-gradient(45% 40% at 2% 96%, rgba(230,201,161,0.12), transparent 66%)',
          }}
        />
        <div className="shell relative grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <Reveal as="p" className="eyebrow flex items-center gap-3" style={{ color: ORO }}>
              <Llamita size={12} />
              Los objetivos
            </Reveal>
            <h2 className="display mt-5 max-w-[20ch] text-[clamp(1.9rem,3.6vw,2.9rem)] text-bone">
              Lo que buscamos en cada joven
            </h2>

            <ul className="mt-8 divide-y divide-bone/10 border-y border-bone/10">
              {JOVENES.objetivos.map((objetivo, index) => (
                <li key={objetivo} className="flex items-start gap-4 py-4 text-sm text-bone/70 sm:text-base">
                  <span className="mt-0.5 font-mono text-[0.55rem]" style={{ color: ORO }}>
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {objetivo}
                </li>
              ))}
            </ul>
          </div>

          <Reveal
            className="relative flex flex-col justify-between overflow-hidden border p-7 sm:p-9"
            style={{ borderColor: ORO_BORDE, backgroundColor: 'rgba(230,201,161,0.06)' }}
          >
            <div>
              <p className="eyebrow" style={{ color: ORO }}>
                Nuestra convicción
              </p>
              <blockquote className="mt-5 font-display text-[clamp(1.3rem,2.2vw,1.75rem)] leading-snug text-bone/85">
                {JOVENES.conviccion.texto}
              </blockquote>
            </div>
            <div className="mt-8 flex items-center gap-3 border-t border-bone/10 pt-5">
              <Llamita size={22} style={{ color: ORO }} />
              <p className="font-mono text-[0.56rem] uppercase tracking-[0.22em] text-bone/45">
                {JOVENES.conviccion.titulo}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Actividades y clubes */}
      <section className="bg-bone py-16 text-ink sm:py-24">
        <div className="shell grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div>
            <Reveal as="p" className="eyebrow" style={{ color: PINO }}>
              Actividades
            </Reveal>
            <h2 className="display mt-4 max-w-[18ch] text-[clamp(1.8rem,3.2vw,2.6rem)]">
              Lo que se vive en el ministerio
            </h2>
            <ul className="mt-8 divide-y divide-ink/10 border-y border-ink/10">
              {JOVENES.actividades.map((actividad, index) => (
                <li key={actividad} className="flex items-start gap-4 py-4 text-sm text-ink/70 sm:text-base">
                  <span className="mt-0.5 font-mono text-[0.55rem] text-ink/35">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {actividad}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <Reveal as="p" className="eyebrow" style={{ color: PINO }}>
              Organización
            </Reveal>
            <h2 className="display mt-4 max-w-[20ch] text-[clamp(1.8rem,3.2vw,2.6rem)]">
              {JOVENES.clubes.titulo}
            </h2>
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-ink/65 sm:text-base">
              {JOVENES.clubes.texto}
            </p>

            <div className="mt-7 space-y-3">
              {JOVENES.clubes.puntos.map((punto, index) => (
                <Reveal
                  key={punto}
                  delay={index * 0.06}
                  className="flex items-start gap-3 border px-5 py-4 text-sm leading-relaxed text-ink/70"
                  style={{ borderColor: 'rgba(51,80,74,0.22)', backgroundColor: 'rgba(51,80,74,0.05)' }}
                >
                  <Icon name="check" size={16} className="mt-0.5 shrink-0" />
                  <span>{punto}</span>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        <div className="shell mt-12">
          <Reveal className="flex items-start gap-3 border border-ink/15 px-5 py-4 text-xs leading-relaxed text-ink/50">
            <Llamita size={16} className="mt-0.5 shrink-0" style={{ color: PINO }} />
            <span>{JOVENES.nota}</span>
          </Reveal>
        </div>
      </section>
    </>
  )
}
