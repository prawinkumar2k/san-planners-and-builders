import React, { useEffect, useRef, useState } from 'react'

const CountUp = ({ to }) => {
  const ref = useRef(null)
  const [value, setValue] = useState(0)

  useEffect(() => {
    let frame
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      io.disconnect()
      const start = performance.now()
      const tick = (now) => {
        const t = Math.min((now - start) / 1400, 1)
        setValue(Math.round(to * (1 - Math.pow(1 - t, 3))))
        if (t < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    })
    io.observe(ref.current)
    return () => { io.disconnect(); cancelAnimationFrame(frame) }
  }, [to])

  return <span ref={ref}>{value}</span>
}

export default CountUp
