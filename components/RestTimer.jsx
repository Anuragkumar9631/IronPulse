'use client'
import { useState, useEffect, useRef } from 'react'
import ProgressRing from './ProgressRing'

export default function RestTimer({ duration = 60, onSkip }) {
  const [timeLeft, setTimeLeft] = useState(duration)
  const onSkipRef = useRef(onSkip)
  onSkipRef.current = onSkip

  useEffect(() => {
    if (timeLeft <= 0) { onSkipRef.current?.(); return }
    const t = setTimeout(() => setTimeLeft(s => s - 1), 1000)
    return () => clearTimeout(t)
  }, [timeLeft])

  const progress = ((duration - timeLeft) / duration) * 100
  const mins = Math.floor(timeLeft / 60)
  const secs = timeLeft % 60

  return (
    <div className="rest-timer">
      <div className="rest-timer__ring">
        <ProgressRing progress={progress} size={52} strokeWidth={4} color="#3B82F6" bg="rgba(59,130,246,0.12)" />
        <span className="rest-timer__time">
          {mins > 0 ? `${mins}:${String(secs).padStart(2, '0')}` : `${secs}s`}
        </span>
      </div>
      <div className="rest-timer__body">
        <p className="rest-timer__title">Rest</p>
        <p className="rest-timer__sub">Recovery in progress…</p>
      </div>
      <button className="rest-timer__skip" onClick={onSkip}>Skip</button>
    </div>
  )
}
