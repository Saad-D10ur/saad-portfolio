interface ScreenshotPlaceholderProps {
  name: string
  className?: string
}

/** Shown until real screenshots are added to /public/screenshots. */
export function ScreenshotPlaceholder({ name, className }: ScreenshotPlaceholderProps) {
  return (
    <svg
      viewBox="0 0 640 400"
      role="img"
      aria-label={`Screenshot placeholder for ${name}`}
      className={className}
      preserveAspectRatio="xMidYMid meet"
    >
      <rect width="640" height="400" fill="#06133F" />
      <g stroke="#2B58C4" strokeOpacity="0.18">
        {Array.from({ length: 11 }, (_, i) => (
          <path key={`v${i}`} d={`M${i * 64} 0V400`} />
        ))}
        {Array.from({ length: 7 }, (_, i) => (
          <path key={`h${i}`} d={`M0 ${i * 64}H640`} />
        ))}
      </g>
      <rect x="96" y="70" width="448" height="260" rx="10" fill="#081847" stroke="#2B58C4" strokeOpacity="0.6" />
      <path d="M96 106H544" stroke="#2B58C4" strokeOpacity="0.6" />
      <circle cx="118" cy="88" r="5" fill="#D9073F" />
      <circle cx="138" cy="88" r="5" fill="#F2B90F" />
      <circle cx="158" cy="88" r="5" fill="#4C7DEB" />
      <rect x="124" y="134" width="170" height="14" rx="3" fill="#2B58C4" fillOpacity="0.55" />
      <rect x="124" y="160" width="260" height="8" rx="3" fill="#2B58C4" fillOpacity="0.28" />
      <rect x="124" y="178" width="220" height="8" rx="3" fill="#2B58C4" fillOpacity="0.28" />
      <rect x="124" y="226" width="120" height="70" rx="6" fill="#0B368C" fillOpacity="0.5" />
      <rect x="260" y="226" width="120" height="70" rx="6" fill="#0B368C" fillOpacity="0.35" />
      <rect x="396" y="226" width="120" height="70" rx="6" fill="#0B368C" fillOpacity="0.25" />
      <text
        x="320"
        y="368"
        textAnchor="middle"
        fill="#6F7CA8"
        fontFamily="'JetBrains Mono Variable', monospace"
        fontSize="13"
        letterSpacing="3"
      >
        SCREENSHOT COMING SOON
      </text>
    </svg>
  )
}
