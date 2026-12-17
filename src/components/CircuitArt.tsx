/**
 * Engineering-schematic illustration for the hero: a central chip, traces and
 * nodes. Motion is limited to slow stroke flow and node pulses (CSS), plus an
 * optional pointer parallax driven by --px / --py on the parent.
 */

interface TraceDef {
  d: string
  color: string
  slow?: boolean
}

const traces: TraceDef[] = [
  { d: 'M220 262 H150 V186 H70', color: '#4C7DEB' },
  { d: 'M220 298 H126 V402 H78', color: '#4C7DEB' },
  { d: 'M340 262 H414 V164 H500', color: '#D9073F' },
  { d: 'M340 298 H442 V420 H508', color: '#4C7DEB' },
  { d: 'M262 220 V124 H322 V64', color: '#F2B90F' },
  { d: 'M298 340 V440 H238 V508', color: '#4C7DEB' },
]

const outerTraces: TraceDef[] = [
  { d: 'M26 96 H120 V46 H200', color: '#2B58C4', slow: true },
  { d: 'M534 470 H440 V522 H372', color: '#2B58C4', slow: true },
  { d: 'M30 330 H70 V470 H140', color: '#2B58C4', slow: true },
]

const nodes: Array<{ x: number; y: number; color: string }> = [
  { x: 70, y: 186, color: '#4C7DEB' },
  { x: 78, y: 402, color: '#4C7DEB' },
  { x: 500, y: 164, color: '#D9073F' },
  { x: 508, y: 420, color: '#4C7DEB' },
  { x: 322, y: 64, color: '#F2B90F' },
  { x: 238, y: 508, color: '#4C7DEB' },
]

const pins = [236, 256, 276, 296, 316]

export function CircuitArt() {
  return (
    <svg
      viewBox="0 0 560 560"
      role="img"
      aria-label="Schematic illustration of a microchip connected to circuit nodes"
      className="h-full w-full drop-shadow-[0_0_18px_rgb(61_155_255/0.4)]"
      fill="none"
    >
      {/* Background layer: outer traces, deepest */}
      <g className="parallax-layer" style={{ ['--depth' as string]: 6 }}>
        {outerTraces.map((t) => (
          <path
            key={t.d}
            d={t.d}
            stroke={t.color}
            strokeWidth="1.5"
            opacity="0.55"
            className="trace-slow"
          />
        ))}
        <circle cx="200" cy="46" r="3" fill="#2B58C4" />
        <circle cx="372" cy="522" r="3" fill="#2B58C4" />
        <circle cx="140" cy="470" r="3" fill="#2B58C4" />
      </g>

      {/* Mid layer: main traces and nodes */}
      <g className="parallax-layer" style={{ ['--depth' as string]: 14 }}>
        {traces.map((t) => (
          <g key={t.d}>
            <path d={t.d} stroke={t.color} strokeOpacity="0.25" strokeWidth="2" />
            <path d={t.d} stroke={t.color} strokeWidth="2" className="trace" />
          </g>
        ))}
        {nodes.map((n, i) => (
          <g key={`${n.x}-${n.y}`}>
            <circle cx={n.x} cy={n.y} r="11" stroke={n.color} strokeOpacity="0.35" />
            <circle
              cx={n.x}
              cy={n.y}
              r="4.5"
              fill={n.color}
              className="node-pulse"
              style={{ animationDelay: `${i * 0.55}s` }}
            />
          </g>
        ))}
      </g>

      {/* Foreground layer: the chip */}
      <g className="parallax-layer" style={{ ['--depth' as string]: 24 }}>
        <rect x="220" y="220" width="120" height="120" rx="10" fill="#081847" stroke="#2B58C4" strokeWidth="2" />
        <rect x="236" y="236" width="88" height="88" rx="6" stroke="#0B368C" strokeWidth="1.5" />
        {pins.map((p) => (
          <g key={p} stroke="#4C7DEB" strokeWidth="2" strokeLinecap="round">
            <path d={`M${p} 220 v-10`} />
            <path d={`M${p} 340 v10`} />
            <path d={`M220 ${p} h-10`} />
            <path d={`M340 ${p} h10`} />
          </g>
        ))}
        <path
          d="M298 258h-32a9 9 0 0 0 0 18h28a9 9 0 0 1 0 18h-34"
          stroke="#F2B90F"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="298" cy="258" r="4" fill="#D9073F" />
        <circle cx="260" cy="294" r="4" fill="#D9073F" />
        <text
          x="280"
          y="316"
          textAnchor="middle"
          fill="#9FABD0"
          fontFamily="'JetBrains Mono Variable', monospace"
          fontSize="9"
          letterSpacing="3"
        >
          SAAD.01
        </text>
      </g>
    </svg>
  )
}
