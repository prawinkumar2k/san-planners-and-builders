import React from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { SERVICES, anchor } from '../../content/services'
import { Heading } from './HomeSections'

const ServiceBlock = ({ heading = true }) => {
  const { t } = useTranslation()

  return (
    <section className='sp-wrap'>
      {heading && (
        <Heading eyebrow={t('home.servicesEyebrow')} title={t('home.servicesTitle')}>
          {t('home.servicesLead')}
        </Heading>
      )}
      <div className='card-grid sp-service-grid'>
        {SERVICES.map((service) => (
          <Link className='service-card sp-service-card' key={service.path} to={anchor(service.path)}>
            <img src={service.image} alt='' loading='lazy' width='900' height='600' />
            <span className='p-4 d-block'>
              <span className='service-card-title text-primary fw-bolder fs-3 d-block'>
                {t(`services.${service.path}.0`, { defaultValue: service.name })}
              </span>
              <span className='service-card-desc d-block fs-5'>
                {t(`services.${service.path}.1`, { defaultValue: service.summary })}
              </span>
              <span className='sp-more'>{t('home.readMore')} <i className='bi bi-arrow-right' aria-hidden='true'></i></span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}

export default ServiceBlock
