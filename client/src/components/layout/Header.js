import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { MENU } from '../../content/site'
import LogoIcon from '../../assets/optimized/logo-icon.png'
import LogoText from '../../assets/optimized/logo-text.png'

const Header = () => {
  const location = useLocation()

  return (
    <nav className='navbar bg-body-tertiary sp-navbar' aria-label='Main'>
      <div className='sp-header-inner'>
        <div className='header-side-blocks'>
          <Link to='/' className='logo-container d-inline-flex align-items-center gap-2' aria-label='SAN Planners home'>
            <img className='logo-icon' src={LogoIcon} alt='' width='200' height='260' />
            <img className='logo-text' src={LogoText} alt='SAN Planners' width='500' height='254' />
          </Link>
        </div>

        <ul className='h-trend-menulist sp-menu'>
          {/* Contact Us is the button on the right, so it is not repeated here */}
          {MENU.filter((item) => item.path !== '/contact').map((item) => (
            <li key={item.title}>
              <Link className='sp-menu-link' to={item.path} aria-current={location.pathname === item.path ? 'page' : undefined}>{item.title}</Link>
            </li>
          ))}
        </ul>

        <div className='header-side-blocks text-end'>
          <Link className='btn btn-primary rounded-pill header-cta fs-6 px-4' to='/contact'>Contact Us</Link>
          <button type='button' className='header-ham sp-ham' aria-label='Open menu' data-bs-toggle='offcanvas' data-bs-target='#offcanvasExample' aria-controls='offcanvasExample'><i className='bi bi-list' aria-hidden='true'></i></button>
        </div>
      </div>
    </nav>
  )
}

export default Header
