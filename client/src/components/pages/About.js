import React from 'react'
import { Link } from 'react-router-dom'
import LogoImg from '../../assets/optimized/about.jpg'
import { SERVICES } from '../../content/services'
import TeamMembers from '../blocks/Team'
import TestimonialsSliders from '../blocks/TestimonialsSliders'

const REASONS = [
  ['Services under one roof', 'Approvals, design, structure, construction and land documents.'],
  ['Client focused', 'We listen first, then design.'],
  ['Modern methods', 'Current design tools and working methods.'],
]

const About = () => (
  <>
    <div className='sp-wrap'>
      <div className='sp-intro'>
        <img src={LogoImg} alt='SAN Planners team at work' />
        <div>
          <h2>Who we are</h2>
          <p className='sp-lead'>SAN Planners & Designers provides architectural planning, structural design and civil engineering services. We work with individuals and businesses, and shape each service around the needs of the project.</p>
          <Link className='btn btn-primary rounded-pill px-4' to='/contact'>Contact us</Link>
        </div>
      </div>

      <section>
        <h2>Our history</h2>
        <p className='sp-lead'>SAN was founded to simplify the architectural and construction process. Over the years, the team has brought together skills from different disciplines, so clients can get planning and design support in one place.</p>
      </section>

      <section>
        <h2>Why choose SAN</h2>
        <ul className='sp-cards'>
          {REASONS.map(([title, text]) => <li key={title} data-fx=''><h3>{title}</h3><p>{text}</p></li>)}
        </ul>
      </section>

      <section>
        <h2>What we offer</h2>
        <ul className='sp-cards'>
          {SERVICES.map((service) => (
            <li key={service.path} data-fx=''>
              <h3><Link to={service.path}>{service.name}</Link></h3>
              <p>{service.summary}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
    <TeamMembers />
    <section className='sp-wrap'>
      <h2>What our clients say</h2>
    </section>
    <TestimonialsSliders />
  </>
)

export default About
