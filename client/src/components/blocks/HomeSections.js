import React from 'react'
import { SERVICES } from '../../content/services'

const SECTORS = [
  ['bi-house-door', 'Residential', 'Individual houses, villas and residential developments.'],
  ['bi-building', 'Commercial', 'Offices, retail spaces and commercial buildings.'],
  ['bi-gear-wide-connected', 'Industrial', 'Factories, industrial layouts and steel structures.'],
  ['bi-map', 'Land Development', 'Layout planning, surveying and subdivision assistance.'],
  ['bi-bank', 'Institutions', 'Schools, colleges, hospitals and public buildings.'],
]

// Only figures that can be checked from this website. Add village and district
// office counts here once management confirms the latest numbers.
const HIGHLIGHTS = [
  [String(SERVICES.length), 'Core Services'],
  [String(SECTORS.length), 'Sectors We Serve'],
  ['500+', 'Projects Completed'],
]

const REASONS = [
  ['One Team for Everything', 'Planning, approvals, design and building support from one friendly team.'],
  ['Clear & Neat Drawings', 'Easy-to-read plans made specifically for your plot and daily needs.'],
  ['Smooth Approval Help', 'We prepare your papers and guide you through government approval steps.'],
  ['Clear Cost Planning', 'Honest budget estimates before you start, so there are fewer surprises.'],
  ['Local Experience', 'Good knowledge of Perundurai, Erode and nearby town building rules.'],
  ['Built Around You', 'Every plan is shaped around your family, budget and Vastu wishes.'],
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
    <Heading eyebrow='Industries we serve' title='Built for homes, business, industry and institutions.' />
    <ul className='sp-cards sp-sectors'>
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

