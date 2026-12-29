import React from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { MENU } from '../../content/site'
import LangToggle from './LangToggle'

const MobileMenu = ({ close }) => {
  const { t } = useTranslation()

  return (
    <nav aria-label='Mobile'>
      {MENU.map((item) => (
        <Link key={item.title} className='sp-drawer-link' to={item.path} onClick={close}>
          {t(`nav.${item.title}`, { defaultValue: item.title })}
        </Link>
      ))}
      <div className='sp-drawer-lang'>
        <LangToggle />
      </div>
    </nav>
  )
}

export default MobileMenu
