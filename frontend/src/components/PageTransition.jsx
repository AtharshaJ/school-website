
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { useLocation } from 'react-router-dom'

function PageTransition({ children }) {
  const overlayRef = useRef(null)
  const location = useLocation()

  useEffect(() => {
    const overlay = overlayRef.current

    const timeline = gsap.timeline()

    timeline
      .set(overlay, {
        y: '0%',
      })
      .to(overlay, {
        y: '-100%',
        duration: 1,
        ease: 'power4.inOut',
      })

    return () => timeline.kill()
  }, [location.pathname])

  return (
    <>
      {children}

      <div
        ref={overlayRef}
        className="page-transition-overlay"
      />
    </>
  )
}

export default PageTransition
