import { useId } from 'react'

type Variante = 'guinguette' | 'murphy' | 'fil'

const TUILE = 200
const NB = 16
const BRUN = '#5A3A26'
const PALETTE = ['#F2B544', '#B5523B', '#4F6B4A', '#C9A15B']
const CHAUD = '#FBD27A'

const hauteur = (t: number) => 6 * (1 - t) ** 2 + 80 * (1 - t) * t + 6 * t ** 2
const delai = (i: number) => `${((i * 37) % 23) / 10}s`

const CSS = `
.gn{position:absolute;left:0;right:0;top:100%;overflow:hidden;pointer-events:none;z-index:40}
.gn svg{display:block}
.gn-a{animation:gn-sc 2.6s ease-in-out infinite}
.gn-os{transform-box:view-box;animation:gn-bal 3.4s ease-in-out infinite alternate}
@keyframes gn-sc{0%,100%{opacity:.7}50%{opacity:1}}
@keyframes gn-bal{from{transform:rotate(-7deg)}to{transform:rotate(7deg)}}
@media (prefers-reduced-motion:reduce){.gn-a,.gn-os{animation:none}}
`

function Ampoule({
  x,
  y,
  couleur,
  i,
  halo,
}: {
  x: number
  y: number
  couleur: string
  i: number
  halo: string
}) {
  return (
    <g className="gn-a" style={{ animationDelay: delai(i) }}>
      <circle cx={x} cy={y + 12} r={12} fill={`url(#${halo})`} />
      <rect x={x - 2.5} y={y - 1} width={5} height={5} rx={1} fill={BRUN} />
      <path
        d={`M${x} ${y + 4}c4.5 0 6 4 6 7.5c0 3.6-2.7 6.5-6 6.5s-6-2.9-6-6.5c0-3.5 1.5-7.5 6-7.5z`}
        fill={couleur}
      />
      <ellipse cx={x - 2} cy={y + 9.5} rx={1.3} ry={2.4} fill="#fff" opacity={0.6} />
    </g>
  )
}

function Os({ x, y }: { x: number; y: number }) {
  const cy = y + 11
  return (
    <g className="gn-os" style={{ transformOrigin: `${x}px ${y}px` }}>
      <line x1={x} y1={y} x2={x} y2={cy - 2} stroke={BRUN} strokeWidth={0.8} />
      <g fill="#D9B77A">
        <circle cx={x - 6} cy={cy - 2} r={2.4} />
        <circle cx={x - 6} cy={cy + 2} r={2.4} />
        <circle cx={x + 6} cy={cy - 2} r={2.4} />
        <circle cx={x + 6} cy={cy + 2} r={2.4} />
        <rect x={x - 6} y={cy - 1.6} width={12} height={3.2} />
      </g>
    </g>
  )
}

export default function GuirlandeNoel({
  variante = 'murphy',
  className = '',
}: {
  variante?: Variante
  className?: string
}) {
  const halo = `gn-halo-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
  const W = TUILE * NB
  const H = variante === 'fil' ? 18 : 48
  const positions = variante === 'murphy' ? [0.12, 0.31, 0.5, 0.69, 0.88] : [0.14, 0.38, 0.62, 0.86]

  return (
    <div aria-hidden="true" className={`gn ${className}`} style={{ height: H }}>
      <style>{CSS}</style>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <defs>
          <radialGradient id={halo}>
            <stop offset="0" stopColor={CHAUD} stopOpacity={0.85} />
            <stop offset="1" stopColor={CHAUD} stopOpacity={0} />
          </radialGradient>
        </defs>
        {variante === 'fil' ? (
          <>
            <line x1={0} y1={5} x2={W} y2={5} stroke={BRUN} strokeWidth={1} />
            {Array.from({ length: W / 25 }, (_, k) => (
              <g key={k} className="gn-a" style={{ animationDelay: delai(k) }}>
                <circle cx={12.5 + k * 25} cy={6} r={6} fill={`url(#${halo})`} />
                <circle cx={12.5 + k * 25} cy={6} r={2.2} fill={k % 2 ? '#C9A15B' : CHAUD} />
              </g>
            ))}
          </>
        ) : (
          Array.from({ length: NB }, (_, n) => {
            const ox = n * TUILE
            return (
              <g key={n}>
                <path
                  d={`M${ox} 6Q${ox + 100} 40 ${ox + 200} 6`}
                  fill="none"
                  stroke={BRUN}
                  strokeWidth={1.2}
                />
                <circle cx={ox} cy={6} r={2} fill={BRUN} />
                {positions.map((t, k) => {
                  const x = ox + TUILE * t
                  const y = hauteur(t)
                  if (variante === 'murphy' && t === 0.5) return <Os key={k} x={x} y={y} />
                  const couleur = variante === 'murphy' ? PALETTE[(n + k) % 4] : CHAUD
                  return <Ampoule key={k} x={x} y={y} couleur={couleur} i={n * 5 + k} halo={halo} />
                })}
              </g>
            )
          })
        )}
      </svg>
    </div>
  )
}
