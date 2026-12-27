import React, { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { MENU } from '../../content/site'
import LogoIcon from '../../assets/optimized/logo-icon.png'
import LogoText from '../../assets/optimized/logo-text.png'

const Panel = ({ item }) => (
  <div className={`sp-panel ${item.title === 'Services' ? 'sp-panel-wide' : ''}`} id={`sp-${item.title.replace(/\s/g, '-')}`}>
    <ul>
      {item.children.map((child) => (
        <li key={child.path}>
          <Link className='sp-panel-title' to={child.path}>{child.title}</Link>
          {(child.children?.length > 0 || child.items?.length > 0) && (
            <ul>
              {child.children?.map((page) => <li key={page.path}><Link to={page.path}>{page.title}</Link></li>)}
              {child.items?.map((name) => <li key={name}><Link to={child.path}>{name}</Link></li>)}
            </ul>
          )}
        </li>
      ))}
    </ul>
  </div>
)

const Header = () => {
  const [open, setOpen] = useState(null)
  const location = useLocation()

  useEffect(() => setOpen(null), [location])

  return (
    <nav className='p-2 navbar bg-body-tertiary d-flex justify-content-between align-items-center' aria-label='Main'>
      <div className='header-side-blocks'>
        <Link to='/' className='logo-container d-inline-block text-center' style={{ width: 'fit-content' }} aria-label='SAN Planners home'>
          <img className='logo-icon' src={LogoIcon} alt='' width='200' height='260' />
          <img className='logo-text' src={LogoText} alt='SAN Planners' width='500' height='254' />
        </Link>
      </div>

      <ul className='h-trend-menulist sp-menu'>
        {MENU.map((item) => (
          <li
            key={item.title}
            onMouseEnter={() => setOpen(item.title)}
            onMouseLeave={() => setOpen(null)}
            onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(null) }}
            onKeyDown={(e) => { if (e.key === 'Escape') setOpen(null) }}
          >
            <Link className='sp-menu-link' to={item.path} onClick={() => setOpen(null)} aria-current={location.pathname === item.path ? 'page' : undefined}>{item.title}</Link>
            {item.children && (
              <>
                <button type='button' className='sp-caret' aria-label={`${item.title} menu`} aria-expanded={open === item.title} onClick={() => setOpen(open === item.title ? null : item.title)}>
                  <i className='bi bi-caret-down-fill' aria-hidden='true'></i>
                </button>
                {open === item.title && <Panel item={item} />}
              </>
            )}
          </li>
        ))}
      </ul>

      <div className='header-side-blocks text-end'>
        <Link className='btn btn-primary rounded-pill header-cta fs-5 px-4' to='/contact'>Contact Us</Link>
        <button type='button' className='header-ham sp-ham' aria-label='Open menu' data-bs-toggle='offcanvas' data-bs-target='#offcanvasExample' aria-controls='offcanvasExample'><i className='bi bi-list' aria-hidden='true'></i></button>
      </div>
    </nav>
  )
}

export default Header
