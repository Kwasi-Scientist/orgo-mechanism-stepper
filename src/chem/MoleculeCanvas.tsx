import { INK, MUTED, TONE } from './colors'
import type { Annotation, Atom, Bond, CurvedArrow, NewmanView, Scene } from './types'

function atomMap(atoms: Atom[]): Map<string, Atom> {
  return new Map(atoms.map((atom) => [atom.id, atom]))
}

function bondVector(a: Atom, b: Atom) {
  const dx = b.x - a.x
  const dy = b.y - a.y
  const len = Math.hypot(dx, dy) || 1
  return { dx, dy, len, ux: dx / len, uy: dy / len, px: -dy / len, py: dx / len }
}

function labelRadius(atom: Atom): number {
  if (atom.hideLabel || atom.el === '') return 8
  if (atom.el.length === 1) return 14
  return 7 + atom.el.length * 5.6
}

function LonePairs({ atom, bonds, atoms }: { atom: Atom; bonds: Bond[]; atoms: Map<string, Atom> }) {
  if (!atom.lp) return null
  const occupied: number[] = []
  for (const bond of bonds) {
    if (bond.a !== atom.id && bond.b !== atom.id) continue
    const other = atoms.get(bond.a === atom.id ? bond.b : bond.a)
    if (!other) continue
    occupied.push(Math.atan2(other.y - atom.y, other.x - atom.x))
  }
  const candidates = [ -Math.PI / 2, 0, Math.PI / 2, Math.PI, -Math.PI / 4, Math.PI / 4, (3 * Math.PI) / 4, (-3 * Math.PI) / 4 ]
  const chosen: number[] = []
  for (const angle of candidates) {
    if (chosen.length >= atom.lp) break
    const clash = occupied.some((occ) => {
      let d = Math.abs(angle - occ)
      if (d > Math.PI) d = 2 * Math.PI - d
      return d < 0.7
    })
    const tooClose = chosen.some((c) => {
      let d = Math.abs(angle - c)
      if (d > Math.PI) d = 2 * Math.PI - d
      return d < 0.7
    })
    if (!clash && !tooClose) chosen.push(angle)
  }
  const r = labelRadius(atom) + 8
  return (
    <g>
      {chosen.map((angle, i) => {
        const cx = atom.x + Math.cos(angle) * r
        const cy = atom.y + Math.sin(angle) * r
        const ox = Math.cos(angle + Math.PI / 2) * 3.1
        const oy = Math.sin(angle + Math.PI / 2) * 3.1
        return (
          <g key={`${atom.id}-lp-${i}`}>
            <circle cx={cx - ox} cy={cy - oy} r={1.7} fill={INK} />
            <circle cx={cx + ox} cy={cy + oy} r={1.7} fill={INK} />
          </g>
        )
      })}
    </g>
  )
}

function BondMark({ bond, atoms }: { bond: Bond; atoms: Map<string, Atom> }) {
  const a = atoms.get(bond.a)
  const b = atoms.get(bond.b)
  if (!a || !b) return null
  const v = bondVector(a, b)
  const ra = labelRadius(a)
  const rb = labelRadius(b)
  const x1 = a.x + v.ux * ra
  const y1 = a.y + v.uy * ra
  const x2 = b.x - v.ux * rb
  const y2 = b.y - v.uy * rb
  const kind = bond.kind ?? 'solid'
  const order = bond.order ?? 1

  if (kind === 'wedge') {
    const w = 7
    return (
      <polygon
        points={`${x1},${y1} ${x2 + v.px * w},${y2 + v.py * w} ${x2 - v.px * w},${y2 - v.py * w}`}
        fill={INK}
      />
    )
  }

  if (kind === 'dash') {
    const ticks = 7
    return (
      <g>
        {Array.from({ length: ticks }, (_, i) => {
          const t = (i + 1) / (ticks + 1)
          const x = x1 + (x2 - x1) * t
          const y = y1 + (y2 - y1) * t
          const w = 1.4 + t * 6
          return (
            <line
              key={i}
              x1={x + v.px * w}
              y1={y + v.py * w}
              x2={x - v.px * w}
              y2={y - v.py * w}
              stroke={INK}
              strokeWidth={1.7}
              strokeLinecap="round"
            />
          )
        })}
      </g>
    )
  }

  const dash = kind === 'partial' ? '5 4' : undefined
  const width = kind === 'partial' ? 2 : 2.2
  if (order === 1) {
    return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={INK} strokeWidth={width} strokeDasharray={dash} strokeLinecap="round" />
  }
  const gap = 3.4
  return (
    <g>
      <line x1={x1 + v.px * gap} y1={y1 + v.py * gap} x2={x2 + v.px * gap} y2={y2 + v.py * gap} stroke={INK} strokeWidth={2} strokeLinecap="round" />
      <line x1={x1 - v.px * gap} y1={y1 - v.py * gap} x2={x2 - v.px * gap} y2={y2 - v.py * gap} stroke={INK} strokeWidth={2} strokeLinecap="round" />
      {order === 3 ? <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={INK} strokeWidth={2} /> : null}
    </g>
  )
}

function ChargeMark({ atom }: { atom: Atom }) {
  if (!atom.charge) return null
  const partial = atom.charge.startsWith('δ')
  const x = atom.x + labelRadius(atom) + 8
  const y = atom.y - labelRadius(atom) - 2
  if (partial) {
    return (
      <text x={x} y={y} fill={atom.charge === 'δ+' ? TONE.pi : TONE.lg} fontSize="12" fontFamily="JetBrains Mono, monospace" fontWeight="600">
        {atom.charge}
      </text>
    )
  }
  return (
    <g>
      <circle cx={x} cy={y - 3} r={7} fill="#0C0D0E" stroke={INK} strokeWidth="1.2" />
      <text x={x} y={y} textAnchor="middle" fill={INK} fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="700">
        {atom.charge}
      </text>
    </g>
  )
}

