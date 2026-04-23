'use client'
import { useState, useCallback } from 'react'
import RestTimer from './RestTimer'

const MUSCLE_COLORS = {
  Chest: '#F97316', 'Upper Chest': '#FB923C', Triceps: '#EF4444',
  Back: '#3B82F6', Lats: '#60A5FA', 'Mid Back': '#93C5FD',
  Biceps: '#A855F7', Shoulders: '#8B5CF6', 'Side Delts': '#C084FC',
  'Rear Delts': '#DDD6FE', Quads: '#F59E0B', Hamstrings: '#FBBF24',
  Glutes: '#FCD34D', Calves: '#FDE68A', Core: '#22C55E',
  Abs: '#4ADE80', Obliques: '#86EFAC', Cardio: '#EC4899',
  Explosive: '#F43F5E', 'Lower Abs': '#FB7185', 'Full Body': '#14B8A6',
  Hips: '#2DD4BF', Spine: '#5EEAD4',
}

export default function ExerciseCard({ exercise, idx, onComplete, isComplete }) {
  const totalSets = typeof exercise.sets === 'number' ? exercise.sets : 1
  const [doneSets, setDoneSets] = useState(new Set())
  const [resting, setResting] = useState(false)
  const [videoOpen, setVideoOpen] = useState(false)

  const toggleSet = useCallback((setNum) => {
    if (isComplete) return
    setDoneSets(prev => {
      const next = new Set(prev)
      if (next.has(setNum)) { next.delete(setNum); return next }
      next.add(setNum)
      if (next.size === totalSets) {
        setTimeout(() => onComplete?.(exercise.id), 300)
      } else {
        setResting(true)
      }
      return next
    })
  }, [isComplete, totalSets, onComplete, exercise.id])

  const muscleColor = MUSCLE_COLORS[exercise.muscle] || '#94A3B8'
  const repsLabel = typeof exercise.reps === 'string' ? exercise.reps : `${exercise.reps} reps`

  return (
    <div className={`ex-card${isComplete ? ' ex-card--done' : ''}`} style={{ '--accent': muscleColor, animationDelay: `${idx * 0.07}s` }}>
      {exercise.img && (
        <div className="ex-img-wrap">
          <img src={exercise.img} alt={exercise.name} className="ex-img" loading="lazy" />
          <div className="ex-img-overlay" />
          {exercise.videoId && (
            <button className="ex-play-btn" onClick={() => setVideoOpen(true)} aria-label="Watch demo">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z" />
              </svg>
              Demo
            </button>
          )}
        </div>
      )}

      <div className="ex-body">
        <div className="ex-header">
          <div>
            <p className="ex-name">{exercise.name}</p>
            <span className="ex-muscle-tag" style={{ background: muscleColor + '22', color: muscleColor, borderColor: muscleColor + '44' }}>
              {exercise.muscle}
            </span>
          </div>
          <div className="ex-meta">
            <span className="ex-sets-label">{exercise.sets} × {repsLabel}</span>
            {isComplete && (
              <span className="ex-done-badge">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12" /></svg>
                Done
              </span>
            )}
          </div>
        </div>

        {resting ? (
          <RestTimer duration={60} onSkip={() => setResting(false)} />
        ) : (
          <div className="ex-sets-row">
            {Array.from({ length: totalSets }, (_, i) => i + 1).map(s => (
              <button
                key={s}
                className={`set-btn${doneSets.has(s) ? ' set-btn--done' : ''}`}
                onClick={() => toggleSet(s)}
                disabled={isComplete}
              >
                {doneSets.has(s)
                  ? <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12" /></svg>
                  : s}
              </button>
            ))}
            <span className="ex-progress-text">{doneSets.size}/{totalSets} sets</span>
          </div>
        )}
      </div>

      {videoOpen && exercise.videoId && (
        <div className="video-modal" onClick={() => setVideoOpen(false)}>
          <div className="video-modal__inner" onClick={e => e.stopPropagation()}>
            <button className="video-modal__close" onClick={() => setVideoOpen(false)}>×</button>
            <iframe
              width="100%" height="100%"
              src={`https://www.youtube.com/embed/${exercise.videoId}?autoplay=1&rel=0`}
              title={exercise.name}
              frameBorder="0"
              allow="autoplay; encrypted-media"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </div>
  )
}
