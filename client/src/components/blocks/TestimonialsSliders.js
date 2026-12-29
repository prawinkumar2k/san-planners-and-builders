import React, { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import useApi from '../../hooks/useApi'
import { UI_TA } from '../../locales/taMisc'
import { UI_EN } from '../../locales/uiEn'

const Testimonials = () => {
  const { i18n } = useTranslation()
  const isTa = i18n.language === 'ta'
  const ui = isTa ? UI_TA : UI_EN
  const { data } = useApi('/api/testimonials')
  const slider = useRef(null)
  if (!data?.length) return null

  const play = (state) => () => { slider.current.style.animationPlayState = state }
  const best = data.slice(0, 6)
  const slides = [...best, ...best]

  return (
    <section className='mt-5 pb-4'>
      <h2 className='fs-1 text-center text-primary my-3 fw-bolder'>{ui.testimonialsHeading}</h2>
      <div className='slider-container'>
        <div className='sliders' ref={slider} onTouchStart={play('paused')} onTouchCancel={play('running')} onTouchEnd={play('running')} onMouseOver={play('paused')} onMouseOut={play('running')}>
          {slides.map((review, i) => (
            <div className='testimonials-card' key={i} aria-hidden={i >= best.length ? true : undefined}>
              <div className='testimonials-img-container d-flex justify-content-center align-items-center'>
                <span className='testimonials-img sp-initials my-3' aria-hidden='true'>{review.name.replace(/^(Mr|Mrs|Ms)\.?\s*/, '').charAt(0)}</span>
              </div>
              <div className='text-center'>
                <h3 className='text-primary my-2 fs-4'>{review.name}</h3>
                <p className='fw-bold my-2'>{review.project}</p>
              </div>
              <p className='m-0'><i className='bi bi-quote' aria-hidden='true'></i>{review.message}<i className='bi bi-quote quote-icon-end' aria-hidden='true'></i></p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
