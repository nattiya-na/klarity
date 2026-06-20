import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import Practice from './pages/Practice'
import Feedback from './pages/Feedback'

export default function App() {
  const [showSixth, setShowSixth] = useState(false)

  return (
    <BrowserRouter>
      <div className="flex h-screen overflow-hidden" style={{ fontFamily: "'Noto Sans Thai','Inter',system-ui,sans-serif", background: '#F8F9FB', color: '#0F1F3D' }}>
        <Sidebar />
        <main className="flex-1 overflow-y-auto" style={{ padding: '34px 38px' }}>
          <Routes>
            <Route path="/" element={<Dashboard showSixth={showSixth} />} />
            <Route path="/practice" element={<Practice />} />
            <Route path="/feedback" element={<Feedback onDone={() => setShowSixth(true)} />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}
