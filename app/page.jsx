'use client'
import Link from 'next/link'
import workouts from '../data/workouts'
import { useWorkoutHistory, getDateKey } from '../hooks/useWorkoutHistory'

const QUOTES = [
  'The only bad workout is the one that didn\'t happen.',
  'Push yourself, because no one else is going to do it for you.',
  'Strength doesn\'t come from what you can do — it comes from overcoming what you thought you couldn\'t.',
  'Train insane or remain the same.',
  'Your body can stand almost anything. It\'s your mind you have to convince.',
]

export default function HomePage() {
  const { history, loaded } = useWorkoutHistory()
  const today = new Date().getDay()
  const todayWorkout = workouts[today]
  const quote = QUOTES[new Date().getDate() % QUOTES.length]

  const completedCount = Object.keys(history).length
  const totalCalories = Object.values(history).reduce((sum, h) => sum + (h.calories || 0), 0)
  const totalMinutes = Object.values(history).reduce((sum, h) => sum + (h.duration || 0), 0)

  return (
    <div className="page">
      {/* Compact Today Banner */}
      <section className="today-banner">
        <div
          className="today-banner__photo"
          style={{ backgroundImage: `url(${todayWorkout.heroImg})` }}
        />
        <div className="today-banner__overlay" />
        <div className="today-banner__content inner">
          <div className="today-banner__left">
            <div className="home-hero__tag" style={{ marginBottom: '0.6rem' }}>
              <span className="home-hero__dot" />
              Today · {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
            </div>
            <h1 className="today-banner__title">
              {todayWorkout.emoji} {todayWorkout.name}
            </h1>
            <p className="today-banner__sub">{todayWorkout.muscles.join(' · ')}</p>
          </div>
          <div className="today-banner__actions">
            <Link href={`/workout/${todayWorkout.slug}`} className="btn-primary">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
              Start Workout
            </Link>
          </div>
        </div>
      </section>

      {/* Weekly Schedule — always in view */}
      <div className="inner" style={{ paddingTop: '1.5rem' }}>
        <p className="section-title">Weekly Schedule</p>
        <div className="week-grid">
          {workouts.map((w, idx) => {
            const dateKey = getDateKey(idx)
            const isDone = loaded && !!history[dateKey]
            const isToday = idx === today
            return (
              <Link
                key={w.slug}
                href={`/workout/${w.slug}`}
                className={`day-card${isToday ? ' day-card--today' : ''}${isDone ? ' day-card--done' : ''}`}
                style={{ animationDelay: `${idx * 0.06}s` }}
              >
                <div className="day-card__bg" style={{ backgroundImage: `url(${w.heroImg})` }} />
                <div className="day-card__overlay" />
                <div className="day-card__content">
                  <div className="day-card__emoji">{w.emoji}</div>
                  <div className="day-card__day">{w.day}</div>
                  <div className="day-card__name">{w.name}</div>
                  <div className="day-card__meta">
                    <span className="day-card__duration">{w.duration}min</span>
                    {isDone && (
                      <span className="day-card__done-icon">
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                      </span>
                    )}
                  </div>
                </div>
                {isToday && <span className="today-badge">Today</span>}
              </Link>
            )
          })}
        </div>
      </div>

      {/* Stats */}
      <div className="inner">
        <div className="stats-row">
          {[
            { val: completedCount, label: 'Workouts Done' },
            { val: `${totalCalories}`, label: 'Calories Burned' },
            { val: `${totalMinutes}m`, label: 'Time Trained' },
            { val: workouts.length, label: 'Weekly Routines' },
          ].map((s, i) => (
            <div key={i} className="stat-card" style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="stat-card__val">{loaded ? s.val : '—'}</div>
              <div className="stat-card__label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Quote */}
      <div className="inner" style={{ paddingTop: '1.5rem', paddingBottom: '0.5rem' }}>
        <p style={{ color: 'var(--muted)', fontStyle: 'italic', fontSize: '0.88rem', borderLeft: '3px solid var(--orange)', paddingLeft: '1rem' }}>
          "{quote}"
        </p>
      </div>
    </div>
  )
}
