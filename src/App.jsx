import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Landing from './pages/Landing'
import Survey from './pages/Survey'
import Dashboard from './pages/Dashboard'
import OfficialDetail from './pages/OfficialDetail'
import Accountability from './pages/Accountability'

export default function App() {
  // Global user profile state built from survey
  const [userProfile, setUserProfile] = useState(null)

  return (
    <div className="app">
      <Header userProfile={userProfile} />
      <main>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route
            path="/survey"
            element={<Survey onComplete={setUserProfile} />}
          />
          <Route
            path="/dashboard"
            element={<Dashboard userProfile={userProfile} />}
          />
          <Route path="/official/:id" element={<OfficialDetail userProfile={userProfile} />} />
          <Route path="/accountability" element={<Accountability />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
