import React, { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Heading } from './HomeSections'
import Build3D from './Build3D'

const STEP_ICONS = [
  'bi-chat-dots',
  'bi-geo-alt',
  'bi-shield-check',
  'bi-file-earmark-check',
  'bi-palette',
  'bi-layers',
  'bi-calculator',
  'bi-key',
]

const Journey = () => {
  const { t } = useTranslation()
  const steps = STEP_ICONS.map((icon, i) => [icon, t(`journey.${i}.0`), t(`journey.${i}.1`)])

  const [step, setStep] = useState(steps.length - 1)
  const [playing, setPlaying] = useState(() => (
    typeof window !== 'undefined' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ))

  useEffect(() => {
    if (!playing) return
    const timer = setInterval(() => setStep((s) => (s + 1) % STEP_ICONS.length), 2400)
    return () => clearInterval(timer)
  }, [playing])

  useEffect(() => {
    if (playing) setStep(0)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const selectStep = (i) => {
    setStep(i)
    setPlaying(false)
  }

  return (
    <section className='journey'>
      <div className='sp-wrap py-0'>
        <Heading eyebrow={t('home.journeyEyebrow')} title={t('home.journeyTitle')}>{t('home.journeyLead')}</Heading>
      </div>

      <Build3D
        step={step}
        steps={steps}
        playing={playing}
        onSelect={selectStep}
        onTogglePlay={() => setPlaying((p) => !p)}
      />

      <ol className='journey-steps journey-steps-8'>
        {steps.map(([icon, title, text], i) => (
          <li
            key={i}
            data-fx=''
            role='button'
            tabIndex={0}
            className={`journey-step-card ${step === i ? 'is-active' : step > i ? 'is-done' : ''}`}
            onClick={() => selectStep(i)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                selectStep(i)
              }
            }}
            aria-current={step === i ? 'step' : undefined}
          >
            <span className='journey-icon'><i className={`bi ${icon}`}></i></span>
            <small>{t('home.stepLabel')} {i + 1}</small>
            <h3 className='fs-5 fw-bold'>{title}</h3>
            <p className='m-0'>{text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default Journey
