import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { whatsappLink } from './whatsapp'
import '../../css/footer.css'
import { mediaUrl } from '../../api'

const COLUMNS = [
  ['Services', [['Blueprint Approvals', '/services#blueprint-approvals'], ['DTCP Layouts', '/services#dtcp-layout'], ['2D & 3D Design', '/services#design'], ['Structural Design', '/services#structural-design'], ['Construction', '/services#construction'], ['Estimation', '/services#estimation'], ['Documentation', '/services#documentation'], ['FMB', '/services#fmb']]],
  ['Our Work', [['Blueprint', '/project-blueprint'], ['Interior', '/project-interior'], ['Exterior', '/project-exterior'], ['2D Design', '/project-2d']]],
  ['Company', [['Home', '/'], ['About Us', '/about'], ['Projects', '/projects'], ['Service Zones', '/service-zones'], ['Contact Us', '/contact']]],
]

const SOCIALS = [
  ['bi-whatsapp', 'WhatsApp', whatsappLink()],
  ['bi-instagram', 'Instagram', 'https://www.instagram.com/san_planners?igsh=NmoxYnI0Y2VhOHQ0'],
  ['bi-facebook', 'Facebook', 'https://www.facebook.com/people/Sanplanners-Buildingdesigner/pfbid02vtP4jk9R4V3w5BUnSNZ5JxqfN5J7npzJNcZuJrmUVkFywsxn9QDe2yXKHkRKkpRGl/?ref=xav_ig_profile_web'],
  ['bi-telephone', 'Call', 'tel:+917305469679'],
  ['bi-envelope', 'Email', 'mailto:sanplannersperundurai@gmail.com'],
]

const MAP = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('SAN Planners, VSM Complex, Kanjikovil Road, Perundurai 638052')

const HOUSES = [1, 2, 3, 5, 7, 8]

// The list is repeated so the strip loops without a gap
const Houses = () => (
  <div className='ft-strip' aria-hidden='true'>
    <div>
      {[0, 1].map((copy) => HOUSES.map((n) => (
        <img key={copy + '-' + n} src={mediaUrl(`/media/thumbs/exterior/Img${n}.jpg`)} alt='' loading='lazy' width='640' height='360' />
      )))}
    </div>
  </div>
)

const Footer = () => {
  const { pathname } = useLocation()
  return (
  <footer className='ft'>
    <div className='ft-sky'>
      {/* The About page ends with its own call to action */}
      {pathname !== '/about' && (
        <div className='ft-cta' data-fx=''>
          <p>Let's discuss your project</p>
          <h2>Every great project starts with the right plan</h2>
          <p className='ft-lead'>Developing land, designing a building or planning construction? Tell us what you need, or call <a href='tel:+917305469679'>+91 73054 69679</a>.</p>
          <div className='d-flex flex-wrap gap-3 justify-content-center'>
            <a className='btn btn-success rounded-pill fs-5 px-4 fx-pulse' href={whatsappLink()} target='_blank' rel='noreferrer'><i className='bi bi-whatsapp'></i> Connect on WhatsApp</a>
            <Link className='btn btn-outline-light rounded-pill fs-5 px-4' to='/contact'>Request a consultation</Link>
          </div>
        </div>
      )}
      <Houses />
    </div>

    <div className='ft-body'>
      <div className='ft-grid'>
        <div data-fx=''>
          <h3 className='ft-brand'>SAN</h3>
          <p>Planners & Designers. One team for approvals, design, structure and construction.</p>
          <div className='ft-social'>
            {SOCIALS.map(([icon, name, url]) => (
              <a key={name} href={url} target='_blank' rel='noreferrer' aria-label={name}><i className={`bi ${icon}`}></i></a>
            ))}
          </div>
        </div>
        {COLUMNS.map(([title, links]) => (
          <nav key={title} aria-label={title} data-fx=''>
            <h3>{title}</h3>
            <ul>{links.map(([name, path]) => <li key={path}><Link to={path}>{name}</Link></li>)}</ul>
          </nav>
        ))}
        <div data-fx=''>
          <h3>Visit us</h3>
          <p><i className='bi bi-geo-alt-fill'></i> No.14/1, 2nd Floor, VSM Complex, Kanjikovil Road, Near Anna Silai, Perundurai, Erode – 638 052.</p>
          <p><a href={MAP} target='_blank' rel='noreferrer'>Get directions <i className='bi bi-arrow-up-right'></i></a></p>
          <p><i className='bi bi-telephone-fill'></i> <a href='tel:+917305469679'>+91 73054 69679</a><br /><a href='tel:+918072540319'>80725 40319</a> | <a href='tel:+916382269679'>63822 69679</a></p>
          <p><i className='bi bi-clock-fill'></i> Mon to Sat: 9:30 AM – 6:30 PM<br />Sunday: Closed</p>
        </div>
      </div>

      <div className='ft-wordmark' aria-hidden='true'>SAN PLANNERS</div>

      <div className='ft-bottom'>
        <span>© <a href='https://santechnovation.com/' target='_blank' rel='noreferrer'>SAN Technovation</a>, All rights reserved {new Date().getFullYear()}</span>
        <span><Link to='/privacy-policy'>Privacy Policy</Link></span>
        <button type='button' onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Back to top <i className='bi bi-arrow-up'></i></button>
      </div>
    </div>
  </footer>
  )
}

export default Footer
