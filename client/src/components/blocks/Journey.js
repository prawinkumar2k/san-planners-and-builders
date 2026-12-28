import React from 'react'
import { Heading } from './HomeSections'

const STEPS = [
  ['bi-chat-dots', 'Consultation', 'We understand your objectives, property details and project requirements.'],
  ['bi-search', 'Site and feasibility', 'We review site information and the development points that matter.'],
  ['bi-rulers', 'Planning and concept', 'We prepare design concepts and planning solutions for your project.'],
  ['bi-file-earmark-check', 'Documentation and approval', 'We prepare the drawings and supporting documents and assist with approvals.'],
  ['bi-calculator', 'Engineering and cost', 'Structural design, technical coordination and cost estimation.'],
  ['bi-bricks', 'Execution and handover', 'The agreed construction consultancy and project support.'],
]

const Journey = () => (
  <section className='journey'>
    <div className='sp-wrap py-0'>
      <Heading eyebrow='How we work' title='From Concept to Completion'>The steps depend on the services you choose.</Heading>
    </div>

    <svg className='journey-art' data-fx='' viewBox='0 0 720 240' role='img' aria-label='A floor plan becomes a 3D design and then a finished building'>
      <g className='draw' fill='none' stroke='#9fd8ff' strokeWidth='3'>
        <path pathLength='1' d='M20 60H200V200H20Z M20 130H110 M140 130H200 M110 60V100 M110 130V200' />
        <path pathLength='1' d='M270 100L350 40L430 100V200H270Z M350 40L390 20L470 80L430 100 M470 80V180L430 200 M325 200V140H375V200' />
      </g>
      <g className='journey-arrows' stroke='#ff5a36' strokeWidth='5' fill='none'>
        <path d='M215 130H250m-10-10l10 10-10 10' />
        <path d='M482 130H517m-10-10l10 10-10 10' />
      </g>
      <g className='journey-house'>
        <path d='M540 110L610 40L680 110Z' fill='#38bdf8' />
        <rect x='552' y='110' width='116' height='90' fill='#fff' />
        <rect x='595' y='145' width='30' height='55' fill='#15408f' />
        <rect x='564' y='126' width='20' height='20' fill='#b9e5fe' />
        <rect x='636' y='126' width='20' height='20' fill='#b9e5fe' />
      </g>
      <g fill='#cfe8ff' fontSize='16' textAnchor='middle'>
        <text x='110' y='230'>Plan</text>
        <text x='370' y='230'>Design</text>
        <text x='610' y='230'>Completion</text>
      </g>
    </svg>

    <ol className='journey-steps'>
      {STEPS.map(([icon, title, text], i) => (
        <li key={title} data-fx=''>
          <span className='journey-icon'><i className={`bi ${icon}`}></i></span>
          <small>Step {i + 1}</small>
          <h3 className='fs-4 fw-bold'>{title}</h3>
          <p className='m-0'>{text}</p>
        </li>
      ))}
    </ol>
  </section>
)

export default Journey
