
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import '../styles/sitenavigation.css'

function SiteNavigation() {
  const [menuOpen, setMenuOpen] = useState(false)

  // Close menu using Escape key
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      {/* Navigation button */}
      <button
        type="button"
        className={`menu-toggle ${menuOpen ? 'active' : ''}`}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      {/* Full-screen navigation */}
      <div
        className={`navigation-panel ${menuOpen ? 'open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <div className="navigation-content">

          <p className="navigation-label">
            EXPLORE OUR SCHOOL
          </p>

          <nav className="navigation-links">

            <Link to="/" onClick={closeMenu}>
              <span className="nav-bullet"></span>
              Home
            </Link>

            <Link to="/school-song" onClick={closeMenu}>
              <span className="nav-bullet"></span>
              School Song
            </Link>

            <Link to="/news" onClick={closeMenu}>
              <span className="nav-bullet"></span>
              News & Events
            </Link>

            <Link to="/achievements" onClick={closeMenu}>
              <span className="nav-bullet"></span>
              Achievements
            </Link>

            <Link to="/academic-programmes" onClick={closeMenu}>
              <span className="nav-bullet"></span>
              Academics
            </Link>

            <Link to="/history" onClick={closeMenu}>
              <span className="nav-bullet"></span>
              History
            </Link>

            <Link to="/contact" onClick={closeMenu}>
              <span className="nav-bullet"></span>
              Contact Us
            </Link>

          </nav>
          <p className="navigation-footer">
            KNOWLEDGE · CHARACTER · EXCELLENCE
          </p>

        </div>
      </div>
    </>
  )
}

export default SiteNavigation
