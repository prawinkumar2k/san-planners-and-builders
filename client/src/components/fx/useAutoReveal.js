import { useEffect } from 'react'

const SELECTOR = [
  'h2', '.sp-intro > img', '.about-offers-card', '.service-card', '.gallery-img', '.service-img',
  '.contact-card-container', '.testimonial-card', '[data-fx]',
  '.sp-cards > li', '.sp-zone', '.sp-zone li', '.sp-gallery button', '.sv ol li', '.sv-two ul li',
].join(',')

// Fades elements in as they scroll into view, including ones added later by API data.
export default function useAutoReveal() {
  useEffect(() => {
    // Nothing is hidden for people who ask for less motion
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const io = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach((entry, i) => {
        entry.target.style.animationDelay = `${Math.min(i, 6) * 90}ms`
        entry.target.dataset.reveal = 'shown'
        io.unobserve(entry.target)
      })
    }, { threshold: 0.12, rootMargin: '100000px 0px 0px 0px' }) // anything already scrolled past counts too

    const watch = () => {
      document.querySelectorAll(SELECTOR).forEach((el) => {
        if (el.dataset.reveal) return
        el.dataset.reveal = 'hidden'
        io.observe(el)
      })
    }

    watch()
    const mo = new MutationObserver(watch)
    mo.observe(document.getElementById('root'), { childList: true, subtree: true })

    return () => {
      io.disconnect()
      mo.disconnect()
      document.querySelectorAll('[data-reveal="hidden"]').forEach((el) => delete el.dataset.reveal)
    }
  }, [])
}
