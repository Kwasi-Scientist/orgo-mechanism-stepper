import type { EnergyPoint } from './types'

function curvePath(points: { x: number; y: number }[]): string {
  if (points.length === 0) return ''
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`
  let d = `M ${points[0].x} ${points[0].y}`
  for (let i = 0; i < points.length - 1; i += 1) {
    const p0 = points[i]
    const p1 = points[i + 1]
    const cx = (p0.x + p1.x) / 2
    d += ` C ${cx} ${p0.y}, ${cx} ${p1.y}, ${p1.x} ${p1.y}`
  }
  return d
}

export function EnergyDiagram({
  points,
  activeIndex,
  hideLabels = false,
}: {
  points: EnergyPoint[]
  activeIndex: number
  hideLabels?: boolean
}) {
  const width = 520
  const height = 240
  const padL = 52
  const padR = 18
  const padT = 28
  const padB = 46
  const maxE = Math.max(...points.map((p) => p.energy), 1)
  const minE = Math.min(...points.map((p) => p.energy), 0)
  const span = Math.max(maxE - minE, 1)
  const mapped = points.map((point, i) => {
    const x = padL + (i * (width - padL - padR)) / Math.max(points.length - 1, 1)
    const y = padT + ((maxE - point.energy) / span) * (height - padT - padB)
    return { ...point, x, y, i }
  })

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="h-auto w-full" role="img" aria-label="Reaction coordinate energy diagram">
      <rect width={width} height={height} fill="#0C0D0E" rx="12" />
      <line x1={padL} y1={padT} x2={padL} y2={height - padB} stroke="#2A2E33" strokeWidth="1.5" />
      <line x1={padL} y1={height - padB} x2={width - padR} y2={height - padB} stroke="#2A2E33" strokeWidth="1.5" />
      <text x={16} y={height / 2} fill="#A8A49C" fontSize="13" transform={`rotate(-90 16 ${height / 2})`} textAnchor="middle">
        Free energy
      </text>
      <text x={width / 2} y={height - 12} fill="#A8A49C" fontSize="13" textAnchor="middle">
        Reaction coordinate
      </text>
      <path d={curvePath(mapped)} fill="none" stroke="#F2F0EC" strokeWidth="2.2" />
      {mapped.map((point) => {
        const active = point.i === activeIndex
        const isTs = point.kind === 'ts'
        const fill = isTs ? '#F59E0B' : point.kind === 'intermediate' ? '#60A5FA' : '#34D399'
        return (
          <g key={`${point.label}-${point.i}`}>
            {isTs ? (
              <polygon
                points={`${point.x},${point.y - 7} ${point.x + 6},${point.y + 5} ${point.x - 6},${point.y + 5}`}
                fill={active ? fill : '#121417'}
                stroke={fill}
                strokeWidth="2"
              />
            ) : (
              <circle cx={point.x} cy={point.y} r={active ? 6.5 : 4.5} fill={active ? fill : '#121417'} stroke={fill} strokeWidth="2" />
            )}
            {hideLabels ? null : (
              <text
                x={point.x}
                y={point.y - 12}
                textAnchor="middle"
                fill={active ? '#F2F0EC' : '#A8A49C'}
                fontSize="12"
                fontWeight={active ? 700 : 500}
              >
                {isTs ? `${point.label} ‡` : point.label}
              </text>
            )}
          </g>
        )
      })}
    </svg>
  )
}
