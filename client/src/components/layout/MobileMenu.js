import React from 'react'
import { Link } from 'react-router-dom'
import { MENU } from '../../content/site'

const MobileMenu = ({ close }) => (
  <nav aria-label='Mobile'>
    {MENU.map((item) => <Link key={item.title} className='sp-drawer-link' to={item.path} onClick={close}>{item.title}</Link>)}
  </nav>
)

export default MobileMenu
