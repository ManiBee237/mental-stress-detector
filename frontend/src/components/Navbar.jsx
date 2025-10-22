import React from 'react'
import { API_BASE as DEFAULT_BASE } from '../lib/api.js'

function classNames(...xs) { return xs.filter(Boolean).join(' ') }

const NAV = [
  { label: 'Dashboard', href: '#dashboard' },
  { label: 'Journal', href: '#journal' },
  { label: 'Trends', href: '#trends' },
]

export default function Navbar() {
  const [dark, setDark] = React.useState(() => document.documentElement.classList.contains('dark'))
  const [open, setOpen] = React.useState(false)
  const [apiBase, setApiBase] = React.useState(() => localStorage.getItem('api-base') || DEFAULT_BASE)
  const [status, setStatus] = React.useState('checking') // 'up' | 'down' | 'checking'
  const [editingBase, setEditingBase] = React.useState(false)
  const inputRef = React.useRef(null)

  // Dark mode
  const toggleDark = () => {
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle('dark', next)
    localStorage.setItem('theme', next ? 'dark' : 'light')
  }

  // Health check (poll every 10s)
  React.useEffect(() => {
    let alive = true
    const check = async () => {
      try {
        setStatus('checking')
        const ctrl = new AbortController()
        const t = setTimeout(() => ctrl.abort(), 3000)
        const res = await fetch(`${apiBase.replace(/\/$/, '')}/api/health`, { signal: ctrl.signal })
        clearTimeout(t)
        if (!alive) return
        setStatus(res.ok ? 'up' : 'down')
      } catch {
        if (!alive) return
        setStatus('down')
      }
    }
    check()
    const id = setInterval(check, 10000)
    return () => { alive = false; clearInterval(id) }
  }, [apiBase])

  // Save new API base
  const saveApiBase = () => {
    const v = (inputRef.current?.value || '').trim()
    if (!v) return
    localStorage.setItem('api-base', v)
    setApiBase(v)
    setEditingBase(false)
  }

  const StatusDot = () => {
    const map = {
      up: 'bg-emerald-500',
      down: 'bg-red-500',
      checking: 'bg-amber-500'
    }
    const label = status === 'up' ? 'Online' : status === 'down' ? 'Offline' : 'Checking…'
    return (
      <span className="inline-flex items-center gap-2 text-xs px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700">
        <span className={classNames('w-2 h-2 rounded-full', map[status])}></span>
        <span className="hidden sm:inline">{label}</span>
      </span>
    )
  }

  return (
    <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-white/70 dark:bg-slate-900/60 border-b border-white/30 dark:border-slate-800">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        {/* Left: Brand + Desktop Nav */}
        <div className="flex items-center gap-6">
          <a href="#" className="flex items-center gap-2 font-semibold">
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-lg text-white"
                  style={{ background: 'linear-gradient(90deg, var(--brand), var(--brand-2))' }}>
              💭
            </span>
            <span>StressSense</span>
            <span className="text-[10px] px-1 py-0.5 rounded-md bg-black/10 dark:bg-white/10">beta</span>
          </a>

          <nav className="hidden md:flex items-center gap-4">
            {NAV.map(x => (
              <a key={x.label}
                 href={x.href}
                 className="text-sm text-slate-600 dark:text-slate-300 hover:text-emerald-500 dark:hover:text-emerald-400">
                {x.label}
              </a>
            ))}
            <a href="http://127.0.0.1:8000/docs" target="_blank" className="text-sm text-slate-600 dark:text-slate-300 hover:text-emerald-500 dark:hover:text-emerald-400">
              API Docs
            </a>
          </nav>
        </div>

        {/* Right: Controls */}
        <div className="hidden md:flex items-center gap-3">
          {/* API status pill */}
          <StatusDot />

          {/* API base chip */}
          <button
            onClick={() => setEditingBase(v => !v)}
            className="btn btn-outline text-xs"
            title="Change API Base URL"
          >
            {apiBase}
          </button>

          {/* Dark toggle */}
          <button onClick={toggleDark} className="btn btn-outline text-sm">
            {dark ? 'Light' : 'Dark'}
          </button>

          {/* Avatar placeholder */}
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 text-white grid place-items-center text-xs select-none">
            U
          </div>
        </div>

        {/* Mobile toggles */}
        <div className="md:hidden flex items-center gap-2">
          <StatusDot />
          <button onClick={toggleDark} className="btn btn-outline text-xs">☾</button>
          <button onClick={() => setOpen(o => !o)} className="btn btn-outline text-xs" aria-label="Menu">
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={classNames(
        'md:hidden border-t border-white/30 dark:border-slate-800 overflow-hidden transition-[max-height]',
        open ? 'max-h-96' : 'max-h-0'
      )}>
        <div className="px-4 py-3 space-y-3 bg-white/80 dark:bg-slate-900/70">
          <div className="flex flex-col gap-2">
            {NAV.map(x => (
              <a key={x.label} href={x.href} className="text-sm text-slate-700 dark:text-slate-200">{x.label}</a>
            ))}
            <a href="http://127.0.0.1:8000/docs" target="_blank" className="text-sm text-slate-700 dark:text-slate-200">API Docs</a>
          </div>

          <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
            <button onClick={() => setEditingBase(v => !v)} className="btn btn-outline w-full text-xs">
              API Base: {apiBase}
            </button>
          </div>
        </div>
      </div>

      {/* Inline “modal” for editing API base (simple sheet) */}
      {editingBase && (
        <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center">
          <div className="absolute inset-0 bg-black/40" onClick={() => setEditingBase(false)} />
          <div className="relative w-full sm:w-[520px] m-0 sm:m-6 card p-5">
            <h3 className="text-lg font-semibold mb-2">API Base URL</h3>
            <p className="text-sm text-slate-500 mb-3">
              This should point to your Node Gateway (e.g., <code>http://localhost:4000</code>).
            </p>
            <input
              ref={inputRef}
              defaultValue={apiBase}
              className="input"
              placeholder="http://localhost:4000"
            />
            <div className="mt-4 flex items-center justify-end gap-2">
              <button className="btn btn-outline" onClick={() => setEditingBase(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={saveApiBase}>Save & Use</button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
