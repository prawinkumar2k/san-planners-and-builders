import React from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { whatsappLink } from './whatsapp'
import '../../css/footer.css'
import { mediaUrl } from '../../api'
import { UI_TA } from '../../locales/taMisc'

const SOCIALS = [
  ['bi-whatsapp', 'WhatsApp', whatsappLink()],
  ['bi-instagram', 'Instagram', 'https://www.instagram.com/san_planners?igsh=NmoxYnI0Y2VhOHQ0'],
  ['bi-facebook', 'Facebook', 'https://www.facebook.com/people/Sanplanners-Buildingdesigner/pfbid02vtP4jk9R4V3w5BUnSNZ5JxqfN5J7npzJNcZuJrmUVkFywsxn9QDe2yXKHkRKkpRGl/?ref=xav_ig_profile_web'],
  ['bi-telephone', 'Call', 'tel:+917305469679'],
  ['bi-envelope', 'Email', 'mailto:info@sanplanners.com'],
]

const MAP = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('SAN Planners & Building Designs, VSM Complex, Kanjikovil Road, Perundurai 638052')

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
  const { t, i18n } = useTranslation()
  const isTa = i18n.language === 'ta'

  const columns = [
    [t('footer.colServices'), [
      [t('services./blueprint-approvals.0'), '/services#blueprint-approvals'],
      [t('services./dtcp-layout.0'), '/services#dtcp-layout'],
      [t('services./design-2d.0'), '/services#design-2d'],
      [t('services./design-3d.0'), '/services#design-3d'],
      [t('services./structural-design.0'), '/services#structural-design'],
      [t('services./construction.0'), '/services#construction'],
      [t('services./estimation.0'), '/services#estimation'],
      [t('services./documentation.0'), '/services#documentation'],
      [t('services./fmb.0'), '/services#fmb'],
    ]],
    [t('footer.colWork'), [
      [t('projectsPage.exterior.0'), '/projects#exterior'],
      [t('projectsPage.interior.0'), '/projects#interior'],
      [t('projectsPage.2d.0'), '/projects#2d'],
      [t('projectsPage.blueprint.0'), '/projects#blueprint'],
    ]],
    [t('footer.colCompany'), [
      [t('nav.Home'), '/'],
      [t('nav.About Us'), '/about'],
      [t('nav.Projects'), '/projects'],
      [t('nav.Service Zones'), '/service-zones'],
      [t('nav.Contact Us'), '/contact'],
    ]],
  ]

  return (
    <footer className='ft'>
      <div className='ft-sky'>
        <div className='ft-cta' data-fx=''>
          <p>{t('footer.eyebrow')}</p>
          <h2>{t('footer.ctaTitle')}</h2>
          <p className='ft-lead'>{t('footer.ctaLead')}<a href='tel:+917305469679'>+91 73054 69679</a>.</p>
          <div className='d-flex flex-wrap gap-3 justify-content-center'>
            <a className='btn btn-success rounded-pill fs-5 px-4 fx-pulse' href={whatsappLink()} target='_blank' rel='noreferrer'><i className='bi bi-whatsapp'></i> {t('footer.whatsapp')}</a>
            <Link className='btn btn-outline-light rounded-pill fs-5 px-4' to='/contact'>{t('footer.request')}</Link>
          </div>
        </div>
        <Houses />
      </div>

      <div className='ft-body'>
        <div className='ft-grid'>
          <div data-fx=''>
            <h3 className='ft-brand'>SAN Planners & Building Designs</h3>
            <p>{t('footer.brandDesc')}</p>
            <div className='ft-social'>
              {SOCIALS.map(([icon, name, url]) => (
                <a key={name} href={url} target='_blank' rel='noreferrer' aria-label={name}><i className={`bi ${icon}`}></i></a>
              ))}
            </div>
          </div>
          {columns.map(([title, links]) => (
            <nav key={title} aria-label={title} data-fx=''>
              <h3>{title}</h3>
              <ul>{links.map(([name, path]) => <li key={path}><Link to={path}>{name}</Link></li>)}</ul>
            </nav>
          ))}
          <div data-fx=''>
            <h3>{t('footer.visit')}</h3>
            <p><i className='bi bi-geo-alt-fill'></i> {isTa ? UI_TA.address : 'No.14/1, 2nd Floor, VSM Complex, Kanjikovil Road, Near Anna Silai, Perundurai, Erode – 638 052.'}</p>
            <p><a href={MAP} target='_blank' rel='noreferrer'>{t('footer.directions')} <i className='bi bi-arrow-up-right'></i></a></p>
            <p><i className='bi bi-telephone-fill'></i> <a href='tel:+917305469679'>+91 73054 69679</a><br /><a href='tel:+918072540319'>80725 40319</a> | <a href='tel:+916382269679'>63822 69679</a></p>
            <p><i className='bi bi-clock-fill'></i> {t('footer.hours1')}<br />{t('footer.hours2')}</p>
          </div>
        </div>

        <div className='ft-bottom'>
          <span>© <a href='https://santechnovation.com/' target='_blank' rel='noreferrer'>SAN Technovation</a>, {t('footer.rights')} {new Date().getFullYear()}</span>
          <span><Link to='/privacy-policy'>{t('footer.privacy')}</Link></span>
          <button type='button' onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>{t('footer.backToTop')} <i className='bi bi-arrow-up'></i></button>
        </div>
      </div>
    </footer>
  )
}

export default Footer
