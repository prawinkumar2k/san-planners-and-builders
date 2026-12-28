import React from 'react'
import { Link } from 'react-router-dom'
import { mediaUrl } from '../../api'
import { CONTACT, PROJECTS } from '../../content/site'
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

const CAPABILITIES = [
  ['bi-pencil-square', 'Architectural drafting'],
  ['bi-box', '3D modelling and visualisation'],
  ['bi-bounding-box', 'Structural planning'],
  ['bi-calculator', 'Estimation and cost analysis'],
  ['bi-geo', 'Land surveying and mapping'],
  ['bi-folder2-open', 'Technical documentation'],
]

const PLACES = ['Perundurai', 'Erode', 'Gobichettipalayam', 'Bhavani', 'Sathyamangalam', 'Tiruppur', 'Coimbatore', 'Salem', 'Namakkal']

const COVERS = {
  exterior: '/media/thumbs/exterior/Img6.jpg',
  interior: '/media/thumbs/interior/Img1.jpg',
  '2d': '/media/thumbs/2d/Img1.jpg',
  blueprint: '/media/thumbs/blueprint/img1.jpg',
}

const FAQS = [
  ['What services does SAN Planners & Designers provide?', 'Building plan approval assistance, DTCP layouts, 2D and 3D design, structural engineering, construction management, estimation, property documentation and FMB services.'],
  ['Can I approach SAN for a single service?', 'Yes. You can ask for one service or for support across your whole project.'],
  ['Do you assist with building plan and DTCP approvals?', 'Yes. We prepare the drawings and documents and follow up the application. The decision rests with the approving authority.'],
  ['Can I see my building design before construction?', 'Yes. Our 3D views show how the building will look, so changes can be made before work starts.'],
  ['Do you provide estimation and costing services?', 'Yes, including cost analysis, budget planning, building valuation and bank estimations.'],
  ['How can I start a consultation?', 'Call us, message us on WhatsApp or send the enquiry form with your location, plot size and what you want to build.'],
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

export const Portfolio = () => (
  <section className='sp-wrap'>
    <Heading eyebrow='Our portfolio' title='Ideas transformed into spaces.'>Explore our work in exterior design, interior design and drawings.</Heading>
    <ul className='sp-projects sp-four'>
      {PROJECTS.filter(([id]) => COVERS[id]).map(([id, title, path, , description]) => (
        <li key={id} data-fx=''>
          <Link className='sp-project-card' to={path}>
            <img src={mediaUrl(COVERS[id])} alt='' loading='lazy' width='640' height='480' />
            <span className='sp-project-text'><strong>{title}</strong><span>{description}</span></span>
          </Link>
        </li>
      ))}
    </ul>
    <p className='text-center mt-4'><Link className='btn btn-outline-primary rounded-pill px-4' to='/projects'>Explore all projects</Link></p>
  </section>
)

export const Capabilities = () => (
  <section className='sp-band'>
    <div className='sp-wrap'>
      <Heading eyebrow='Technical capabilities' title='The skills behind every drawing.' />
      <ul className='sp-capabilities'>
        {CAPABILITIES.map(([icon, title]) => (
          <li key={title} data-fx=''><i className={`bi ${icon}`} aria-hidden='true'></i><h3>{title}</h3></li>
        ))}
      </ul>
    </div>
  </section>
)

export const Coverage = () => (
  <section className='sp-wrap text-center'>
    <Heading eyebrow='Where we serve' title='Local knowledge. Wider reach.'>Based in Perundurai, we support clients across Erode and surrounding service regions.</Heading>
    <ul className='sp-places'>{PLACES.map((place) => <li key={place}><i className='bi bi-geo-alt-fill' aria-hidden='true'></i> {place}</li>)}</ul>
    <p>See the service zone directory to check coverage for your location.</p>
    <Link className='btn btn-outline-primary rounded-pill px-4' to='/service-zones'>Explore service zones</Link>
  </section>
)

export const Faq = () => (
  <section className='sp-wrap sp-faq'>
    <Heading eyebrow='Questions' title='Frequently asked questions' />
    {FAQS.map(([question, answer]) => (
      <details key={question}><summary>{question}</summary><p>{answer}</p></details>
    ))}
    <p className='text-center mt-3'>Have another question? <a href={`tel:${CONTACT.phones[0][1]}`}>Call {CONTACT.phones[0][0]}</a></p>
  </section>
)
