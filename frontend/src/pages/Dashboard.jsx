import React from 'react'
import StressForm from '../components/StressForm.jsx'
import MoodGauge from '../components/MoodGauge.jsx'
import Recommendations from '../components/Recommendations.jsx'

export default function Dashboard(){
  const [result,setResult]=React.useState(null)
  const [history,setHistory]=React.useState(()=>JSON.parse(localStorage.getItem('stress-history')||'[]'))
  React.useEffect(()=>localStorage.setItem('stress-history',JSON.stringify(history)),[history])
  const onNew=r=>setHistory(p=>[{ts:Date.now(),...r},...p].slice(0,60))

  return (
    <div className="grid xl:grid-cols-2 gap-6">
      <div className="card p-5 md:p-6">
        {/* <h2 className="text-lg font-semibold mb-4">Write your thoughts</h2> */}
        <StressForm onResult={r=>{ setResult(r); onNew(r) }} />
      </div>
      <div className="grid gap-6">
        <div className="card p-5 md:p-6"><MoodGauge data={result} /></div>
        <div className="card p-5 md:p-6"><Recommendations data={result} /></div>
      </div>
    </div>
  )
}
