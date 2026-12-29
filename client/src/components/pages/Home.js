import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import ServiceBlock from '../blocks/ServiceBlock'
import Testimonials from '../blocks/TestimonialsSliders'
import Journey from '../blocks/Journey'
import Showreel from '../blocks/Showreel'
import Marquee from '../blocks/Marquee'
import HeroBackdrop from '../blocks/HeroBackdrop'
import VideoSection from '../blocks/VideoSection'
import { Highlights, Sectors, WhySan } from '../blocks/HomeSections'
import '../../css/Test.css'

const Home = () => {
  const navPage = useNavigate()
  const { t } = useTranslation()

  return (
    <div>
      <section className='hero'>
        <HeroBackdrop />
        <div className='container'>
          <div className='hero-text'>
            <p className='fs-5 fw-bold'><em>{t('home.heroEyebrow')}</em></p>
            <h1 className='sp-hero-title'>{t('home.heroTitleStart')}<span>{t('home.heroTitleHighlight')}</span></h1>
            <p className='sp-hero-sub'>{t('home.heroSub')}</p>
            <p className='fs-5 my-4'>{t('home.heroDesc')}</p>
            <div className='d-flex flex-wrap gap-4 align-items-center'>
              <button className='landing-btn fs-4 px-4 py-2 rounded-pill fx-pulse' onClick={() => navPage('/projects')}>{t('home.heroCta1')}</button>
              <button className='btn btn-outline-light rounded-pill fs-5 px-4' onClick={() => navPage('/contact')}>{t('home.heroCta2')}</button>
            </div>
          </div>
          <Showreel />
        </div>
      </section>
      <Marquee />
      <Highlights />
      <ServiceBlock />
      <Sectors />
      <WhySan />
      <Journey />
      <VideoSection />
      <Testimonials />
    </div>
  )
}

export default Home
