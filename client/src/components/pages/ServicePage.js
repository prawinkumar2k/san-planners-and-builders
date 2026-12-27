import React from 'react'
import { Link } from 'react-router-dom'
import { whatsappLink } from '../blocks/whatsapp'

const ServicePage = ({ service }) => (
  <article className='sp-wrap'>
    <div className='sp-intro'>
      <img src={service.image} alt={`${service.name} at SAN Planners`} width='900' height='600' />
      <div>
        <p className='sp-lead'>{service.intro}</p>
        <p><strong>How it helps you:</strong> {service.benefit}</p>
        <div className='d-flex flex-wrap gap-3'>
          <Link className='btn btn-primary rounded-pill px-4' to={`/contact?service=${encodeURIComponent(service.enquiry)}`}>Send an enquiry</Link>
          <a className='btn btn-success rounded-pill px-4' href={whatsappLink(service.name)} target='_blank' rel='noreferrer'><i className='bi bi-whatsapp' aria-hidden='true'></i> WhatsApp us</a>
        </div>
      </div>
    </div>

    <section>
      <h2>What we do</h2>
      <ul className='sp-cards'>
        {service.subServices.map(([title, text, path]) => (
          <li key={title} data-fx=''>
            <h3>{title}</h3>
            <p>{text}</p>
            {path && <Link to={path}>View {title}</Link>}
          </li>
        ))}
      </ul>
    </section>

    <section>
      <h2>How it works</h2>
      <ol className='service-steps'>
        {service.steps.map((step) => <li key={step} data-fx=''>{step}</li>)}
      </ol>
    </section>

    <section className='service-docs' data-fx=''>
      <h2>Keep these ready</h2>
      <ul>
        {service.documents.map((doc) => <li key={doc}><i className='bi bi-check-circle-fill' aria-hidden='true'></i> {doc}</li>)}
      </ul>
      <small>This is a typical list. We confirm the exact one after seeing your plot details.</small>
    </section>

    <p className='text-center mt-4'><Link to='/services'>All services</Link> · <Link to='/projects'>See our projects</Link></p>
  </article>
)

export default ServicePage
