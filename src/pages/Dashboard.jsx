import { useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Header from '../components/Header'
import Sidebar from '../components/Sidebar'
import Home from './Home'
import MainMap from './MainMap'
import Services from './Services'
import Planning from './Planning'
import Technologies from './Technologies'
import Admin from './Admin'
import Settings from './Settings'

function Dashboard({ onLogout }) {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768)

  // Handle responsive sidebar
  const handleResize = () => {
    const mobile = window.innerWidth < 768
    setIsMobile(mobile)
    if (mobile) {
      setSidebarOpen(false)
    }
  }

  // Add resize listener
  if (typeof window !== 'undefined') {
    window.addEventListener('resize', handleResize)
  }

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen)
  }

  const closeSidebar = () => {
    if (isMobile) {
      setSidebarOpen(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onMenuClick={toggleSidebar} onLogout={onLogout} />
      
      <Sidebar 
        isOpen={sidebarOpen} 
        onClose={closeSidebar}
        isMobile={isMobile}
      />

      {/* Main Content Area */}
      <main 
        className={`pt-[50px] min-h-screen transition-all duration-300 ${
          sidebarOpen && !isMobile ? 'ml-64' : 'ml-0'
        }`}
      >
        <div className="p-6">
          <Routes>
            <Route path="/" element={<Navigate to="home" replace />} />
            <Route path="home" element={<Home />} />
            <Route path="mainmap" element={<MainMap />} />
            <Route path="services/*" element={<Services />} />
            <Route path="planning/*" element={<Planning />} />
            <Route path="technologies/*" element={<Technologies />} />
            <Route path="admin/*" element={<Admin />} />
            <Route path="settings/*" element={<Settings />} />
          </Routes>
        </div>
      </main>
    </div>
  )
}

export default Dashboard

