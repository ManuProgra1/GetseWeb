import Reveal from '../common/reveal'
import { Icon } from '../common/icons'
import { EXPLORADORES } from '../../data/exploradores'

const TONOS = {
  gold: { color: '#f0c14b', suave: 'rgba(240,193,75,0.14)', borde: 'rgba(240,193,75,0.4)' },
  red: { color: '#e57368', suave: 'rgba(200,16,46,0.16)', borde: 'rgba(229,115,104,0.38)' },
  blue: { color: '#84b6e8', suave: 'rgba(31,78,138,0.24)', borde: 'rgba(132,182,232,0.38)' },
}

function Estrella({ size = 18, className = '', style }) {
  return (
    <svg
      viewBox="0 0 32 32"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
      className={className}
      style={style}
    >
      <path d="M16 4 17.91 11.38 24.49 7.51 20.62 14.09 28 16 20.62 17.91 24.49 24.49 17.91 20.62 16 28 14.09 20.62 7.51 24.49 11.38 17.91 4 16 11.38 14.09 7.51 7.51 14.09 11.38Z" />
    </svg>
  )
}

function Cargo({ cargo }) {
  const tono = TONOS[cargo.tono] ?? TONOS.gold

  const principal = Boolean(cargo.principal)

  return (
    <div
      className={`relative flex h-full flex-col overflow-hidden border bg-night/45 p-5 ${
        principal ? 'sm:col-span-2 sm:p-6 lg:col-span-3' : ''
      }`}
      style={{
        borderColor: tono.borde,
        background: principal
          ? 'linear-gradient(115deg, rgba(240,193,75,0.14), rgba(27,42,36,0.4) 55%)'
          : undefined,
      }}
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px opacity-60"
        style={{ backgroundColor: tono.color }}
      />
      <div className="flex items-center gap-3">
        <span
          className={`grid shrink-0 place-items-center rounded-full ${
            principal ? 'h-10 w-10' : 'h-8 w-8'
          }`}
          style={{ backgroundColor: tono.suave, color: tono.color }}
        >
          <Estrella size={principal ? 18 : 14} />
        </span>
        <p
          className={`font-display leading-none text-bone ${
            principal ? 'text-2xl sm:text-3xl' : 'text-xl'
          }`}
        >
          {cargo.nombre}
        </p>
      </div>
      <p className="mt-3 max-w-2xl text-[0.82rem] leading-relaxed text-bone/55">
        {cargo.detalle}
      </p>
    </div>
  )
}

