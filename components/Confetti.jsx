'use client'
import { useMemo } from 'react'

const COLORS = ['#F97316','#EF4444','#A855F7','#3B82F6','#22D3EE','#22C55E','#EAB308','#EC4899']

export default function Confetti({ count = 70 }) {
  const pieces = useMemo(() =>
    Array.from({ length: count }, (_, i) => ({
      id: i,
      color: COLORS[i % COLORS.length],
      left: `${Math.random() * 100}%`,
      delay: `${(Math.random() * 1.5).toFixed(2)}s`,
      duration: `${(3 + Math.random() * 2).toFixed(2)}s`,
      size: `${6 + Math.floor(Math.random() * 8)}px`,
      isCircle: Math.random() > 0.4,
      rotate: Math.floor(Math.random() * 360),
    }))
  , [count])

  return (
    <div className="confetti-wrap" aria-hidden="true">
      {pieces.map(p => (
        <div key={p.id} className="confetti-piece" style={{
          left: p.left, width: p.size, height: p.size,
          background: p.color, borderRadius: p.isCircle ? '50%' : '2px',
          animationDelay: p.delay, animationDuration: p.duration,
          '--rotate': `${p.rotate}deg`,
        }} />
      ))}
    </div>
  )
}
