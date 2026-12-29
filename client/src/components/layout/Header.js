import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { MENU } from '../../content/site'
import LangToggle from './LangToggle'
import LogoIcon from '../../assets/optimized/logo-icon.png'
import LogoText from '../../assets/optimized/logo-text.png'

const Header = () => {
  const location = useLocation()
  const { t } = useTranslation()

  return (
    <nav className='navbar bg-body-tertiary sp-navbar' aria-label='Main'>
      <div className='sp-header-inner'>
        <div className='header-side-blocks'>
          <Link to='/' className='logo-container d-inline-flex align-items-center gap-2' aria-label={t('nav.brandLabel')}>
            <img className='logo-icon' src={LogoIcon} alt='' width='200' height='260' />
            <img className='logo-text' src={LogoText} alt='SAN Planners & Building Designs' width='500' height='254' />
          </Link>
        </div>

        <ul className='h-trend-menulist sp-menu'>
          {MENU.filter((item) => item.path !== '/contact').map((item) => (
            <li key={item.title}>
              <Link className='sp-menu-link' to={item.path} aria-current={location.pathname === item.path ? 'page' : undefined}>
                {t(`nav.${item.title}`, { defaultValue: item.title })}
              </Link>
            </li>
          ))}
        </ul>

        <div className='header-side-blocks sp-header-actions'>
          <LangToggle />
          <Link className='btn btn-primary rounded-pill header-cta fs-6 px-4' to='/contact'>{t('nav.Contact Us')}</Link>
          <button type='button' className='header-ham sp-ham' aria-label={t('nav.openMenu')} data-bs-toggle='offcanvas' data-bs-target='#offcanvasExample' aria-controls='offcanvasExample'><i className='bi bi-list' aria-hidden='true'></i></button>
        </div>
      </div>
    </nav>
  )
}

export default Header
