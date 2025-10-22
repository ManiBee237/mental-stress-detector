import React from 'react'
import { useToast } from './Toasts.jsx'

export default function UploadTrain() {
  const [file, setFile] = React.useState(null)
  const [metrics, setMetrics] = React.useState(null)
  const { push } = useToast()

  async function handleUpload() {
    if (!file) { push('Choose a CSV first','warn'); return }
    try {
      const base = localStorage.getItem('api-base') || 'http://localhost:4000'
      const fd = new FormData()
      fd.append('file', file)
      const res = await fetch(`${base.replace(/\/$/,'')}/api/train-csv`, { method:'POST', body: fd })
      if (!res.ok) throw new Error(await res.text())
      const data = await res.json()
      setMetrics(data.metrics)
      push('Model retrained on CSV','ok')
    } catch (e) {
      push(e.message || 'Upload failed','err', 3500)
    }
  }

  return (
    <div className="card p-5 md:p-6">
      <h3 className="text-lg font-semibold mb-2">Upload CSV & Retrain</h3>
      <p className="text-sm text-slate-500 mb-3">
        CSV columns: <code>text,label</code> (label 0 or 1). At least a few hundred balanced rows recommended.
      </p>
      <input type="file" accept=".csv" onChange={e=>setFile(e.target.files?.[0]||null)} />
      <div className="mt-3 flex gap-2">
        <button className="btn btn-primary" onClick={handleUpload}>Train with CSV</button>
        <a className="btn btn-ghost text-xs" href="data:text/csv;charset=utf-8,text,label%0A%22I%20am%20overwhelmed%20with%20deadlines%22,1%0A%22I%20felt%20relaxed%20after%20a%20walk%22,0" download="sample_stress.csv">Download sample</a>
      </div>
      {metrics && (
        <div className="mt-4 text-sm">
          <div>F1: <b>{metrics.f1?.toFixed?.(3)}</b></div>
          <div>Accuracy: <b>{metrics.acc?.toFixed?.(3)}</b></div>
        </div>
      )}
    </div>
  )
}