function ArrowMark({ arrow }: { arrow: CurvedArrow }) {
  const color = TONE[arrow.tone]
  const dx = arrow.x2 - arrow.cx
  const dy = arrow.y2 - arrow.cy
  const len = Math.hypot(dx, dy) || 1
  const ux = dx / len
  const uy = dy / len
  const px = -uy
  const py = ux
  const tipX = arrow.x2
  const tipY = arrow.y2
  const leftX = tipX - ux * 10 + px * 4.5
  const leftY = tipY - uy * 10 + py * 4.5
  const rightX = tipX - ux * 10 - px * 4.5
  const rightY = tipY - uy * 10 - py * 4.5
  return (
    <g>
      <path
        d={`M ${arrow.x1} ${arrow.y1} Q ${arrow.cx} ${arrow.cy} ${arrow.x2} ${arrow.y2}`}
        fill="none"
        stroke={color}
        strokeWidth={2.4}
        strokeLinecap="round"
      />
      <polygon points={`${tipX},${tipY} ${leftX},${leftY} ${rightX},${rightY}`} fill={color} />
    </g>
  )
}

function AnnotationMark({ item }: { item: Annotation }) {
  const fill = item.tone === 'ink' || !item.tone ? INK : item.tone === 'muted' ? MUTED : TONE[item.tone]
  return (
    <text x={item.x} y={item.y} fill={fill} fontSize="12" fontFamily="Inter, sans-serif" fontWeight="600">
      {item.text}
    </text>
  )
}

function Newman({ view, x, y }: { view: NewmanView; x: number; y: number }) {
  const r = 28
  return (
    <g transform={`translate(${x} ${y})`}>
      <text x={0} y={-108} textAnchor="middle" fill={MUTED} fontSize="12" fontFamily="Inter, sans-serif">
        Newman projection
      </text>
      {view.rear.map((sub) => {
        const rad = ((sub.angle - 90) * Math.PI) / 180
        const x2 = Math.cos(rad) * 62
        const y2 = Math.sin(rad) * 62
        return (
          <g key={`rear-${sub.label}-${sub.angle}`}>
            <line x1={0} y1={0} x2={x2} y2={y2} stroke={MUTED} strokeWidth={2} />
            <text x={Math.cos(rad) * 78} y={Math.sin(rad) * 78 + 4} textAnchor="middle" fill={sub.tone ? TONE[sub.tone] : INK} fontSize="13" fontWeight="700">
              {sub.label}
            </text>
          </g>
        )
      })}
      <circle cx={0} cy={0} r={r} fill="#0C0D0E" stroke={INK} strokeWidth={2} />
      {view.front.map((sub) => {
        const rad = ((sub.angle - 90) * Math.PI) / 180
        return (
          <g key={`front-${sub.label}-${sub.angle}`}>
            <line x1={Math.cos(rad) * r} y1={Math.sin(rad) * r} x2={Math.cos(rad) * 48} y2={Math.sin(rad) * 48} stroke={INK} strokeWidth={2.2} />
            <text x={Math.cos(rad) * 62} y={Math.sin(rad) * 62 + 4} textAnchor="middle" fill={sub.tone ? TONE[sub.tone] : INK} fontSize="13" fontWeight="700">
              {sub.label}
            </text>
          </g>
        )
      })}
      <text x={0} y={112} textAnchor="middle" fill={INK} fontSize="11" fontFamily="Inter, sans-serif">
        {view.caption}
      </text>
    </g>
  )
}

export function MoleculeCanvas({
  scene,
  arrows,
  title,
}: {
  scene: Scene
  arrows?: CurvedArrow[]
  title?: string
}) {
  const atoms = atomMap(scene.atoms)
  const drawnArrows = arrows ?? scene.arrows ?? []
  return (
    <svg
      viewBox={`0 0 ${scene.width} ${scene.height}`}
      className="h-auto w-full"
      role="img"
      aria-label={title ?? 'Reaction mechanism structure'}
    >
      <rect width={scene.width} height={scene.height} fill="#0C0D0E" rx="16" />
      {scene.bonds.map((bond, i) => (
        <BondMark key={`${bond.a}-${bond.b}-${i}`} bond={bond} atoms={atoms} />
      ))}
      {scene.atoms.map((atom) => {
        const show = !atom.hideLabel && atom.el !== ''
        const highlight = atom.highlight
          ? atom.highlight === 'focus'
            ? '#F2F0EC'
            : TONE[atom.highlight]
          : undefined
        return (
          <g key={atom.id}>
            {highlight ? <circle cx={atom.x} cy={atom.y} r={labelRadius(atom) + 6} fill="none" stroke={highlight} strokeWidth="1.5" opacity="0.85" /> : null}
            {show ? (
              <text
                x={atom.x}
                y={atom.y + 5}
                textAnchor="middle"
                fill={INK}
                fontSize={atom.el.length > 1 ? 16 : 18}
                fontFamily="Plus Jakarta Sans, Inter, sans-serif"
                fontWeight="700"
              >
                {atom.el}
              </text>
            ) : null}
            <ChargeMark atom={atom} />
            <LonePairs atom={atom} bonds={scene.bonds} atoms={atoms} />
          </g>
        )
      })}
      {drawnArrows.map((arrow) => (
        <ArrowMark key={arrow.id} arrow={arrow} />
      ))}
      {scene.annotations?.map((item, i) => (
        <AnnotationMark key={`${item.text}-${i}`} item={item} />
      ))}
      {scene.newman ? <Newman view={scene.newman} x={scene.width - 118} y={150} /> : null}
    </svg>
  )
}
