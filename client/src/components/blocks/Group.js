import React from 'react'
import photo from '../../assets/optimized/group/founder.jpg'
import { FOUNDER, HIGHLIGHTS, CAREER, COMPANIES } from '../../content/group'
import { Heading } from './HomeSections'

export const Founder = () => (
  <section className='gp-founder' id='founder'>
    <div className='sp-wrap'>
      <Heading eyebrow='Our founder' title='The person behind SAN' />
      <div className='gp-profile'>
        <img className='gp-photo' src={photo} alt={`${FOUNDER.name}, ${FOUNDER.title}`} width='640' height='853' loading='lazy' />
        <div>
          <h3 className='gp-name'>{FOUNDER.name}</h3>
          <p className='gp-title'>{FOUNDER.title}</p>
          <blockquote>{FOUNDER.quote}</blockquote>
          <p>{FOUNDER.about}</p>
          <ul className='gp-figures'>
            {HIGHLIGHTS.map(([figure, label]) => <li key={label}><strong>{figure}</strong><span>{label}</span></li>)}
          </ul>
        </div>
      </div>
      <h3 className='gp-sub'>Career journey</h3>
      <ol className='gp-career'>
        {CAREER.map(([company, role, period, logo]) => (
          <li key={company} data-fx=''>
            <span className='gp-logo'>{logo ? <img src={logo} alt='' loading='lazy' /> : <i className='bi bi-buildings' aria-hidden='true'></i>}</span>
            <span><strong>{company}</strong><span>{role}</span><small>{period}</small></span>
          </li>
        ))}
      </ol>
    </div>
  </section>
)

export const Companies = () => (
  <section className='sp-wrap' id='group'>
    <Heading eyebrow='SAN Group' title='Our group companies' />
    <ul className='gp-companies'>
      {COMPANIES.map((company) => (
        <li key={company.name} className={company.featured ? 'gp-featured' : undefined} data-fx=''>
          <img src={company.logo} alt='' loading='lazy' />
          <h3>{company.name}</h3>
          <p className='gp-since'>Since {company.since}{company.badge && <span>{company.badge}</span>}</p>
          <p>{company.text}</p>
          <ul>{company.services.map((service) => <li key={service}>{service}</li>)}</ul>
        </li>
      ))}
    </ul>
  </section>
)
