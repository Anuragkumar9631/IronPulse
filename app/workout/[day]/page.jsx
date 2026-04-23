import { notFound } from 'next/navigation'
import workouts from '../../../data/workouts'
import WorkoutTracker from '../../../components/WorkoutTracker'

export default async function WorkoutPage({ params }) {
  const { day } = await params
  const workout = workouts.find(w => w.slug === day)
  if (!workout) notFound()

  const dayIdx = workouts.indexOf(workout)

  return <WorkoutTracker workout={workout} dayIdx={dayIdx} />
}
