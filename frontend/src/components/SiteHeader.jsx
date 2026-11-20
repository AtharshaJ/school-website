
import { useEffect, useState } from 'react'
import '../styles/header.css'
import SiteNavigation from './SiteNavigation'

function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll()

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
      <img
        src="/school-logo.png"
        alt="Veeragaththippillai Maha Vidyalayam Logo"
      />

      <SiteNavigation />
    </header>
  )
}

export default SiteHeader
