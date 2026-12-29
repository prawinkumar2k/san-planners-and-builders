import React, { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { mediaUrl } from '../../api'
import '../../css/cinema.css'
import { PHOTOS } from '../../content/images'
import logo from '../../assets/optimized/logo.png'

// path: [titleKey, lineKey, background photo]. The home page has its own top section.
const PAGES = {
  '/admin': ['pages.adminTitle', 'pages.adminSub', PHOTOS.services],
  '/services': ['pages.servicesTitle', 'pages.servicesSub', PHOTOS.services],
  '/projects': ['pages.projectsTitle', 'pages.projectsSub', PHOTOS.projects],
  '/contact': ['pages.contactTitle', 'pages.contactSub', PHOTOS.contact],
  '/service-zones': ['pages.zonesTitle', 'pages.zonesSub', PHOTOS.serviceZones],
  '/privacy-policy': ['pages.privacyTitle', 'pages.privacySub', PHOTOS.privacy],
}

// Opening title on the first load, then a short wipe between pages
export const Curtain = () => {
  const { pathname } = useLocation()
  const first = useRef(pathname)
  const opening = useRef(true)
  if (pathname !== first.current) opening.current = false

  return (
    <div key={pathname} className={`curtain ${opening.current ? 'curtain-opening' : ''}`} aria-hidden='true'>
      <div><img src={logo} alt='' width='640' height='334' /><i /></div>
    </div>
  )
}

export const PageHero = () => {
  const { pathname } = useLocation()
  const { t } = useTranslation()
  const ref = useRef(null)
  const page = PAGES[pathname]

  useEffect(() => {
    if (!page) return
    const parallax = () => ref.current?.style.setProperty('--scroll', `${window.scrollY}px`)
    window.addEventListener('scroll', parallax, { passive: true })
    return () => {
      window.removeEventListener('scroll', parallax)
    }
  }, [page])

  if (!page) return null
  const [titleKey, lineKey, image] = page
  const title = t(titleKey)
  const line = t(lineKey)

  return (
    <header className='page-hero' ref={ref} key={pathname}>
      <div className='page-hero-photo'><img src={mediaUrl(image)} alt='' width='1280' height='720' /></div>
      <div className='page-hero-text'>
        <p>SAN Planners & Building Designs</p>
        <h1 aria-label={title}>
          {title.split(' ').map((word, i) => <span key={i} aria-hidden='true' style={{ animationDelay: `${0.5 + i * 0.15}s` }}>{word} </span>)}
        </h1>
        <em>{line}</em>
      </div>
      <i className='bi bi-chevron-double-down page-hero-cue' aria-hidden='true'></i>
    </header>
  )
}
