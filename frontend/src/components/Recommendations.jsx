import React from 'react'

function msg(level) {
  if (level === 'high') {
    return "Your stress signal looks elevated. Consider a 5-minute breathing exercise, short walk, or talk to someone you trust. If this persists, reach out to a counselor."
  }
  if (level === 'medium') {
    return "Moderate stress detected. Try a brief break, hydrate, and jot down your top 1–2 tasks to regain focus."
  }
  return "Low stress — nice! Keep up healthy routines like sleep, movement, and mindful breaks."
}

function color(level) {
  if (level === 'high') return 'bg-red-50 text-red-800 dark:bg-red-500/10 dark:text-red-300'
  if (level === 'medium') return 'bg-amber-50 text-amber-800 dark:bg-amber-500/10 dark:text-amber-300'
  return 'bg-emerald-50 text-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-300'
}

export default function Recommendations({ data }) {
  const level = data?.stress_level || 'low'
  const text = msg(level)
  return (
    <div>
      <h3 className="text-lg font-semibold mb-3">Recommendations</h3>
      <div className={`rounded-xl p-3 ${color(level)}`}>{text}</div>
    </div>
  )
}
