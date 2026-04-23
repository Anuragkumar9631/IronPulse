'use client'
import { useState } from 'react'
import workouts from '../../data/workouts'

const allExercises = workouts.flatMap(w =>
  w.exercises.map(ex => ({ ...ex, day: w.day, slug: w.slug, dayEmoji: w.emoji }))
)

const allMuscles = ['All', ...Array.from(new Set(allExercises.map(e => e.muscle))).sort()]

export default function ExercisesPage() {
  const [filter, setFilter] = useState('All')
  const [videoId, setVideoId] = useState(null)
  const [videoTitle, setVideoTitle] = useState('')

  const filtered = filter === 'All' ? allExercises : allExercises.filter(e => e.muscle === filter)

  return (
    <div className="page">
      <div className="library-header">
        <h1 className="progress-title">Exercise Library</h1>
        <p className="progress-subtitle">{allExercises.length} exercises across all muscle groups</p>
      </div>

      <div className="filter-row" style={{ marginTop: '1.25rem' }}>
        {allMuscles.map(m => (
          <button
            key={m}
            className={`filter-btn${filter === m ? ' filter-btn--active' : ''}`}
            onClick={() => setFilter(m)}
          >
            {m}
          </button>
        ))}
      </div>

      <div className="library-grid">
        {filtered.map((ex, i) => (
          <div
            key={`${ex.slug}-${ex.id}`}
            className="lib-card"
            style={{ animationDelay: `${i * 0.04}s` }}
            onClick={() => { if (ex.videoId) { setVideoId(ex.videoId); setVideoTitle(ex.name) } }}
          >
            <div className="lib-card__img-wrap">
              <img src={ex.img} alt={ex.name} className="lib-card__img" loading="lazy" />
            </div>
            <div className="lib-card__body">
              <p className="lib-card__name">{ex.name}</p>
              <p className="lib-card__muscle">{ex.muscle}</p>
              <p className="lib-card__day">{ex.dayEmoji} {ex.day} · {ex.sets}×{ex.reps}</p>
            </div>
          </div>
        ))}
      </div>

      {videoId && (
        <div className="video-modal" onClick={() => setVideoId(null)}>
          <div className="video-modal__inner" onClick={e => e.stopPropagation()}>
            <button className="video-modal__close" onClick={() => setVideoId(null)}>×</button>
            <iframe
              width="100%" height="100%"
              src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
              title={videoTitle}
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
