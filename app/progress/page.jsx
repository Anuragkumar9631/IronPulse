'use client'
import Link from 'next/link'
import workouts from '../../data/workouts'
import { useWorkoutHistory, getDateKey } from '../../hooks/useWorkoutHistory'

export default function ProgressPage() {
  const { history, loaded } = useWorkoutHistory()

  const entries = Object.entries(history)
    .sort((a, b) => (b[1].completedAt || 0) - (a[1].completedAt || 0))

  const totalWorkouts = entries.length
  const totalCalories = entries.reduce((s, [, v]) => s + (v.calories || 0), 0)
  const totalMinutes = entries.reduce((s, [, v]) => s + (v.duration || 0), 0)

  // Simple streak: consecutive days with a completed workout ending today or yesterday
  const streak = (() => {
    if (!entries.length) return 0
    const doneTimestamps = entries.map(([, v]) => v.completedAt).filter(Boolean).sort((a, b) => b - a)
    let count = 0
    let ref = new Date(); ref.setHours(0,0,0,0)
    for (const ts of doneTimestamps) {
      const d = new Date(ts); d.setHours(0,0,0,0)
      if (d.getTime() === ref.getTime()) { count++; ref.setDate(ref.getDate() - 1) }
      else if (d.getTime() === ref.getTime() + 86400000) { ref.setDate(ref.getDate() - 1) }
      else break
    }
    return count
  })()

  const workoutMap = Object.fromEntries(workouts.map(w => [w.name, w]))

  return (
    <div className="page">
      <div className="progress-header">
        <h1 className="progress-title">Your Progress</h1>
        <p className="progress-subtitle">Track every grind, every gain.</p>
      </div>

      {/* Streak */}
      <div className="inner" style={{ paddingTop: '1.5rem' }}>
        <div className="streak-card">
          <p className="streak-card__label">🔥 Current Streak</p>
          <div className="streak-card__num">{loaded ? streak : '—'}</div>
          <p className="streak-card__sub">{streak === 1 ? 'day in a row' : 'days in a row'} · Keep it going!</p>
        </div>
      </div>

      {/* Stats */}
      <div className="progress-grid">
        {[
          { val: totalWorkouts, label: 'Workouts Completed' },
          { val: totalCalories, label: 'Calories Burned' },
          { val: `${totalMinutes}m`, label: 'Total Time' },
          { val: workouts.length, label: 'Routines Available' },
        ].map((s, i) => (
          <div key={i} className="stat-card" style={{ animationDelay: `${i * 0.1}s` }}>
            <div className="stat-card__val">{loaded ? s.val : '—'}</div>
            <div className="stat-card__label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* History */}
      <div className="history-list">
        <p className="section-title" style={{ paddingBottom: '0.25rem' }}>Workout History</p>
        {loaded && entries.length === 0 && (
          <div className="empty-state">
            <div className="empty-state__icon">💪</div>
            <p style={{ fontWeight: 700, marginBottom: '0.35rem' }}>No workouts yet</p>
            <p style={{ fontSize: '0.85rem' }}>Complete your first workout to start tracking!</p>
            <Link href="/" className="btn-primary" style={{ marginTop: '1.5rem', display: 'inline-flex' }}>Go to Today's Workout</Link>
          </div>
        )}
        {entries.map(([key, val], i) => {
          const w = workoutMap[val.name]
          const date = val.completedAt ? new Date(val.completedAt).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }) : key
          return (
            <div key={key} className="history-item" style={{ animationDelay: `${i * 0.06}s` }}>
              <span className="history-item__emoji">{w?.emoji || '🏋️'}</span>
              <div>
                <p className="history-item__name">{val.name}</p>
                <p className="history-item__date">{date} · {val.calories} cal · {val.duration}min</p>
              </div>
              <span className="history-item__done">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
