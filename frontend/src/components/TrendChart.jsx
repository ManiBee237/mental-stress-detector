import React from 'react'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts'

function fmtTime(ts) {
  const d = new Date(ts)
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

export default function TrendChart({ items }) {
  const data = (items || []).slice().reverse().map(x => ({
    t: fmtTime(x.ts),
    prob: Math.round((x.stress_prob ?? 0) * 1000) / 10
  }))

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-lg font-semibold">Trend (last {data.length} checks)</h3>
        <span className="text-xs text-slate-500">Higher = more stress</span>
      </div>
      <div className="h-60">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <XAxis dataKey="t" tick={{ fontSize: 12 }} />
            <YAxis domain={[0, 100]} tickFormatter={(v)=>`${v}%`} tick={{ fontSize: 12 }} />
            <Tooltip formatter={(v)=>[`${v}%`, 'Stress']} />
            <ReferenceLine y={66} stroke="#ef4444" strokeDasharray="4 4" />
            <ReferenceLine y={33} stroke="#f59e0b" strokeDasharray="4 4" />
            <Line type="monotone" dataKey="prob" stroke="#10b981" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
