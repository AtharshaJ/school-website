
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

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
              <span>01</span>
              Home
            </Link>

            <Link to="/school-song" onClick={closeMenu}>
              <span>02</span>
              School Song
            </Link>

            <Link to="/news" onClick={closeMenu}>
              <span>03</span>
              News & Events
            </Link>

            <Link to="/academics" onClick={closeMenu}>
              <span>04</span>
              Academics & Achievments
            </Link>

            <Link to="/history" onClick={closeMenu}><span>05</span>History</Link>

            <Link to="/contact" onClick={closeMenu}>
              <span>06</span>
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
