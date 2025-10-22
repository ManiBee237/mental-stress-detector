import React from 'react'

export default function Topbar({ onOpenSettings }) {
  const [dark,setDark]=React.useState(()=>document.documentElement.classList.contains('dark'))
  const [status,setStatus]=React.useState('…') // Online/Offline
  const apiBase = (localStorage.getItem('api-base')||'http://localhost:4000').replace(/\/$/,'')
  React.useEffect(()=>{
    let ok=true
    const ping=async()=>{ try{
      const r=await fetch(`${apiBase}/api/health`); if(!ok) return; setStatus(r.ok?'Online':'Offline')
    }catch{ if(ok) setStatus('Offline') } }
    ping(); const id=setInterval(ping,10000); return ()=>{ok=false;clearInterval(id)}
  },[apiBase])

  const toggle=()=>{const n=!dark;setDark(n);document.documentElement.classList.toggle('dark',n);localStorage.setItem('theme',n?'dark':'light')}

  return (
    <div className="topbar h-14 px-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <span className="text-sm text-slate-400 hidden sm:inline">API:</span>
        <button className="btn btn-outline text-xs" title="Change in Navbar modal">
          {apiBase}
        </button>
        <span className={`text-xs px-2 py-1 rounded-full ${status==='Online'?'bg-emerald-600':'bg-red-600'} text-white`}>{status}</span>
      </div>
      <div className="flex items-center gap-2">
        <button onClick={onOpenSettings} className="btn btn-outline text-xs">Settings</button>
        <button onClick={toggle} className="btn btn-outline text-xs">{dark?'Light':'Dark'}</button>
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 text-white grid place-items-center text-xs">U</div>
      </div>
    </div>
  )
}
