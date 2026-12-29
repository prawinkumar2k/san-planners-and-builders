import React from 'react'
import { useTranslation } from 'react-i18next'
import { SERVICES } from '../../content/services'
import { FIGURES } from '../../content/site'
import CountUp from '../fx/CountUp'

const SECTORS = [
  ['bi-house-door', 'Residential'],
  ['bi-building', 'Commercial'],
  ['bi-gear-wide-connected', 'Industrial'],
  ['bi-map', 'Land Development'],
  ['bi-bank', 'Institutions'],
]

export const Heading = ({ eyebrow, title, children }) => (
  <header className='sp-head'>
    <p className='sp-eyebrow'>{eyebrow}</p>
    <h2>{title}</h2>
    {children && <p className='sp-lead'>{children}</p>}
  </header>
)

export const Highlights = () => {
  const { t } = useTranslation()
  const items = [
    [SERVICES.length, '', t('home.hlServices')],
    [SECTORS.length, '', t('home.hlSectors')],
    [FIGURES.projects, '+', t('home.hlProjects')],
  ]

  return (
    <ul className='sp-highlights' aria-label='Company highlights'>
      {items.map(([target, suffix, label]) => (
        <li key={label} data-fx=''>
          <strong><CountUp target={target} suffix={suffix} /></strong>
          <span>{label}</span>
        </li>
      ))}
    </ul>
  )
}

export const Sectors = () => {
  const { t } = useTranslation()

  return (
    <section className='sp-wrap'>
      <Heading eyebrow={t('home.sectorsEyebrow')} title={t('home.sectorsTitle')} />
      <ul className='sp-cards sp-sectors'>
        {SECTORS.map(([icon, key]) => (
          <li key={key} data-fx=''>
            <i className={`bi ${icon} sp-card-icon`} aria-hidden='true'></i>
            <h3>{t(`sectors.${key}.0`)}</h3>
            <p>{t(`sectors.${key}.1`)}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

export const WhySan = () => {
  const { t } = useTranslation()

  return (
    <section className='sp-band'>
      <div className='sp-wrap'>
        <Heading eyebrow={t('home.whyEyebrow')} title={t('home.whyTitle')} />
        <ul className='sp-cards'>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <li key={i} data-fx=''>
              <h3>{t(`reasons.${i}.0`)}</h3>
              <p>{t(`reasons.${i}.1`)}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
