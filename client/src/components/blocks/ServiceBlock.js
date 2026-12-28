import React from 'react'
import { Link } from 'react-router-dom'
import { SERVICES, anchor } from '../../content/services'
import { Heading } from './HomeSections'

const ServiceBlock = ({ heading = true }) => (
  <section className='sp-wrap'>
    {heading && (
      <Heading eyebrow='What we offer' title='Our Services'>
        Approvals, design, structure, construction, estimation and land records, with one team.
      </Heading>
    )}
    <div className='card-grid sp-service-grid'>
      {SERVICES.map((service) => (
        <Link className='service-card sp-service-card' key={service.path} to={anchor(service.path)}>
          <img src={service.image} alt='' loading='lazy' width='900' height='600' />
          <span className='p-4 d-block'>
            <span className='service-card-title text-primary fw-bolder fs-3 d-block'>{service.name}</span>
            <span className='service-card-desc d-block fs-5'>{service.summary}</span>
            <span className='sp-more'>Read more <i className='bi bi-arrow-right' aria-hidden='true'></i></span>
          </span>
        </Link>
      ))}
    </div>
  </section>
)

export default ServiceBlock
