import React from 'react'
import { Link } from 'react-router-dom'
import { whatsappLink } from '../blocks/whatsapp'
import DocumentChecklist from '../blocks/DocumentChecklist'
import { SERVICES, DESIGN_PAGES, anchor } from '../../content/services'
import { DETAILS } from '../../content/serviceDetails'
import { TIPS } from '../../content/serviceTips'
import { SEARCH } from '../../content/serviceSearch'

const Questions = ({ items }) => items.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)

// Galleries that show the work behind a service
const WORK = {
  '/blueprint-approvals': [['/projects#blueprint', 'building plan drawings']],
  '/design': [['/projects#exterior', 'exterior designs'], ['/projects#interior', 'interior designs'], ['/projects#2d', '2D floor plans']],
}
const RELATED = {
  '/blueprint-approvals': ['/design', '/structural-design', '/documentation'],
  '/dtcp-layout': ['/fmb', '/documentation', '/blueprint-approvals'],
  '/design': ['/blueprint-approvals', '/structural-design', '/estimation'],
  '/structural-design': ['/design', '/construction', '/estimation'],
  '/construction': ['/structural-design', '/estimation', '/design'],
  '/estimation': ['/design', '/construction', '/blueprint-approvals'],
  '/documentation': ['/fmb', '/dtcp-layout', '/blueprint-approvals'],
  '/fmb': ['/documentation', '/dtcp-layout', '/blueprint-approvals'],
}
const list = (links) => links.map(([to, label], i) => <React.Fragment key={to}>{i > 0 && ', '}<Link to={to}>{label}</Link></React.Fragment>)

const Service = ({ service }) => {
  const id = service.path.slice(1)
  const detail = DETAILS[service.path]
  const { tips } = TIPS[service.path]
  const search = SEARCH[service.path]
  return (
    <section className='sv' id={id} aria-labelledby={`${id}-title`}>
      <div className='sp-wrap'>
        <h2 id={`${id}-title`}>{service.name}</h2>
        <div className='sp-intro'>
          <img src={service.image} alt='' loading='lazy' width='900' height='600' />
          <div>
            <p className='sp-lead'>{service.intro}</p>
            {detail.about.map((text) => <p key={text}>{text}</p>)}
            <p><strong>How it helps you:</strong> {service.benefit}</p>
            <div className='d-flex flex-wrap gap-3'>
              <Link className='btn btn-primary rounded-pill px-4' to={`/contact?service=${encodeURIComponent(service.enquiry)}`}>Send an enquiry</Link>
              <a className='btn btn-success rounded-pill px-4' href={whatsappLink(service.name)} target='_blank' rel='noreferrer'><i className='bi bi-whatsapp' aria-hidden='true'></i> WhatsApp us</a>
            </div>
          </div>
        </div>

        <h3>What we do</h3>
        <ul className='sp-cards'>
          {service.subServices.map(([title, text]) => <li key={title}><h4>{title}</h4><p>{text}</p></li>)}
        </ul>

        <p>{search.also}</p>

        {service.path === '/design' && DESIGN_PAGES.map((page) => (
          <div className='sv-design' id={page.path.slice(1)} key={page.path}>
            <h3>{page.name}</h3>
            <p>{page.intro} {DETAILS[page.path].about.join(' ')}</p>
            <ul className='sp-cards'>
              {page.subServices.map(([title, text]) => <li key={title}><h4>{title}</h4><p>{text}</p></li>)}
            </ul>
          </div>
        ))}

        <div className='sv-two'>
          <div>
            <h3>When you need it</h3>
            <ul>{detail.when.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
          <div>
            <h3>How it works</h3>
            <ol>{service.steps.map((step) => <li key={step}>{step}</li>)}</ol>
          </div>
          <div>
            <h3>Keep these ready</h3>
            <DocumentChecklist service={service.name} documents={service.documents} />
          </div>
        </div>

        <h3>Good to know</h3>
        <ul>{tips.map((tip) => <li key={tip}>{tip}</li>)}</ul>

        <div className='sp-faq sv-faq'>
          <h3>Common questions</h3>
          <Questions items={[...detail.faqs, ...search.faqs]} />
        </div>
        <p className='mt-3 mb-1'>Related services: {list(RELATED[service.path].map((path) => [anchor(path), SERVICES.find((s) => s.path === path).name]))}. <Link to='/service-zones'>Areas we serve</Link>.</p>
        {WORK[service.path] && <p className='mb-1'>See our work: {list(WORK[service.path])}.</p>}
        <p className='text-end m-0'><Link to='/services#all-services'>Back to the list <i className='bi bi-arrow-up' aria-hidden='true'></i></Link></p>
      </div>
    </section>
  )
}

const Services = () => (
  <>
    <div className='sp-wrap text-center' id='all-services'>
      <p className='sp-lead text-center'>Approvals, design, structure, construction, estimation and land records, with one team. Choose a service to jump to it.</p>
      <p>We take up work in Perundurai, Erode, Chennimalai, Gobichettipalayam, Bhavani, Sathyamangalam, Anthiyur, Tiruppur, Uthukuli, Coimbatore, Salem and Namakkal. If you searched for any of these services near me, ask us about cost and fees for your plot.</p>
      <nav className='sp-chips' aria-label='Jump to a service'>
        {SERVICES.map((service) => <Link key={service.path} to={anchor(service.path)}>{service.name}</Link>)}
      </nav>
    </div>
    {SERVICES.map((service) => <Service key={service.path} service={service} />)}
  </>
)

export default Services
