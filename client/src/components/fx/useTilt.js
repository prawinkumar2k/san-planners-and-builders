import { useEffect } from 'react'

const CARDS = '.sp-cards > li, .sp-zone, .card-grid .service-card, .journey-steps li, .gp-companies > li, .gp-career li, .sp-gallery button'
const MAX = 11 // degrees

// Leans the card under the mouse in 3D and moves a subtle light glare across it.
export default function useTilt() {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return
    let active = null

    const reset = (card) => {
      if (!card) return
      card.style.setProperty('--ry', '0deg')
      card.style.setProperty('--rx', '0deg')
      card.classList.remove('i3d-hot')
    }

    const move = (event) => {
      const card = event.target.closest?.(CARDS)
      if (card !== active) {
        reset(active)
        active = card
      }
      if (!card) return
      const box = card.getBoundingClientRect()
      const px = (event.clientX - box.left) / box.width
      const py = (event.clientY - box.top) / box.height
      card.classList.add('mo-tilt', 'i3d-hot')
      card.style.setProperty('--ry', `${(px - 0.5) * MAX}deg`)
      card.style.setProperty('--rx', `${(0.5 - py) * MAX}deg`)
      card.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`)
      card.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`)
    }

    const leave = () => {
      reset(active)
      active = null
    }

    document.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerleave', leave)
    return () => {
      document.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', leave)
      reset(active)
    }
  }, [])
}
