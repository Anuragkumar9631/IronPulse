'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import ExerciseCard from './ExerciseCard'
import Confetti from './Confetti'
import { useWorkoutHistory, getDateKey } from '../hooks/useWorkoutHistory'

export default function WorkoutTracker({ workout, dayIdx }) {
  const { markComplete, history, loaded } = useWorkoutHistory()
  const dateKey = getDateKey(dayIdx)
  const alreadyDone = loaded && !!history[dateKey]

  const [completedIds, setCompletedIds] = useState(new Set())
  const [showConfetti, setShowConfetti] = useState(false)
  const [justFinished, setJustFinished] = useState(false)

  const allDone = completedIds.size === workout.exercises.length

  useEffect(() => {
    if (allDone && loaded && !alreadyDone) {
      markComplete(dateKey, { name: workout.name, calories: workout.calories, duration: workout.duration })
      setShowConfetti(true)
      setJustFinished(true)
      const t = setTimeout(() => setShowConfetti(false), 4000)
      return () => clearTimeout(t)
    }
  }, [allDone, loaded])

  const handleExComplete = (id) => {
    setCompletedIds(prev => new Set([...prev, id]))
  }

  return (
    <div className="page">
      {showConfetti && <Confetti count={80} />}

      <section className="workout-hero">
        <div className="workout-hero__photo" style={{ backgroundImage: `url(${workout.heroImg})` }} />
        <div className="workout-hero__overlay" />
        <div className="workout-hero__content">
          <Link href="/" className="back-btn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6"/></svg>
            Back
          </Link>
          <div className="workout-hero__emoji">{workout.emoji}</div>
          <h1 className="workout-hero__title">{workout.name}</h1>
          <div className="workout-hero__muscles">
            {workout.muscles.map(m => <span key={m} className="muscle-pill">{m}</span>)}
          </div>
          <div className="workout-meta-row">
            <span className={`difficulty-badge difficulty--${workout.difficulty}`}>{workout.difficulty}</span>
            <span className="workout-meta-item">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              {workout.duration} min
            </span>
            <span className="workout-meta-item">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
              ~{workout.calories} cal
            </span>
            <span className="workout-meta-item">
              {completedIds.size}/{workout.exercises.length} exercises
            </span>
          </div>
        </div>
      </section>

      {(allDone || alreadyDone) && (
        <div className="inner" style={{ paddingTop: '2rem' }}>
          <div className="workout-complete">
            <div className="workout-complete__icon">🏆</div>
            <h2 className="workout-complete__title">{justFinished ? 'Workout Complete!' : 'Already Crushed!'}</h2>
            <p className="workout-complete__sub">
              {justFinished
                ? `You burned ~${workout.calories} cal in ${workout.duration} min. Respect.`
                : `You completed ${workout.name} today. Take a rest or review below.`}
            </p>
            <Link href="/" className="btn-primary">Back to Home</Link>
          </div>
        </div>
      )}

      <div className="exercise-grid">
        {workout.exercises.map((ex, i) => (
          <ExerciseCard
            key={ex.id}
            exercise={ex}
            idx={i}
            isComplete={completedIds.has(ex.id)}
            onComplete={handleExComplete}
          />
        ))}
      </div>
    </div>
  )
}
