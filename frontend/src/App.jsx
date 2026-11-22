
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Home from './pages/home'
import Admin from './pages/Admin'
import SchoolSong from './pages/SchoolSong.jsx'
import History from './pages/History.jsx'
import PageTransition from './components/PageTransition'

function App() {
  return (
    <BrowserRouter>
      <PageTransition>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/school-song" element={<SchoolSong />} />
          <Route path="/history" element={<History />} />
        </Routes>
      </PageTransition>
    </BrowserRouter>
  )
}

export default App
