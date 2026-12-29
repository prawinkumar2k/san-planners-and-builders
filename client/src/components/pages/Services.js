import React from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { whatsappLink } from '../blocks/whatsapp'
import DocumentChecklist from '../blocks/DocumentChecklist'
import { SERVICES, anchor } from '../../content/services'
import { DETAILS } from '../../content/serviceDetails'
import { TIPS } from '../../content/serviceTips'
import { SEARCH } from '../../content/serviceSearch'

const Questions = ({ items }) => items.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)

const Service = ({ service }) => {
  const { t } = useTranslation()
  const id = service.path.slice(1)
  const detail = DETAILS[service.path]
  const { tips } = TIPS[service.path]
  const search = SEARCH[service.path]
  const label = t(`services.${service.path}.0`, { defaultValue: service.name })
  return (
    <section className='sv' id={id} aria-labelledby={`${id}-title`}>
      <div className='sp-wrap'>
        <h2 id={`${id}-title`}>{label}</h2>
        <div className='sp-intro'>
          <img src={service.image} alt='' loading='lazy' width='900' height='600' />
          <div>
            <p className='sp-lead'>{service.intro}</p>
            {detail.about.map((text) => <p key={text}>{text}</p>)}
            <p><strong>{t('servicesPage.helps')}</strong> {service.benefit}</p>
            <div className='d-flex flex-wrap gap-3'>
              <Link className='btn btn-primary rounded-pill px-4' to={`/contact?service=${encodeURIComponent(service.enquiry)}`}>{t('servicesPage.enquire')}</Link>
              <a className='btn btn-success rounded-pill px-4' href={whatsappLink(service.name)} target='_blank' rel='noreferrer'><i className='bi bi-whatsapp' aria-hidden='true'></i> {t('servicesPage.whatsapp')}</a>
            </div>
          </div>
        </div>

        <h3>{t('servicesPage.whatWeDo')}</h3>
        <ul className='sp-cards'>
          {service.subServices.map(([title, text]) => <li key={title}><h4>{title}</h4><p>{text}</p></li>)}
        </ul>

        <p>{search.also}</p>

        <div className='sv-two'>
          <div>
            <h3>{t('servicesPage.when')}</h3>
            <ul>{detail.when.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
          <div>
            <h3>{t('servicesPage.how')}</h3>
            <ol>{service.steps.map((step) => <li key={step}>{step}</li>)}</ol>
          </div>
          <div>
            <h3>{t('servicesPage.ready')}</h3>
            <DocumentChecklist service={service.name} documents={service.documents} />
          </div>
        </div>

        <h3>{t('servicesPage.tips')}</h3>
        <ul>{tips.map((tip) => <li key={tip}>{tip}</li>)}</ul>

        <div className='sp-faq sv-faq'>
          <h3>{t('servicesPage.faqs')}</h3>
          <Questions items={[...detail.faqs, ...search.faqs]} />
        </div>
        <p className='text-end mt-3 mb-0'><Link to='/services#all-services'>{t('servicesPage.back')} <i className='bi bi-arrow-up' aria-hidden='true'></i></Link></p>
      </div>
    </section>
  )
}

const Services = () => {
  const { t } = useTranslation()

  return (
  <>
    <div className='sp-wrap text-center' id='all-services'>
      <p className='sp-lead text-center'>{t('servicesPage.lead')}</p>
      <p>{t('servicesPage.areas')}</p>
      <nav className='sp-chips' aria-label='Jump to a service'>
        {SERVICES.map((service) => (
          <Link key={service.path} to={anchor(service.path)}>
            {t(`services.${service.path}.0`, { defaultValue: service.name })}
          </Link>
        ))}
      </nav>
    </div>
    {SERVICES.map((service) => <Service key={service.path} service={service} />)}
  </>
  )
}

export default Services
