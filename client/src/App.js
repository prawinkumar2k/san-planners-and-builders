import { lazy, Suspense, useEffect, useRef } from 'react'
import { Link, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import * as bootstrap from 'bootstrap'
import './css/App.css'
import './css/main.css'
import './css/fx.css'
import './css/align.css'
import './css/site.css'
import Header from './components/layout/Header'
import MobileMenu from './components/layout/MobileMenu'
import { Curtain, PageHero } from './components/fx/Cinema'
import useAutoReveal from './components/fx/useAutoReveal'
import ScrollProgress from './components/fx/ScrollProgress'
import Footer from './components/blocks/OldFooter'
import { whatsappLink } from './components/blocks/whatsapp'
import { SERVICES, DESIGN_PAGES } from './content/services'
import { PROJECTS } from './content/site'
import SEO from './content/seo.json'
import Home from './components/pages/Home'
import Logo from './assets/optimized/logo.png'

const About = lazy(() => import('./components/pages/About'))
const Services = lazy(() => import('./components/pages/Services'))
const ServicePage = lazy(() => import('./components/pages/ServicePage'))
const Projects = lazy(() => import('./components/pages/Projects'))
const ProjectPage = lazy(() => import('./components/pages/ProjectPage'))
const ServiceZones = lazy(() => import('./components/ServiceZones'))
const Contact = lazy(() => import('./components/pages/Contact'))
const Privacy = lazy(() => import('./components/pages/Privacy'))
const NotFound = lazy(() => import('./components/pages/NotFound'))

const closeDrawer = () => {
  const drawer = document.getElementById('offcanvasExample')
  if (drawer) bootstrap.Offcanvas.getInstance(drawer)?.hide()
}

// Keep the tab title and description right while moving between pages
function usePageMeta(pathname) {
  useEffect(() => {
    const [title, description] = SEO[pathname] || ['Page not found | SAN Planners', '']
    document.title = title
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    const canonical = document.querySelector('link[rel="canonical"]')
    if (canonical) canonical.href = canonical.href.replace(/^(https?:\/\/[^/]+).*/, `$1${pathname}`)
  }, [pathname])
}

function App() {
  const { pathname, hash } = useLocation()
  const main = useRef(null)
  const first = useRef(true)
  useAutoReveal()
  usePageMeta(pathname)

  useEffect(() => {
    // On the first load leave the browser where it is
    if (first.current && !hash) { first.current = false; return }
    first.current = false
    if (!hash) {
      window.scrollTo(0, 0)
      main.current?.focus({ preventScroll: true })
      return
    }
    // The target page may still be loading
    let tries = 0
    const timer = setInterval(() => {
      const target = document.getElementById(hash.slice(1))
      if (target) target.scrollIntoView()
      if (target || ++tries > 20) clearInterval(timer)
    }, 100)
    return () => clearInterval(timer)
  }, [pathname, hash])

  return (
    <div className='container-fluid p-0 bg-white position-relative app-container' id='app-container'>
      <a className='sp-skip' href='#main'>Skip to content</a>
      <div className='position-sticky top-0 w-100' style={{ zIndex: 1004 }}>
        <Header />
      </div>

      <ScrollProgress />
      <Curtain />
      <PageHero />
      <main id='main' tabIndex='-1' ref={main} className='fx-page page-body' key={pathname}>
        <Suspense fallback={<div className='sp-loading' role='status'>Loading…</div>}>
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/about' element={<About />} />
            <Route path='/services' element={<Services />} />
            {[...SERVICES, ...DESIGN_PAGES].map((service) => (
              <Route key={service.path} path={service.path} element={<ServicePage service={service} />} />
            ))}
            <Route path='/projects' element={<Projects />} />
            {PROJECTS.map(([id, , path]) => <Route key={id} path={path} element={<ProjectPage category={id} />} />)}
            <Route path='/service-zones' element={<ServiceZones />} />
            <Route path='/contact' element={<Contact />} />
            <Route path='/privacy-policy' element={<Privacy />} />
            <Route path='/terms-condition' element={<Navigate to='/privacy-policy' replace />} />
            <Route path='*' element={<NotFound />} />
          </Routes>
        </Suspense>
        {pathname !== '/contact' && pathname !== '/' && (
          <p className='sp-cta'><Link className='btn btn-outline-primary rounded-pill px-4' to='/contact'>Send your plot details</Link></p>
        )}
      </main>

      <Footer />

      <div className='offcanvas offcanvas-start' tabIndex='-1' id='offcanvasExample' aria-label='Menu'>
        <div className='offcanvas-header'>
          <img src={Logo} alt='SAN Planners' style={{ height: '60px' }} />
          <button type='button' className='btn-close' data-bs-dismiss='offcanvas' aria-label='Close menu'></button>
        </div>
        <div className='offcanvas-body'>
          <MobileMenu close={closeDrawer} />
        </div>
      </div>

      <a className='bg-light rounded-circle whatsapp-container' href={whatsappLink()} target='_blank' rel='noreferrer' aria-label='Chat with us on WhatsApp'>
        <i className='bi bi-whatsapp fs-1 text-success' aria-hidden='true'></i>
      </a>
    </div>
  )
}

export default App
