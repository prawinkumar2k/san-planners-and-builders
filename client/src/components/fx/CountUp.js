import React, { useEffect, useRef, useState } from 'react'

// Smoothly counts from 0 up to the target integer when scrolled into view.
const CountUp = ({ target, suffix = '', duration = 1300 }) => {
  const ref = useRef(null)
  const [value, setValue] = useState(target)
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(target)
      return
    }
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || started.current) return
      started.current = true
      const start = performance.now()
      const tick = (now) => {
        const progress = Math.min(1, (now - start) / duration)
        // Ease-out cubic
        const eased = 1 - Math.pow(1 - progress, 3)
        setValue(Math.round(eased * target))
        if (progress < 1) requestAnimationFrame(tick)
      }
      setValue(0)
      requestAnimationFrame(tick)
      io.disconnect()
    }, { threshold: 0.35 })

    io.observe(el)
    return () => io.disconnect()
  }, [target, duration])

  return <span ref={ref}>{value}{suffix}</span>
}

export default CountUp
