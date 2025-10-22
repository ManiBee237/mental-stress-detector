import React from 'react'
import { SettingsCtx } from '../context/SettingsContext.jsx'

export default function SettingsDrawer({ open, onClose }) {
  const [s, setS] = React.useContext(SettingsCtx)
  if (!open) return null
  return (
    <div className="fixed inset-0 z-[70]">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="absolute right-0 top-0 h-full w-full sm:w-[420px] card p-5 overflow-y-auto">
        <h3 className="text-lg font-semibold">Settings</h3>
        <p className="text-sm text-slate-500 mb-4">Tune your display thresholds & insights.</p>

        <label className="text-sm font-medium">Low → Medium threshold ({s.lowMid})</label>
        <input type="range" min="0.1" max="0.9" step="0.01" value={s.lowMid}
               onChange={e=>setS(v=>({...v, lowMid: +e.target.value}))} className="w-full"/>

        <div className="h-3"/>

        <label className="text-sm font-medium">Medium → High threshold ({s.midHigh})</label>
        <input type="range" min="0.2" max="0.95" step="0.01" value={s.midHigh}
               onChange={e=>setS(v=>({...v, midHigh: +e.target.value}))} className="w-full"/>

        <div className="h-3"/>

        <label className="inline-flex items-center gap-2 text-sm">
          <input type="checkbox" checked={s.showTopWords}
                 onChange={e=>setS(v=>({...v, showTopWords: e.target.checked}))}/>
          Show influential terms
        </label>

        <div className="mt-6 flex justify-end gap-2">
          <button className="btn btn-ghost" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  )
}
