import React, { useEffect, useRef } from 'react'
import { mediaUrl } from '../../api'
import { PHOTOS } from '../../content/images'

const HeroBackdrop = () => {
  const ref = useRef(null)

  // The showreel tilt follows the mouse
  useEffect(() => {
    const hero = ref.current.parentElement
    const move = (e) => {
      if (e.pointerType !== 'mouse') return
      const box = hero.getBoundingClientRect()
      const x = e.clientX - box.left
      const y = e.clientY - box.top
      hero.style.setProperty('--mx', `${x}px`)
      hero.style.setProperty('--my', `${y}px`)
      hero.style.setProperty('--tx', (x / box.width - 0.5).toFixed(3))
      hero.style.setProperty('--ty', (y / box.height - 0.5).toFixed(3))
    }
    hero.addEventListener('pointermove', move)
    return () => hero.removeEventListener('pointermove', move)
  }, [])

  return (
    <div className='backdrop' ref={ref} aria-hidden='true'>
      <img className='bd-photo' src={mediaUrl(PHOTOS.homeTop)} alt='' />
      <div className='bd-glow bd-glow-a' />
      <div className='bd-glow bd-glow-b' />
      <div className='i3d-hero-grid' />

      <div className='i3d-hero-cube'>
        <div className='i3d-cube'>
          <span className='f1' />
          <span className='f2' />
          <span className='f3' />
          <span className='f4' />
          <span className='f5' />
          <span className='f6' />
        </div>
      </div>

      <div className='i3d-hero-diamond'>
        <div className='i3d-diamond-inner' />
      </div>

      <div className='i3d-hero-ring'>
        <i className='i3d-sat' />
      </div>

      <div className='i3d-particles'>
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
          <span
            key={i}
            style={{
              left: `${8 + i * 9.2}%`,
              animationDelay: `${i * 0.7}s`,
              animationDuration: `${6 + (i % 4) * 2}s`,
            }}
          />
        ))}
      </div>
    </div>
  )
}

export default HeroBackdrop
