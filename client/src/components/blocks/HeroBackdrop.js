import React, { useEffect, useRef } from 'react'
import { mediaUrl } from '../../api'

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
      <img className='bd-photo' src={mediaUrl('/media/projects/exterior/Img4.jpg')} alt='' />
      <div className='bd-glow bd-glow-a' />
      <div className='bd-glow bd-glow-b' />
    </div>
  )
}

export default HeroBackdrop
