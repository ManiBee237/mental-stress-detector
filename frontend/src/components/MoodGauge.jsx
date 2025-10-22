import React from 'react'

function toLevel(prob=0) {
  if (prob >= 0.66) return 'high'
  if (prob >= 0.33) return 'medium'
  return 'low'
}
function color(level) {
  if (level === 'high') return '#ef4444'   // red-500
  if (level === 'medium') return '#f59e0b' // amber-500
  return '#10b981'                         // emerald-500
}

export default function MoodGauge({ data }) {
  const prob = typeof data?.stress_prob === 'number' ? data.stress_prob : 0
  const level = data?.stress_level || toLevel(prob)
  const pct = Math.round(prob * 100)

  // Half-donut gauge
  const r = 80, cx = 100, cy = 100
  const circ = Math.PI * r
  const dash = Math.max(0.001, (circ * prob))
  const gap = circ - dash

  return (
    <div>
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Stress Gauge</h3>
        <span className="badge" style={{ background: color(level) }}>{level.toUpperCase()}</span>
      </div>

      <div className="mt-4 flex items-center justify-center">
        <svg width="220" height="130" viewBox="0 0 200 120">
          {/* Track */}
          <path d="M20 100 A80 80 0 0 1 180 100"
                fill="none" stroke="#e5e7eb" strokeWidth="16" strokeLinecap="round"/>
          {/* Value */}
          <path d="M20 100 A80 80 0 0 1 180 100"
                fill="none" stroke={color(level)} strokeWidth="16" strokeLinecap="round"
                strokeDasharray={`${dash} ${gap}`} />
          {/* Label */}
          <text x="100" y="90" textAnchor="middle" fontSize="28" fontWeight="700" fill="currentColor">
            {pct}%
          </text>
          <text x="100" y="110" textAnchor="middle" fontSize="12" fill="#64748b">
            estimated stress
          </text>
        </svg>
      </div>

      {data?.top_words?.length ? (
        <p className="text-sm text-slate-500 mt-2">
          Influential terms: {data.top_words.slice(0,6).join(', ')}
        </p>
      ) : null}
    </div>
  )
}
