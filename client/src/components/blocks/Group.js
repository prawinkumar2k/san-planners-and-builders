import React from 'react'
import { useTranslation } from 'react-i18next'
import photo from '../../assets/optimized/group/founder.jpg'
import { FOUNDER, HIGHLIGHTS, CAREER, COMPANIES } from '../../content/group'
import { Heading } from './HomeSections'

export const Founder = () => {
  const { t } = useTranslation()

  return (
  <section className='gp-founder' id='founder'>
    <div className='sp-wrap'>
      <Heading eyebrow={t('about.founderEyebrow')} title={t('about.founderTitle')} />
      <div className='gp-profile'>
        <img className='gp-photo' src={photo} alt={`${FOUNDER.name}, ${FOUNDER.title}`} width='640' height='853' loading='lazy' />
        <div>
          <h3 className='gp-name'>{FOUNDER.name}</h3>
          <p className='gp-title'>{t('about.founderRole')}</p>
          <blockquote>{FOUNDER.quote}</blockquote>
          <p>{FOUNDER.about}</p>
          <ul className='gp-figures'>
            {HIGHLIGHTS.map(([figure, label]) => <li key={label}><strong>{figure}</strong><span>{label}</span></li>)}
          </ul>
        </div>
      </div>
      <h3 className='gp-sub'>{t('about.careerTitle')}</h3>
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
}

export const Companies = () => {
  const { t } = useTranslation()

  return (
  <section className='sp-wrap' id='group'>
    <Heading eyebrow={t('about.groupEyebrow')} title={t('about.groupTitle')} />
    <ul className='gp-companies'>
      {COMPANIES.map((company) => (
        <li key={company.name} className={company.featured ? 'gp-featured' : undefined} data-fx=''>
          <h3>{company.name}</h3>
          <p className='gp-since'>{t('about.since')} {company.since}{company.badge && <span>{company.badge}</span>}</p>
          <p>{company.text}</p>
          <ul>{company.services.map((service) => <li key={service}>{service}</li>)}</ul>
        </li>
      ))}
    </ul>
  </section>
  )
}
