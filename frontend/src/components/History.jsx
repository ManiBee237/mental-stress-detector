import React from 'react'

export default function History({ items }) {
  if (!items?.length) {
    return <p className="text-sm text-slate-500">No checks yet. Analyze a thought to see it here.</p>
  }
  return (
    <div>
      <h3 className="text-lg font-semibold mb-3">Recent checks</h3>
      <ul className="space-y-2">
        {items.map((x, i) => {
          const pct = Math.round((x.stress_prob ?? 0) * 1000) / 10
          return (
            <li key={i} className="flex items-center justify-between text-sm">
              <span className="text-slate-500">
                {new Date(x.ts).toLocaleString()}
              </span>
              <span className="font-medium">
                {x.stress_level} ({pct}%)
              </span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
