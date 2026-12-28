import React from 'react'
import { SERVICES } from '../../content/services'

const SECTORS = [
  ['bi-house-door', 'Residential', 'Individual houses, villas and residential developments.'],
  ['bi-building', 'Commercial', 'Offices, retail spaces and commercial buildings.'],
  ['bi-gear-wide-connected', 'Industrial', 'Factories, industrial layouts and steel structures.'],
  ['bi-map', 'Land Development', 'Layout planning, surveying and subdivision assistance.'],
]

// Only figures that can be checked from this website. Add village and district
// office counts here once management confirms the latest numbers.
const HIGHLIGHTS = [
  [String(SERVICES.length), 'Core service categories'],
  [String(SECTORS.length), 'Sectors we serve'],
  ['360°', 'Integrated project support'],
]

const REASONS = [
  ['Integrated expertise', 'Planning, approvals, design and engineering services through one coordinated team.'],
  ['Precision in planning', 'Project-specific drawings and design solutions focused on function and technical requirements.'],
  ['Regulatory assistance', 'Professional guidance through documentation and approval procedures.'],
  ['Cost-aware planning', 'Estimation and budgeting support to help you make informed project decisions.'],
  ['Regional knowledge', 'Familiarity with local service areas and development requirements.'],
  ['Client-focused approach', 'Solutions developed around your project requirements and expectations.'],
]

export const Heading = ({ eyebrow, title, children }) => (
  <header className='sp-head'>
    <p className='sp-eyebrow'>{eyebrow}</p>
    <h2>{title}</h2>
    {children && <p className='sp-lead'>{children}</p>}
  </header>
)

export const Highlights = () => (
  <ul className='sp-highlights' aria-label='Company highlights'>
    {HIGHLIGHTS.map(([figure, label]) => (
      <li key={label} data-fx=''><strong>{figure}</strong><span>{label}</span></li>
    ))}
  </ul>
)

export const Sectors = () => (
  <section className='sp-wrap'>
    <Heading eyebrow='Industries we serve' title='Built for homes, business and industry.' />
    <ul className='sp-cards sp-four'>
      {SECTORS.map(([icon, title, text]) => (
        <li key={title} data-fx=''><i className={`bi ${icon} sp-card-icon`} aria-hidden='true'></i><h3>{title}</h3><p>{text}</p></li>
      ))}
    </ul>
  </section>
)

export const WhySan = () => (
  <section className='sp-band'>
    <div className='sp-wrap'>
      <Heading eyebrow='Why choose SAN' title='One team that stays with your project.' />
      <ul className='sp-cards'>
        {REASONS.map(([title, text]) => <li key={title} data-fx=''><h3>{title}</h3><p>{text}</p></li>)}
      </ul>
    </div>
  </section>
)

