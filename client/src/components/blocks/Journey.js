import React from 'react'
import CountUp from '../fx/CountUp'

const STEPS = [
  ['bi-chat-dots', 'Talk to us', 'Tell us your plot location, size and what you want to build.'],
  ['bi-search', 'Plan check', 'We look at your patta and plot details and explain which approval you need.'],
  ['bi-rulers', 'Design', 'Floor plan, elevation and 3D views, revised with you.'],
  ['bi-file-earmark-check', 'Approval', 'We prepare the drawings and documents and file the application.'],
  ['bi-bricks', 'Build', 'Structural design, estimate and construction consulting.'],
  ['bi-key', 'Keys', 'You move into a home that was planned properly from the start.'],
]

const STATS = [[8, 'services under one roof'], [6, 'project categories'], [6, 'steps from first call to keys']]

const Journey = () => (
  <section className='journey'>
    <h2 className='fs-1 fw-bolder text-center'>Approval to Keys</h2>
    <p className='text-center fs-5 journey-sub'>One team for approvals, design, structure and construction. Plan right. Build right.</p>

    <svg className='journey-art' data-fx='' viewBox='0 0 720 240' role='img' aria-label='A floor plan becomes a 3D design and then a finished house'>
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
        <text x='110' y='230'>Plan + approval</text>
        <text x='370' y='230'>3D design</text>
        <text x='610' y='230'>Keys</text>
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

    <div className='journey-stats'>
      {STATS.map(([count, label]) => (
        <div key={label}>
          <strong><CountUp to={count} /></strong>
          <span>{label}</span>
        </div>
      ))}
    </div>
  </section>
)

export default Journey
