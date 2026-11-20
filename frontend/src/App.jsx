
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Home from './pages/home'
import Admin from './pages/Admin'
import SchoolSong from './pages/SchoolSong.jsx'
import PageTransition from './components/PageTransition'

function App() {
  return (
    <BrowserRouter>
      <PageTransition>
        <Routes>
          {/* Public homepage */}
          <Route path="/" element={<Home />} />

          {/* Admin page */}
          <Route path="/admin" element={<Admin />} />

          {/* School Song page */}
          <Route path="/school-song" element={<SchoolSong />} />
        </Routes>
      </PageTransition>
    </BrowserRouter>
  )
}

export default App
