import React, { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import OverviewImg from '../../assets/optimized/about.jpg'
import { Heading } from '../blocks/HomeSections'
import { Founder, Companies } from '../blocks/Group'
import { mediaUrl } from '../../api'
import { OVERVIEW, STORY, MILESTONES, PURPOSE, VALUES } from '../../content/about'
import '../../css/about.css'

const Icon = ({ name }) => <i className={`bi ${name} sp-card-icon`} aria-hidden='true'></i>

const Hero = () => {
  const ref = useRef(null)
  useEffect(() => {
    const parallax = () => ref.current?.style.setProperty('--scroll', `${window.scrollY}px`)
    window.addEventListener('scroll', parallax, { passive: true })
    return () => window.removeEventListener('scroll', parallax)
  }, [])

  return (
    <header className='page-hero ab-hero' ref={ref}>
      <div className='page-hero-photo'><img src={mediaUrl('/media/web/exterior/Img2.jpg')} alt='' width='1280' height='720' /></div>
      <div className='page-hero-text'>
        <p>About SAN Planners & Building Designs</p>
        <h1>Turning Your Ideas Into Reality.</h1>
        <em>We bring planning, design, approvals and building support together to make your dream home or project simple and well planned.</em>
        <span className='ab-place'><i className='bi bi-geo-alt-fill' aria-hidden='true'></i> Perundurai, Erode, Tamil Nadu</span>
        <div className='ab-actions'>
          <Link className='btn btn-info rounded-pill px-4' to='/services'>See our services</Link>
        </div>
      </div>
    </header>
  )
}

const About = () => (
  <>
    <Hero />

    <section className='sp-wrap ab-grid-bg'>
      <div className='sp-intro'>
        <img src={OverviewImg} alt='SAN 3D exterior design of a multi-storey building' width='900' height='600' />
        <div>
          <p className='sp-eyebrow'>Company overview</p>
          <h2>Built on planning. Driven by engineering.</h2>
          {OVERVIEW.map((text) => <p key={text}>{text}</p>)}
        </div>
      </div>
    </section>

    <Founder />
    <Companies />

    <section className='sp-band'>
      <div className='sp-wrap'>
        <Heading eyebrow='Our story' title='A journey built around better planning.' />
        {STORY.map((text) => <p key={text} className='ab-narrow'>{text}</p>)}
        <ul className='ab-timeline'>
          {MILESTONES.map(([icon, title, text]) => (
            <li key={title} data-fx=''><span className='ab-dot'><i className={`bi ${icon}`} aria-hidden='true'></i></span><h3>{title}</h3><p>{text}</p></li>
          ))}
        </ul>
      </div>
    </section>

    <section className='sp-wrap'>
      <Heading eyebrow='What guides us' title='Vision, mission and purpose' />
      <ul className='sp-cards ab-purpose'>
        {PURPOSE.map(([icon, title, text]) => <li key={title} data-fx=''><Icon name={icon} /><h3>{title}</h3><p>{text}</p></li>)}
      </ul>
      <Heading eyebrow='How we behave' title='Our core values' />
      <ul className='sp-cards'>
        {VALUES.map(([icon, title, text]) => <li key={title} data-fx=''><Icon name={icon} /><h3>{title}</h3><p>{text}</p></li>)}
      </ul>
    </section>

    <section className='sp-wrap text-center'>
      <Heading eyebrow='Quality and Care' title='Thoughtful Design. Safe Construction.' />
      <p className='ab-narrow'>We start by listening to what you need, checking your plot and papers carefully, and drawing clear plans that follow local rules.</p>
      <p className='ab-narrow'>Comfort, safety and budget are kept in mind at every single step.</p>
    </section>
  </>
)

export default About
