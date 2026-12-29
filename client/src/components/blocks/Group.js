import React from 'react'
import { useTranslation } from 'react-i18next'
import photo from '../../assets/optimized/group/founder.jpg'
import { FOUNDER, HIGHLIGHTS, CAREER, COMPANIES } from '../../content/group'
import { GROUP_TA } from '../../locales/taAbout'
import { Heading } from './HomeSections'

export const Founder = () => {
  const { t, i18n } = useTranslation()
  const isTa = i18n.language === 'ta'
  const founder = isTa ? GROUP_TA.FOUNDER : FOUNDER
  const highlights = isTa ? GROUP_TA.HIGHLIGHTS : HIGHLIGHTS
  const career = isTa
    ? CAREER.map((item, i) => [GROUP_TA.CAREER[i][0], GROUP_TA.CAREER[i][1], GROUP_TA.CAREER[i][2], item[3]])
    : CAREER

  return (
    <section className='gp-founder' id='founder'>
      <div className='sp-wrap'>
        <Heading eyebrow={t('about.founderEyebrow')} title={t('about.founderTitle')} />
        <div className='gp-profile'>
          <img className='gp-photo' src={photo} alt={`${founder.name}, ${founder.title}`} width='640' height='853' loading='lazy' />
          <div>
            <h3 className='gp-name'>{founder.name}</h3>
            <p className='gp-title'>{t('about.founderRole')}</p>
            <blockquote>{founder.quote}</blockquote>
            <p>{founder.about}</p>
            <ul className='gp-figures'>
              {highlights.map(([figure, label]) => <li key={label}><strong>{figure}</strong><span>{label}</span></li>)}
            </ul>
          </div>
        </div>
        <h3 className='gp-sub'>{t('about.careerTitle')}</h3>
        <ol className='gp-career'>
          {career.map(([company, role, period, logo]) => (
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
  const { t, i18n } = useTranslation()
  const isTa = i18n.language === 'ta'
  const companies = isTa ? GROUP_TA.COMPANIES : COMPANIES

  return (
    <section className='sp-wrap' id='group'>
      <Heading eyebrow={t('about.groupEyebrow')} title={t('about.groupTitle')} />
      <ul className='gp-companies'>
        {companies.map((company) => (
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
