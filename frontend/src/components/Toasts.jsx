import React from 'react'

const ToastCtx = React.createContext(null)
export function useToast(){ return React.useContext(ToastCtx) }

export function ToastProvider({ children }) {
  const [items, set] = React.useState([])
  function push(text, tone='info', ms=2500){
    const id = Math.random().toString(36).slice(2)
    set(x=>[...x, {id, text, tone}])
    setTimeout(()=>set(x=>x.filter(t=>t.id!==id)), ms)
  }
  return (
    <ToastCtx.Provider value={{ push }}>
      {children}
      <div className="fixed bottom-4 right-4 space-y-2 z-[80]">
        {items.map(t => (
          <div key={t.id}
            className={`rounded-xl px-3 py-2 text-sm text-white shadow
              ${t.tone==='ok'?'bg-emerald-600':t.tone==='warn'?'bg-amber-600':t.tone==='err'?'bg-red-600':'bg-slate-700'}`}>
            {t.text}
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  )
}
