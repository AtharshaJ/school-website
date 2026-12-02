
import { useEffect, useState } from 'react'
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from 'react-router-dom'

import { onAuthStateChanged, signOut } from 'firebase/auth'
import { doc, getDoc } from 'firebase/firestore'

import { auth, db } from './firebase/firebase'

import Home from './pages/home'
import Admin from './pages/Admin'
import AdminLogin from './pages/AdminLogin'
import SchoolSong from './pages/SchoolSong.jsx'
import History from './pages/History.jsx'
import PageTransition from './components/PageTransition'
import News from './pages/News.jsx'
import Academics from './pages/Academics.jsx'
import Contact from './pages/Contact.jsx'
import AcademicProgrammes from './pages/AcademicProgrammes.jsx'

// Protect the admin dashboard
function ProtectedAdmin() {
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        setStatus('unauthorized')
        return
      }

      try {
        const adminRef = doc(db, 'admins', user.uid)
        const adminSnap = await getDoc(adminRef)

        if (adminSnap.exists() && adminSnap.data().role === 'admin') {
          setStatus('authorized')
        } else {
          await signOut(auth)
          setStatus('unauthorized')
        }
      } catch (error) {
        console.error('Admin verification error:', error)
        setStatus('unauthorized')
      }
    })

    return () => unsubscribe()
  }, [])

  if (status === 'loading') {
    return <div>Verifying administrator access...</div>
  }

  if (status === 'unauthorized') {
    return <Navigate to="/admin/login" replace />
  }

  return <Admin />
}

function App() {
  return (
    <BrowserRouter>
      <PageTransition>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/school-management-portal" element={<ProtectedAdmin />} />

          <Route path="/school-song" element={<SchoolSong />} />
          <Route path="/history" element={<History />} />
          <Route path="/news" element={<News />} />
          <Route path="/news/:articleId" element={<News />} />
          <Route path="/achievements" element={<Academics />} />
          <Route path="/achievements/:achievementId" element={<Academics />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/admin" element={<Navigate to="/" replace />} />
          <Route path="/academic-programmes" element={<AcademicProgrammes />} />
        </Routes>
      </PageTransition>
    </BrowserRouter>
  )
}

export default App
