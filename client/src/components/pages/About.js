import React, { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import OverviewImg from '../../assets/optimized/about.jpg'
import TeamMembers from '../blocks/Team'
import { Heading } from '../blocks/HomeSections'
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
      <svg className='ab-lines' viewBox='0 0 1200 500' preserveAspectRatio='xMidYMid slice' aria-hidden='true'>
        <path pathLength='1' d='M60 440H340V240L200 150L60 240ZM110 440V330H180V440M230 300H300V360H230Z' />
        <path pathLength='1' d='M860 440V120H1140V440ZM900 160H970V220H900ZM1030 160H1100V220H1030ZM900 270H970V330H900ZM1030 270H1100V330H1030ZM830 440H1170' />
      </svg>
      <div className='page-hero-text'>
        <p>About SAN Planners & Designers</p>
        <h1>Engineering Ideas Into Reality.</h1>
        <em>We bring planning, architectural design, structural engineering and development support together to turn project requirements into practical, functional and well-planned spaces.</em>
        <span className='ab-place'><i className='bi bi-geo-alt-fill' aria-hidden='true'></i> Perundurai, Erode, Tamil Nadu</span>
        <div className='ab-actions'>
          <Link className='btn btn-info rounded-pill px-4' to='/services'>See our services</Link>
          <Link className='btn btn-outline-light rounded-pill px-4' to='/about#team'>Meet our team</Link>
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

    <div id='team' className='ab-anchor'><TeamMembers /></div>

    <section className='sp-wrap text-center'>
      <Heading eyebrow='Quality and responsibility' title='Thoughtful design. Responsible engineering.' />
      <p className='ab-narrow'>We start by understanding what your project needs, coordinate the relevant technical information and follow suitable design and documentation procedures.</p>
      <p className='ab-narrow'>Function, technical considerations and applicable regulations are considered throughout planning and development.</p>
    </section>

  </>
)

export default About
