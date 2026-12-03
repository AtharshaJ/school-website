
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import '../App.css'
import '../styles/home.css'
import IdentitySection from '../components/IdentitySection'
import SiteNavigation from '../components/SiteNavigation'
import SiteFooter from '../components/SiteFooter'
import SiteHeader from '../components/SiteHeader'
import SchoolStatistics from '../components/SchoolStatistics'
import LatestHighlights from '../components/LatestHighlights'


function Home() {
  const introRef = useRef(null)
  const mottoRef = useRef(null)
  const welcomeRef = useRef(null)

  const lightRef = useRef(null)
  const titleRef = useRef(null)
  const lineRef = useRef(null)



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

        // Golden light appears
        .to(lightRef.current, {
          opacity: 1,
          scale: 1.2,
          duration: 1.5,
          ease: 'power2.out',
        })

        // Towards the Light appears
        .fromTo(titleRef.current,
          {
            opacity: 0,
            y: 35,
            letterSpacing: '14px',
          },
          {
            opacity: 1,
            y: 0,
            letterSpacing: '7px',
            duration: 1.4,
            ease: 'power3.out',
          },
          '-=1'
        )

        // Golden underline expands
        .to(lineRef.current, {
          width: '120px',
          duration: 1,
          ease: 'power3.out',
        }, '-=0.4')

        // Brief pause before leaving
        .to({}, { duration: 1 })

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





  return (

    <main className="homepage">

      <SiteHeader />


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
            <span>VEERAGATHTHIPPILLAI</span>
            <span>MAHA VIDYALAYAM</span>
          </h1>

          <p className="welcome-description">
            Inspiring generations. Building a brighter future.
          </p>

        </div>

      </section>

      <IdentitySection />
      <SchoolStatistics />
      <LatestHighlights />






      {/* Initial motto screen */}
      <div className="intro-screen" ref={introRef}>

        <div className="motto-container" ref={mottoRef}>

          <div className="motto-light" ref={lightRef}></div>

          <h2 className="motto-title" ref={titleRef}>
            TOWARDS
            <span>THE LIGHT</span>
          </h2>

          <div className="motto-line" ref={lineRef}></div>

        </div>

      </div>
      <SiteFooter />
    </main>
  )
}

export default Home