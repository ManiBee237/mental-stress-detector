import React from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Sidebar from './components/Sidebar.jsx'
import Topbar from './components/Topbar.jsx'
import Footer from './components/Footer.jsx'
import SettingsDrawer from './components/SettingsDrawer.jsx'
import { SettingsProvider } from './context/SettingsContext.jsx'
import { ToastProvider } from './components/Toasts.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Journal from './pages/Journal.jsx'
import Trends from './pages/Trends.jsx'
import TrainCSV from './pages/TrainCSV.jsx'

function PageTitle() {
  const { pathname } = useLocation()
  const map = { '/': 'Dashboard', '/journal': 'Journal', '/trends': 'Trends', '/train': 'Train CSV' }
  return (
    <div className="brand-grad text-white">
      <div className="px-6 py-8">
        <h1 className="text-3xl font-semibold tracking-tight">{map[pathname] || 'StressSense'}</h1>
        <p className="opacity-90 mt-1 max-w-2xl">Jot your thoughts, get a stress signal — privately on your device.</p>
      </div>
    </div>
  )
}

export default function App(){
  const [collapsed,setCollapsed]=React.useState(false)
  const [openSettings,setOpenSettings]=React.useState(false)

  return (
    <SettingsProvider>
      <ToastProvider>
        <div className={`app-shell ${collapsed?'app-shell--collapsed':''}`}>
          <Sidebar collapsed={collapsed} onToggle={()=>setCollapsed(x=>!x)} />
          <div className="min-h-screen flex flex-col">
            <Topbar onOpenSettings={()=>setOpenSettings(true)} />
            <PageTitle />
            <main className="flex-1 px-6 py-8">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/journal" element={<Journal />} />
                <Route path="/trends" element={<Trends />} />
                <Route path="/train" element={<TrainCSV />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>
            <Footer />
            <SettingsDrawer open={openSettings} onClose={()=>setOpenSettings(false)} />
          </div>
        </div>
      </ToastProvider>
    </SettingsProvider>
  )
}
