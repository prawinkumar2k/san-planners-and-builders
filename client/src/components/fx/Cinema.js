import React, { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { mediaUrl } from '../../api'
import '../../css/cinema.css'
import logo from '../../assets/SAN Planners Logo cropped.png'

const EXT = (n) => `/media/projects/exterior/Img${n}.jpg`
const INT = (n) => `/media/projects/interior/Img${n}.jpg`

// path: [title, line under the title, background photo]. The home page has its own top section.
const PAGES = {
  '/about': ['About Us', 'The people behind your plan', EXT(2)],
  '/services': ['Our Services', 'Eight services, one team', EXT(4)],
  '/projects': ['Our Projects', 'Work we are proud of', EXT(5)],
  '/contact': ['Contact Us', 'Tell us what you want to build', INT(3)],
  '/internship': ['Internships', 'Learn and build with us', INT(5)],
  '/service-zones': ['Service Zones', 'Where we work', EXT(6)],
  '/blueprint-approvals': ['Blueprint Approvals', 'Build legally, with confidence', EXT(7)],
  '/dtcp-layout': ['DTCP Layouts', 'Layouts planned and approved', EXT(8)],
  '/design': ['Design', 'See it before you build it', INT(6)],
  '/design-2d': ['2D Design', 'Every room in its right place', INT(7)],
  '/design-3d': ['3D Design', 'Walk through your idea', INT(8)],
  '/structural-design': ['Structural Design', 'Strength you do not see', EXT(9)],
  '/construction': ['Construction', 'From the first brick to the keys', EXT(10)],
  '/estimation': ['Estimation & Costing', 'Know the cost before you start', INT(9)],
  '/documentation': ['Documentation', 'Paperwork made simple', INT(10)],
  '/fmb': ['FMB Services', 'Your land, measured properly', EXT(11)],
  '/project-blueprint': ['Blueprint Projects', 'Plans that became buildings', EXT(1)],
  '/project-dtcp': ['DTCP Projects', 'Approved layouts', EXT(3)],
  '/project-interior': ['Interior Projects', 'Spaces made for living', INT(1)],
  '/project-exterior': ['Exterior Projects', 'First impressions that last', EXT(3)],
  '/project-2d': ['2D Projects', 'Drawn with care', INT(2)],
  '/project-fmb': ['FMB Projects', 'Land records and sketches', EXT(6)],
  '/terms-condition': ['Privacy Policy', 'How we handle your details', EXT(2)],
  '/privacy-policy': ['Privacy Policy', 'How we handle your details', EXT(4)],
}

// Opening title on the first load, then a short wipe between pages
export const Curtain = () => {
  const { pathname } = useLocation()
  const first = useRef(pathname)
  const opening = useRef(true)
  if (pathname !== first.current) opening.current = false

  return (
    <div key={pathname} className={`curtain ${opening.current ? 'curtain-opening' : ''}`} aria-hidden='true'>
      <div><img src={logo} alt='' /><i /></div>
    </div>
  )
}

export const PageHero = () => {
  const { pathname } = useLocation()
  const ref = useRef(null)
  const page = PAGES[pathname]

  useEffect(() => {
    if (!page) return
    // The banner carries the title, so hide the page's own first heading
    const heading = ref.current.parentElement.querySelector('.page-body :is(h1, h2, h3)')
    if (heading) heading.dataset.heroDuplicate = ''

    const parallax = () => ref.current?.style.setProperty('--scroll', `${window.scrollY}px`)
    window.addEventListener('scroll', parallax, { passive: true })
    return () => {
      window.removeEventListener('scroll', parallax)
      if (heading) delete heading.dataset.heroDuplicate
    }
  }, [page])

  if (!page) return null
  const [title, line, image] = page

  return (
    <header className='page-hero' ref={ref} key={pathname}>
      <div className='page-hero-photo'><img src={mediaUrl(image)} alt='' /></div>
      <div className='page-hero-text'>
        <p>SAN Planners</p>
        <h1 aria-label={title}>
          {title.split(' ').map((word, i) => <span key={i} aria-hidden='true' style={{ animationDelay: `${0.5 + i * 0.15}s` }}>{word} </span>)}
        </h1>
        <em>{line}</em>
      </div>
      <i className='bi bi-chevron-double-down page-hero-cue' aria-hidden='true'></i>
    </header>
  )
}
