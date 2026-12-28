import { useEffect } from 'react'

const CARDS = '.sp-cards > li, .sp-zone, .card-grid .service-card, .journey-steps li'
const MAX = 14 // degrees

// Leans the card under the mouse toward the pointer. Touch screens are left alone.
export default function useTilt() {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return
    const move = (event) => {
      const card = event.target.closest?.(CARDS)
      if (!card) return
      const box = card.getBoundingClientRect()
      card.classList.add('mo-tilt')
      card.style.setProperty('--ry', `${((event.clientX - box.left) / box.width - 0.5) * MAX}deg`)
      card.style.setProperty('--rx', `${(0.5 - (event.clientY - box.top) / box.height) * MAX}deg`)
    }
    document.addEventListener('pointermove', move, { passive: true })
    return () => document.removeEventListener('pointermove', move)
  }, [])
}
