
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Home from './pages/home'
import Admin from './pages/Admin'
import SchoolSong from './pages/SchoolSong.jsx'
import History from './pages/History.jsx'
import PageTransition from './components/PageTransition'
import News from './pages/News.jsx'
import Academics from './pages/Academics.jsx'
import Contact from './pages/Contact.jsx'

function App() {
  return (
    <BrowserRouter>
      <PageTransition>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/school-song" element={<SchoolSong />} />
          <Route path="/history" element={<History />} />
          <Route path="/news" element={<News />} />
          <Route path="/academics" element={<Academics />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </PageTransition>
    </BrowserRouter>
  )
}

export default App
