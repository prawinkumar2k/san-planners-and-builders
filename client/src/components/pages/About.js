import React, { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Heading } from '../blocks/HomeSections'
import { Founder, Companies } from '../blocks/Group'
import { mediaUrl } from '../../api'
import { STORY, MILESTONES, PURPOSE, VALUES } from '../../content/about'
import { ABOUT_TA } from '../../locales/taAbout'
import { UI_TA } from '../../locales/taMisc'
import { UI_EN } from '../../locales/uiEn'
import { PHOTOS } from '../../content/images'
import '../../css/about.css'

const Icon = ({ name }) => <i className={`bi ${name} sp-card-icon`} aria-hidden='true'></i>

const Hero = () => {
  const ref = useRef(null)
  const { t, i18n } = useTranslation()
  useEffect(() => {
    const parallax = () => ref.current?.style.setProperty('--scroll', `${window.scrollY}px`)
    window.addEventListener('scroll', parallax, { passive: true })
    return () => window.removeEventListener('scroll', parallax)
  }, [])

  return (
    <header className='page-hero ab-hero' ref={ref}>
      <div className='page-hero-photo'><img src={mediaUrl(PHOTOS.aboutTop)} alt='' width='1280' height='720' /></div>
      <div className='page-hero-text'>
        <p>{t('about.eyebrow')}</p>
        <h1>{t('about.title')}</h1>
        <em>{t('about.subtitle')}</em>
        <span className='ab-place'><i className='bi bi-geo-alt-fill' aria-hidden='true'></i> {(i18n.language === 'ta' ? UI_TA : UI_EN).place}</span>
        <div className='ab-actions'>
          <Link className='btn btn-info rounded-pill px-4' to='/services'>{t('about.cta')}</Link>
        </div>
      </div>
    </header>
  )
}

const About = () => {
  const { t, i18n } = useTranslation()
  const isTa = i18n.language === 'ta'
  const story = isTa ? ABOUT_TA.STORY : STORY
  const milestones = isTa ? ABOUT_TA.MILESTONES : MILESTONES
  const purpose = isTa ? ABOUT_TA.PURPOSE : PURPOSE
  const values = isTa ? ABOUT_TA.VALUES : VALUES

  return (
  <>
    <Hero />

    <section className='sp-wrap ab-grid-bg'>
      <div className='sp-intro'>
        <img src={PHOTOS.aboutIntro} alt='SAN Planners & Building Designs 3D exterior design of a multi-storey building' width='900' height='600' />
        <div>
          <p className='sp-eyebrow'>{t('about.overviewEyebrow')}</p>
          <h2>{t('about.overviewTitle')}</h2>
          <p>{t('about.overview0')}</p>
          <p>{t('about.overview1')}</p>
        </div>
      </div>
    </section>

    <Founder />
    <Companies />

    <section className='sp-band'>
      <div className='sp-wrap'>
        <Heading eyebrow={t('about.storyEyebrow')} title={t('about.storyTitle')} />
        {story.map((text) => <p key={text} className='ab-narrow'>{text}</p>)}
        <ul className='ab-timeline'>
          {milestones.map(([icon, title, text]) => (
            <li key={title} data-fx=''><span className='ab-dot'><i className={`bi ${icon}`} aria-hidden='true'></i></span><h3>{title}</h3><p>{text}</p></li>
          ))}
        </ul>
      </div>
    </section>

    <section className='sp-wrap'>
      <Heading eyebrow={t('about.purposeEyebrow')} title={t('about.purposeTitle')} />
      <ul className='sp-cards ab-purpose'>
        {purpose.map(([icon, title, text]) => <li key={title} data-fx=''><Icon name={icon} /><h3>{title}</h3><p>{text}</p></li>)}
      </ul>
      <Heading eyebrow={t('about.valuesEyebrow')} title={t('about.valuesTitle')} />
      <ul className='sp-cards'>
        {values.map(([icon, title, text]) => <li key={title} data-fx=''><Icon name={icon} /><h3>{title}</h3><p>{text}</p></li>)}
      </ul>
    </section>

    <section className='sp-wrap text-center'>
      <Heading eyebrow={t('about.careEyebrow')} title={t('about.careTitle')} />
      <p className='ab-narrow'>{t('about.care0')}</p>
      <p className='ab-narrow'>{t('about.care1')}</p>
    </section>
  </>
  )
}

export default About
