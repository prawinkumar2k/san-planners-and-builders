import React, { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import useApi from '../../hooks/useApi'
import { mediaUrl } from '../../api'
import { UI_TA } from '../../locales/taMisc'

// A video-style reel made from the project photos
const Showreel = () => {
  const navigate = useNavigate()
  const { i18n } = useTranslation()
  const isTa = i18n.language === 'ta'
  const exterior = useApi('/api/projects/exterior').data
  const interior = useApi('/api/projects/interior').data
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  const slides = useMemo(() => {
    if (!exterior || !interior) return []
    return [0, 1, 2, 3, 4].flatMap((i) => [
      exterior[i] && { ...exterior[i], kind: 'ext', path: '/projects#exterior' },
      interior[i] && { ...interior[i], kind: 'int', path: '/projects#interior' },
    ]).filter(Boolean)
  }, [exterior, interior])

  const count = slides.length

  useEffect(() => {
    if (!playing || !count) return
    const timer = setTimeout(() => setIndex((i) => (i + 1) % count), 4500)
    return () => clearTimeout(timer)
  }, [index, playing, count])

  if (!count) return <div className='reel reel-empty' />

  const current = slides[index]
  const near = (i) => [0, 1, count - 1].includes((i - index + count) % count)
  const label = current.kind === 'ext'
    ? (isTa ? UI_TA.showreelExterior : 'Exterior design')
    : (isTa ? UI_TA.showreelInterior : 'Interior design')

  return (
    <div className={`reel ${playing ? '' : 'reel-paused'}`}>
      {slides.map((slide, i) => near(i) && (
        <img key={slide.img} src={mediaUrl(slide.web || slide.img)} alt={slide.title} className={i === index ? 'reel-on' : ''} />
      ))}
      <div className='reel-bars'>
        {slides.map((slide, i) => (
          <button key={slide.img} type='button' aria-label={`Show photo ${i + 1}`} className={i === index ? 'on' : i < index ? 'done' : ''} onClick={() => setIndex(i)}><span /></button>
        ))}
      </div>
      <div className='reel-caption'>
        <button type='button' className='reel-play' aria-label={playing ? 'Pause' : 'Play'} onClick={() => setPlaying(!playing)}>
          <i className={`bi ${playing ? 'bi-pause-fill' : 'bi-play-fill'}`}></i>
        </button>
        <strong key={index + label}>{label}</strong>
        <button type='button' className='reel-view' onClick={() => navigate(current.path)}>{isTa ? UI_TA.viewAll : 'View all'} <i className='bi bi-arrow-right'></i></button>
      </div>
    </div>
  )
}

export default Showreel
