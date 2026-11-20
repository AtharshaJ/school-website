
import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import '../App.css'
import IdentitySection from '../components/IdentitySection'

function Home() {
  const introRef = useRef(null)
  const mottoRef = useRef(null)
  const welcomeRef = useRef(null)

  const [menuOpen, setMenuOpen] = useState(false)

  // Opening animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        onComplete: () => {
          if (introRef.current) {
            introRef.current.style.pointerEvents = 'none'
          }
        },
      })

      gsap.set(welcomeRef.current, {
        opacity: 0,
        y: 35,
      })

      timeline
        .to({}, { duration: 1.5 })

        // Motto disappears
        .to(mottoRef.current, {
          opacity: 0,
          y: -25,
          duration: 0.8,
          ease: 'power2.in',
        })

        // Blue screen lifts upwards
        .to(introRef.current, {
          yPercent: -100,
          duration: 1.5,
          ease: 'power4.inOut',
        })

        // Welcome message appears
        .to(welcomeRef.current, {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: 'power3.out',
        }, '-=0.4')
    })

    return () => ctx.revert()
  }, [])

  // Close menu with Escape key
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

  const closeMenu = () => {
    setMenuOpen(false)
  }

  return (
    <main className="homepage">

      {/* School homepage */}
      <section className="hero" id="home">

        <div className="hero-overlay"></div>

        {/* Welcome message */}
        <div className="welcome-content" ref={welcomeRef}>

          <p className="welcome-label">
            A PLACE TO LEARN · LEAD · INSPIRE
          </p>

          <h1>
            WELCOME TO
            <span>OUR SCHOOL</span>
          </h1>

          <p className="welcome-description">
            Inspiring generations. Building a brighter future.
          </p>

        </div>

      </section>

      <IdentitySection />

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

            <a href="#home" onClick={closeMenu}>
              <span>01</span>
              Home
            </a>

            <a href="#news" onClick={closeMenu}>
              <span>02</span>
              News
            </a>

            <a href="#history" onClick={closeMenu}>
              <span>03</span>
              History
            </a>

          </nav>

          <p className="navigation-footer">
            KNOWLEDGE · CHARACTER · EXCELLENCE
          </p>

        </div>

      </div>

      {/* Initial motto screen */}
      <div className="intro-screen" ref={introRef}>

        <div className="motto-container" ref={mottoRef}>

          <p className="motto-label">
            OUR MOTTO
          </p>

          <h2>
            Knowledge Lights the Way.
            <span>Character Shapes the Future.</span>
          </h2>

          <div className="motto-line"></div>

        </div>

      </div>

    </main>
  )
}

export default Home