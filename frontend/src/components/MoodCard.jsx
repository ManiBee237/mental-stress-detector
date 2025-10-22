import React from 'react'

function badgeColor(level) {
  if (level === 'high') return 'bg-red-500'
  if (level === 'medium') return 'bg-amber-500'
  return 'bg-emerald-500'
}

export default function MoodCard({ data }) {
  if (!data) return null
  const { stress_level, stress_prob, top_words } = data

  return (
    <div className="bg-white rounded-2xl shadow p-4 md:p-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Result</h3>
        <span className={`text-white text-xs px-2 py-1 rounded-lg ${badgeColor(stress_level)}`}>
          {stress_level.toUpperCase()}
        </span>
      </div>

      <div className="mt-3">
        <p className="text-slate-700">
          Estimated stress probability: <b>{(stress_prob*100).toFixed(1)}%</b>
        </p>
        {top_words?.length ? (
          <p className="text-sm text-slate-500 mt-1">
            Influential terms: {top_words.slice(0,6).join(', ')}
          </p>
        ) : null}
      </div>
    </div>
  )
}