export default function ExploradoresContent() {
  return (
    <>
      {/* Emblema y colores */}
      <section className="relative isolate overflow-hidden bg-ink py-16 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(60% 55% at 8% 0%, rgba(31,78,138,0.4), transparent 62%), radial-gradient(45% 45% at 94% 2%, rgba(200,16,46,0.22), transparent 66%)',
          }}
        />
        <div className="shell relative">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <Reveal className="mx-auto w-full max-w-[19rem]">
              <div className="relative aspect-square">
                <div aria-hidden="true" className="absolute inset-0 rounded-full border border-gold/30" />
                <div aria-hidden="true" className="absolute inset-[7%] rounded-full border border-bone/10" />
                <div
                  aria-hidden="true"
                  className="absolute inset-[13%] rounded-full opacity-30 blur-2xl"
                  style={{
                    background: 'conic-gradient(from 90deg, #f0c14b, #c8102e, #1f4e8a, #f0c14b)',
                  }}
                />
                <img
                  src={EXPLORADORES.emblema}
                  alt={EXPLORADORES.emblemaAlt}
                  loading="lazy"
                  className="absolute inset-[10%] h-[80%] w-[80%] rounded-full object-cover shadow-[0_30px_60px_-30px_rgba(0,0,0,0.65)]"
                />
              </div>
              <p className="mt-6 text-center font-mono text-[0.55rem] uppercase tracking-[0.24em] text-bone/45">
                Significado del emblema
              </p>
            </Reveal>

            <div>
              <Reveal as="p" className="eyebrow flex items-center gap-3 text-gold">
                <Estrella size={12} />
                Exploradores del Rey
              </Reveal>
              <h2 className="display mt-5 text-[clamp(2rem,4vw,3.4rem)] text-bone">
                Un emblema con <em className="italic text-[#f0c14b]">significado</em>
              </h2>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-bone/65 sm:text-base">
                {EXPLORADORES.introduccion}
              </p>

              <div className="mt-8 flex flex-wrap gap-2">
                {EXPLORADORES.colores.map((bloque) => {
                  const tono = TONOS[bloque.tono]
                  return (
                    <span
                      key={bloque.id}
                      className="inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-[0.55rem] uppercase tracking-[0.18em] text-bone/70"
                      style={{ borderColor: tono.borde, backgroundColor: tono.suave }}
                    >
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: tono.color }}
                      />
                      {bloque.titulo}
                    </span>
                  )
                })}
              </div>

              <div className="mt-10 border-l-2 pl-5" style={{ borderColor: '#f0c14b' }}>
                <p className="font-mono text-[0.56rem] uppercase tracking-[0.24em] text-bone/40">
                  Lema del explorador
                </p>
                <p className="mt-2 font-display text-[clamp(1.5rem,2.6vw,2.1rem)] leading-tight text-bone">
                  {EXPLORADORES.lema.titulo}
                </p>
                <p className="mt-2 max-w-lg text-sm leading-relaxed text-bone/55">
                  {EXPLORADORES.lema.texto}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {EXPLORADORES.colores.map((bloque, index) => {
              const tono = TONOS[bloque.tono]
              return (
                <Reveal
                  key={bloque.id}
                  delay={index * 0.08}
                  className="relative flex h-full flex-col overflow-hidden border p-6 sm:p-7"
                  style={{ borderColor: tono.borde }}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background: `radial-gradient(110% 85% at 100% 0%, ${tono.suave}, transparent 65%)`,
                    }}
                  />
                  <div className="relative flex items-center justify-between">
                    <span
                      className="font-mono text-[0.55rem] uppercase tracking-[0.24em]"
                      style={{ color: tono.color }}
                    >
                      {bloque.etiqueta}
                    </span>
                    <Estrella size={20} style={{ color: tono.color, opacity: 0.7 }} />
                  </div>
                  <h3 className="relative mt-5 font-display text-[1.7rem] leading-none text-bone">
                    {bloque.titulo}
                  </h3>
                  <p className="relative mt-3 text-sm leading-relaxed text-bone/55">
                    {bloque.resumen}
                  </p>
                  <ul className="relative mt-5 space-y-2.5 border-t border-bone/10 pt-4">
                    {bloque.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-bone/75">
                        <span
                          className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ backgroundColor: tono.color }}
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* Promesa, consigna y lema del día */}
      <section className="border-t border-bone/10 bg-[#101a16] py-16 sm:py-20">
        <div className="shell">
          <div className="grid gap-4 lg:grid-cols-[1.25fr_0.75fr]">
            <Reveal className="relative overflow-hidden border border-gold/25 bg-gradient-to-br from-[#1a2540] via-ink to-ink p-8 sm:p-10">
              <p className="eyebrow text-gold/80">La promesa</p>
              <blockquote className="mt-5 max-w-2xl font-display text-[clamp(1.35rem,2.4vw,1.9rem)] leading-snug text-bone/90">
                “{EXPLORADORES.promesa}”
              </blockquote>
              <Estrella
                size={120}
                className="pointer-events-none absolute -right-6 -bottom-8"
                style={{ color: 'rgba(240,193,75,0.1)' }}
              />
            </Reveal>

            <div className="grid gap-4">
              <Reveal
                delay={0.08}
                className="border p-6"
                style={{ borderColor: TONOS.red.borde, backgroundColor: TONOS.red.suave }}
              >
                <p className="eyebrow" style={{ color: TONOS.red.color }}>
                  La consigna
                </p>
                <p className="mt-3 text-sm leading-relaxed text-bone/80">
                  “{EXPLORADORES.consigna.texto}”
                </p>
                <p className="mt-3 font-mono text-[0.58rem] uppercase tracking-[0.2em] text-bone/45">
                  {EXPLORADORES.consigna.referencia}
                </p>
              </Reveal>

              <Reveal
                delay={0.16}
                className="border p-6"
                style={{ borderColor: TONOS.blue.borde, backgroundColor: TONOS.blue.suave }}
              >
                <p className="eyebrow" style={{ color: TONOS.blue.color }}>
                  Lema del día
                </p>
                <p className="mt-3 font-display text-xl leading-snug text-bone/85 italic">
                  {EXPLORADORES.lemaDelDia}
                </p>
              </Reveal>
            </div>
          </div>

          <Reveal className="mt-4 flex flex-col gap-5 border border-bone/10 bg-night/35 p-6 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
            <div>
              <p className="eyebrow text-gold/70">Promesa a la bandera cristiana</p>
              <p className="mt-3 max-w-2xl font-display text-lg leading-snug text-bone/70 italic">
                {EXPLORADORES.promesaBandera}
              </p>
            </div>
            <Estrella size={44} className="shrink-0 text-gold/40" />
          </Reveal>
        </div>
      </section>

      {/* El código */}
      <section className="bg-bone py-16 text-ink sm:py-24">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Reveal
                as="p"
                className="eyebrow flex items-center gap-3"
                style={{ color: '#1f4e8a' }}
              >
                <Estrella size={12} />
                El código
              </Reveal>
              <h2 className="display mt-5 max-w-[22ch] text-[clamp(1.9rem,3.6vw,3rem)]">
                Ocho palabras que se viven, no solo se dicen.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-ink/60">
              El Código de los Exploradores del Rey marca la manera de hablar, de servir y de
              tratar a los demás en la casa, la escuela y la iglesia.
            </p>
          </div>

          <div className="mt-10 grid gap-px overflow-hidden border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-4">
            {EXPLORADORES.codigo.map((punto, index) => (
              <Reveal
                key={punto.nombre}
                delay={index * 0.04}
                className="group relative bg-bone p-6 transition-colors duration-500 hover:bg-[#faf7ea]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[0.55rem] tracking-[0.2em] text-ink/35">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <Estrella
                    size={18}
                    className="text-[#1f4e8a]/40 transition-colors duration-500 group-hover:text-[#c8102e]/70"
                  />
                </div>
                <h3 className="mt-5 font-display text-2xl leading-none">{punto.nombre}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/65">{punto.detalle}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Jerarquía */}
      <section className="relative isolate overflow-hidden bg-ink py-16 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(55% 50% at 95% 4%, rgba(31,78,138,0.32), transparent 65%), radial-gradient(45% 40% at 4% 96%, rgba(200,16,46,0.16), transparent 66%)',
          }}
        />
        <div className="shell relative">
          <Reveal as="p" className="eyebrow flex items-center gap-3 text-gold">
            <Estrella size={12} />
            Organización
          </Reveal>
          <h2 className="display mt-5 max-w-[20ch] text-[clamp(1.9rem,3.8vw,3.2rem)] text-bone">
            Quién va en cada cargo
          </h2>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-bone/60 sm:text-base">
            La junta directiva dirige y administra; el consejo de formación acompaña el
            crecimiento de cada explorador; y el equipo de servicio sostiene el ministerio con
            oración y trabajo.
          </p>

          <div className="relative mt-12">
            <span
              aria-hidden="true"
              className="absolute top-2 left-3 bottom-2 w-px bg-gradient-to-b from-gold/50 via-bone/15 to-transparent"
            />
            <div className="space-y-10">
              {EXPLORADORES.jerarquia.map((tier, index) => (
                <Reveal key={tier.nivel} delay={index * 0.06} className="relative pl-10 sm:pl-14">
                  <span
                    className="absolute top-1 left-0 grid h-6 w-6 place-items-center rounded-full border bg-ink"
                    style={{ borderColor: TONOS.gold.borde, color: TONOS.gold.color }}
                  >
                    <Estrella size={12} />
                  </span>
                  <p className="font-mono text-[0.58rem] uppercase tracking-[0.24em] text-gold/85">
                    {tier.nivel}
                  </p>
                  {tier.nota && (
                    <p className="mt-2 max-w-xl text-sm text-bone/45">{tier.nota}</p>
                  )}
                  <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {tier.cargos.map((cargo) => (
                      <Cargo key={cargo.nombre} cargo={cargo} />
                    ))}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal className="mt-10 flex items-start gap-3 border border-bone/10 bg-night/35 p-5 text-xs leading-relaxed text-bone/45">
            <Icon name="users" size={16} className="mt-0.5 shrink-0 text-gold/60" />
            <span>{EXPLORADORES.nota}</span>
          </Reveal>
        </div>
      </section>
    </>
  )
}
