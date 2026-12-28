import React from 'react'
import { Link } from 'react-router-dom'
import { SERVICES, anchor } from '../../content/services'

const ServiceBlock = ({ heading = true }) => (
  <div className='pt-5'>
    {heading && <h2 className='fs-1 text-center text-primary my-3 fw-bolder'>Our Services</h2>}
    <p className='text-center fs-5 col-11 col-md-10 col-lg-9 col-xl-8 mx-auto'>Approvals, design, structure, construction, estimation and land records, with one team.</p>
    <div className='my-3 p-2 card-grid'>
      {SERVICES.map((service) => (
        <Link className='service-card sp-service-card m-3' key={service.path} to={anchor(service.path)}>
          <img src={service.image} alt='' loading='lazy' width='900' height='600' />
          <span className='p-4 d-block'>
            <span className='service-card-title text-primary fw-bolder fs-3 d-block'>{service.name}</span>
            <span className='service-card-desc d-block fs-5'>{service.summary}</span>
            <span className='sp-more'>Read more <i className='bi bi-arrow-right' aria-hidden='true'></i></span>
          </span>
        </Link>
      ))}
    </div>
  </div>
)

export default ServiceBlock
