import React from 'react'
import UploadTrain from '../components/UploadTrain.jsx'

export default function TrainCSV(){
  return (
    <div className="grid gap-6">
      <UploadTrain />
      <div className="card p-5 md:p-6">
        <h3 className="text-lg font-semibold mb-2">Format</h3>
        <p className="text-sm text-slate-500">
          CSV with columns <code>text,label</code> where <code>label</code> is <b>0</b> (calm) or <b>1</b> (stress).
          Aim for 300–1000 rows per class for a solid model.
        </p>
      </div>
    </div>
  )
}
