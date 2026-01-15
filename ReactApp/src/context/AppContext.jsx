import { createContext, useContext, useState } from 'react'

const AppContext = createContext()

export function AppProvider({ children }) {
  // Dashboard 状态
  const [count, setCount] = useState(0)
  
  // Settings 状态
  const [theme, setTheme] = useState('light')
  const [notifications, setNotifications] = useState(true)

  const value = {
    // Dashboard
    count,
    setCount,
    // Settings
    theme,
    setTheme,
    notifications,
    setNotifications
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}

export function useAppState() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useAppState must be used within AppProvider')
  }
  return context
}
