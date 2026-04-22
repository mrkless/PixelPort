import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useAuthStore } from './store/authStore'

import Landing from './pages/Landing'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Dashboard from './pages/Dashboard'
import Builder from './pages/Builder'
import Portfolio from './pages/Portfolio'
import PrivateRoute from './components/PrivateRoute'
import Maintenance from './pages/Maintenance'

const IS_MAINTENANCE = true; // Set to false to enable full application access

function App() {
  const initialize = useAuthStore((state) => state.initialize)
  const loading = useAuthStore((state) => state.loading)

  useEffect(() => {
    initialize()
  }, [initialize])

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center bg-[#09090b] text-gray-400">Loading...</div>
  }

  if (IS_MAINTENANCE) {
    return (
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Maintenance />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </BrowserRouter>
    )
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/portfolio/:username" element={<Portfolio />} />
        
        {/* Protected Routes */}
        <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
        <Route path="/builder/:id" element={<PrivateRoute><Builder /></PrivateRoute>} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
