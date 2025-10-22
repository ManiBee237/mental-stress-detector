import React from 'react'

const DEFAULTS = { lowMid: 0.33, midHigh: 0.66, showTopWords: true }
export const SettingsCtx = React.createContext([DEFAULTS, ()=>{}])

export function SettingsProvider({ children }) {
  const [settings, setSettings] = React.useState(() => {
    try { return { ...DEFAULTS, ...JSON.parse(localStorage.getItem('settings')||'{}') } }
    catch { return DEFAULTS }
  })
  React.useEffect(()=> localStorage.setItem('settings', JSON.stringify(settings)), [settings])
  return <SettingsCtx.Provider value={[settings, setSettings]}>{children}</SettingsCtx.Provider>
}
