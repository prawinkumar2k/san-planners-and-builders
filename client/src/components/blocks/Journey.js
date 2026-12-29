import React, { useEffect, useState } from 'react'
import { Heading } from './HomeSections'
import Build3D from './Build3D'

const STEPS = [
  ['bi-chat-dots', 'Consultation', 'We listen to your ideas, plot details and what you want to build.'],
  ['bi-geo-alt', 'Site Visit and Feasibility Check', 'We visit your land, check the boundaries and see what can be built there.'],
  ['bi-shield-check', 'Documentation Verification and Validation', 'We check all your land papers carefully so there are no problems later.'],
  ['bi-file-earmark-check', 'Planning and Approvals', 'We draw clear Vastu plans and blueprints and help get government approval.'],
  ['bi-palette', 'Interior and Exterior Design', 'We design comfortable rooms inside and attractive 3D front views outside.'],
  ['bi-layers', 'Structural Design', 'We plan strong pillars, beams and foundations to keep your building safe.'],
  ['bi-calculator', 'Engineering and Cost Estimation', 'We work out material needs and give a clear cost plan before building.'],
  ['bi-key', 'Execution and Handover', 'We guide the site work, check quality and hand over your completed project.'],
]

const Journey = () => {
  const [step, setStep] = useState(STEPS.length - 1)
  const [playing, setPlaying] = useState(() => (
    typeof window !== 'undefined' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ))

  useEffect(() => {
    if (!playing) return
    const timer = setInterval(() => setStep((s) => (s + 1) % STEPS.length), 2400)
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
        <Heading eyebrow='How we work' title='From Concept to Completion'>The steps depend on the services you choose.</Heading>
      </div>

      <Build3D
        step={step}
        steps={STEPS}
        playing={playing}
        onSelect={selectStep}
        onTogglePlay={() => setPlaying((p) => !p)}
      />

      <ol className='journey-steps journey-steps-8'>
        {STEPS.map(([icon, title, text], i) => (
          <li
            key={title}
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
            <small>Step {i + 1}</small>
            <h3 className='fs-5 fw-bold'>{title}</h3>
            <p className='m-0'>{text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default Journey
