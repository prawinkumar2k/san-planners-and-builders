import React, { useEffect, useRef } from 'react'

// Smooth glowing cursor aura that glides across the viewport on desktop pointers.
const CursorAura = () => {
  const ref = useRef(null)

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return
    const dot = ref.current
    if (!dot) return
    let raf = 0
    let tx = -300
    let ty = -300
    let cx = tx
    let cy = ty

    const move = (e) => {
      if (e.pointerType !== 'mouse') return
      tx = e.clientX
      ty = e.clientY
      dot.classList.add('is-visible')
    }
    const leave = () => dot.classList.remove('is-visible')

    const loop = () => {
      cx += (tx - cx) * 0.14
      cy += (ty - cy) * 0.14
      dot.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`
      raf = requestAnimationFrame(loop)
    }

    window.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerleave', leave)
    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', leave)
    }
  }, [])

  return <div ref={ref} className='i3d-aura' aria-hidden='true' />
}

export default CursorAura
