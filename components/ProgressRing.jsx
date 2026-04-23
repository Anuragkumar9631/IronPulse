export default function ProgressRing({ progress = 0, size = 80, strokeWidth = 6, color = '#F97316', bg = 'rgba(255,255,255,0.06)' }) {
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference * (1 - Math.min(100, Math.max(0, progress)) / 100)
  const center = size / 2
  return (
    <svg width={size} height={size} style={{ transform: 'rotate(-90deg)', display: 'block' }}>
      <circle cx={center} cy={center} r={radius} fill="none" stroke={bg} strokeWidth={strokeWidth} />
      <circle cx={center} cy={center} r={radius} fill="none"
        stroke={color} strokeWidth={strokeWidth} strokeLinecap="round"
        strokeDasharray={circumference} strokeDashoffset={offset}
        style={{ transition: 'stroke-dashoffset 0.7s cubic-bezier(0.4,0,0.2,1)' }}
      />
    </svg>
  )
}
