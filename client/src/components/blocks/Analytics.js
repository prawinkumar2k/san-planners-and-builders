import React, { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { GA_ID, consent, setConsent, track } from '../../analytics'

// Page views, contact clicks and the consent notice. Renders nothing without an ID.
const Analytics = () => {
  const { pathname } = useLocation()
  const [asked, setAsked] = useState(() => consent() !== null)

  useEffect(() => { track('page_view', { page_path: pathname }) }, [pathname])

  useEffect(() => {
    if (!GA_ID) return
    const click = (event) => {
      const link = event.target.closest?.('a[href]')
      if (!link) return
      const href = link.getAttribute('href')
      const place = { page_path: window.location.pathname }
      if (href.startsWith('tel:')) track('phone_click', place)
      else if (href.startsWith('https://wa.me/')) track('whatsapp_click', place)
      else if (href.startsWith('/contact')) track('consultation_click', place)
      else if (href.startsWith('/services#')) track('service_select', { service: href.split('#')[1] })
    }
    document.addEventListener('click', click)
    return () => document.removeEventListener('click', click)
  }, [])

  if (!GA_ID || asked) return null
  const answer = (value) => { setConsent(value); setAsked(true) }
  return (
    <div className='sp-consent' role='dialog' aria-label='Analytics cookies'>
      <p>We would like to count visits with Google Analytics, which sets cookies. See our <Link to='/privacy-policy'>privacy policy</Link>.</p>
      <button type='button' className='btn btn-primary' onClick={() => answer('yes')}>Allow</button>
      <button type='button' className='btn btn-outline-secondary' onClick={() => answer('no')}>No thanks</button>
    </div>
  )
}

export default Analytics
