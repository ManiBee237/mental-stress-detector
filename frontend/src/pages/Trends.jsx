import React from 'react'
import TrendChart from '../components/TrendChart.jsx'

export default function Trends(){
  const [items,setItems]=React.useState(()=>JSON.parse(localStorage.getItem('stress-history')||'[]'))
  React.useEffect(()=>{
    const onStorage = ()=>setItems(JSON.parse(localStorage.getItem('stress-history')||'[]'))
    window.addEventListener('storage', onStorage)
    return ()=>window.removeEventListener('storage', onStorage)
  },[])
  return (
    <div className="card p-5 md:p-6">
      <TrendChart items={items} />
    </div>
  )
}
