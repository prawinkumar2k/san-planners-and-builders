import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Offcanvas from 'bootstrap/js/dist/offcanvas'
import './css/App.css'
import './css/main.css'
import './css/fx.css'
import './css/align.css'
import './css/site.css'
import './css/motion.css'
import './css/theme.css'
import './css/interactive3d.css'
import Header from './components/layout/Header'
import MobileMenu from './components/layout/MobileMenu'
import { Curtain, PageHero } from './components/fx/Cinema'
import useAutoReveal from './components/fx/useAutoReveal'
import useTilt from './components/fx/useTilt'
import Analytics from './components/blocks/Analytics'
import ScrollProgress from './components/fx/ScrollProgress'
import CursorAura from './components/fx/CursorAura'
import Footer from './components/blocks/OldFooter'
import { whatsappLink } from './components/blocks/whatsapp'
import { SERVICES, anchor } from './content/services'
import { PROJECTS, WITHHELD_ROUTES } from './content/site'
import SEO from './content/seo.json'
import Home from './components/pages/Home'
import Logo from './assets/optimized/logo.png'

const About = lazy(() => import('./components/pages/About'))
const Services = lazy(() => import('./components/pages/Services'))
const Projects = lazy(() => import('./components/pages/Projects'))
const ServiceZones = lazy(() => import('./components/pages/ServiceZones'))
const Contact = lazy(() => import('./components/pages/Contact'))
const Privacy = lazy(() => import('./components/pages/Privacy'))
const NotFound = lazy(() => import('./components/pages/NotFound'))
const Admin = lazy(() => import('./admin/Admin'))
const PageEditor = lazy(() => import('./admin/PageEditor'))

const closeDrawer = () => {
  const drawer = document.getElementById('offcanvasExample')
  if (drawer) Offcanvas.getInstance(drawer)?.hide()
}

// Keep the tab title and description right while moving between pages
function usePageMeta(pathname) {
  useEffect(() => {
    const [title, description] = SEO[pathname] || [pathname === '/admin' ? 'Admin | SAN Planners & Building Designs' : 'Page not found | SAN Planners & Building Designs', '']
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
  // Set when an admin signs in on this device. Visitors never load the editor.
  const [, setClosed] = useState(false)
  const editing = localStorage.getItem('san_edit') === '1'
  const stopEditing = useCallback(() => { localStorage.removeItem('san_edit'); setClosed(true) }, [])
  useTilt()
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
      <CursorAura />
      <Curtain />
      <PageHero />
      <main id='main' tabIndex='-1' ref={main} className='fx-page page-body' key={pathname}>
        <Suspense fallback={<div className='sp-loading' role='status'><span className='sp-spinner' aria-hidden='true' />Loading…</div>}>
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/about' element={<About />} />
            <Route path='/services' element={<Services />} />
            {SERVICES.map(({ path }) => <Route key={path} path={path} element={<Navigate to={anchor(path)} replace />} />)}
            <Route path='/design' element={<Navigate to='/services#design-2d' replace />} />
            <Route path='/projects' element={<Projects />} />
            {PROJECTS.map(([id, , path]) => <Route key={id} path={`/project-${id}`} element={<Navigate to={path} replace />} />)}
            {WITHHELD_ROUTES.map(([from, to]) => <Route key={from} path={from} element={<Navigate to={to} replace />} />)}
            <Route path='/service-zones' element={<ServiceZones />} />
            <Route path='/contact' element={<Contact />} />
            <Route path='/privacy-policy' element={<Privacy />} />
            <Route path='/terms-condition' element={<Navigate to='/privacy-policy' replace />} />
            <Route path='/admin' element={<Admin />} />
            <Route path='*' element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>

      <Footer />
      {editing && pathname !== '/admin' && <Suspense fallback={null}><PageEditor onExit={stopEditing} /></Suspense>}
      <Analytics />

      <div className='offcanvas offcanvas-start' tabIndex='-1' id='offcanvasExample' aria-label='Menu'>
        <div className='offcanvas-header'>
          <img src={Logo} alt='SAN Planners & Building Designs' style={{ height: '60px' }} />
          <button type='button' className='btn-close' data-bs-dismiss='offcanvas' aria-label='Close menu'></button>
        </div>
        <div className='offcanvas-body'>
          <MobileMenu close={closeDrawer} />
        </div>
      </div>

      {pathname !== '/admin' && (
        <a className='bg-light rounded-circle whatsapp-container' href={whatsappLink()} target='_blank' rel='noreferrer' aria-label='Chat with us on WhatsApp'>
          <i className='bi bi-whatsapp fs-1 text-success' aria-hidden='true'></i>
        </a>
      )}
    </div>
  )
}

export default App
