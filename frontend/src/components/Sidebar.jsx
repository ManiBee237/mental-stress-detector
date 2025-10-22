import React from 'react'
import { NavLink } from 'react-router-dom'

const NAV = [
  {label:'Dashboard', to:'/',       icon:'🏠'},
  {label:'Journal',   to:'/journal',icon:'📝'},
  {label:'Trends',    to:'/trends', icon:'📈'},
  {label:'Train CSV', to:'/train',  icon:'📤'},
]

export default function Sidebar({ collapsed, onToggle }) {
  const active =
    'bg-white/10 text-white shadow-inner'
  const base =
    'item flex items-center gap-3 text-sm rounded-xl px-3 py-2 text-slate-300 hover:text-white hover:bg-white/5 transition'

  return (
    <aside className="sidebar p-3 md:p-4">
      <div className="flex items-center justify-between mb-4">
        <a href="/" className="flex items-center gap-2 font-semibold text-white">
          <span className="grid place-items-center w-8 h-8 rounded-xl text-white brand-grad">💭</span>
          {!collapsed && <span>StressSense</span>}
        </a>
        <button onClick={onToggle} className="btn btn-ghost text-xs text-slate-300">{collapsed?'›':'‹'}</button>
      </div>

      <nav className="space-y-1">
        {NAV.map(x=>(
          <NavLink key={x.label} to={x.to} end
            className={({isActive}) => `${base} ${isActive?active:''}`}>
            <span className="text-base">{x.icon}</span>
            {!collapsed && <span>{x.label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* {!collapsed && (
        <div className="mt-6 card card-muted p-3 text-xs text-slate-400">
          Private, local-first. Text is only sent to your gateway.
        </div>
      )} */}
    </aside>
  )
}
