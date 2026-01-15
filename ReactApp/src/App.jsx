import { HashRouter, Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import Home from './pages/Home'
import FormPage from './pages/FormPage'
import ComponentsPage from './pages/ComponentsPage'
import DashboardPage from './pages/DashboardPage'
import './App.css'

function App() {
  return (
    <AppProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/forms" element={<FormPage />} />
          <Route path="/components" element={<ComponentsPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
        </Routes>
      </HashRouter>
    </AppProvider>
  )
}

export default App
