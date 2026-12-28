import React, { useEffect, useRef, useState } from 'react'

// Counts up once when scrolled into view. The real number shows if motion is off or JS features are missing.
const CountUp = ({ to }) => {
  const ref = useRef(null)
  const [value, setValue] = useState(to)

  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      io.disconnect()
      const start = performance.now()
      const step = (now) => {
        const done = Math.min((now - start) / 1200, 1)
        setValue(Math.round(to * done))
        if (done < 1) frame = requestAnimationFrame(step)
      }
      frame = requestAnimationFrame(step)
    })
    io.observe(ref.current)
    return () => { io.disconnect(); cancelAnimationFrame(frame) }
  }, [to])

  return <span ref={ref}>{value}</span>
}

export default CountUp
