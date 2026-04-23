'use client'
import { useState, useEffect, useCallback } from 'react'

const KEY = 'ironpulse_history'

export function useWorkoutHistory() {
  const [history, setHistory] = useState({})
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(KEY) || '{}')
      setHistory(stored)
    } catch {
      setHistory({})
    }
    setLoaded(true)
  }, [])

  const markComplete = useCallback((dateKey, data) => {
    setHistory(prev => {
      const next = { ...prev, [dateKey]: { ...data, completedAt: Date.now() } }
      localStorage.setItem(KEY, JSON.stringify(next))
      return next
    })
  }, [])

  return { history, markComplete, loaded }
}

export function getDateKey(dayIdx) {
  const d = new Date()
  const diff = dayIdx - d.getDay()
  d.setDate(d.getDate() + diff)
  return d.toDateString() + '-' + dayIdx
}
