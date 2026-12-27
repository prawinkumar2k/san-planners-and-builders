import React from 'react'
import { Link } from 'react-router-dom'
import { MENU } from '../../content/site'

const Item = ({ item, close }) => {
  if (!item.children?.length) return <Link className='sp-drawer-link' to={item.path} onClick={close}>{item.title}</Link>
  return (
    <details className='sp-drawer-group'>
      <summary>{item.title}</summary>
      <div>
        <Link className='sp-drawer-link' to={item.path} onClick={close}>All {item.title.toLowerCase()}</Link>
        {item.children.map((child) => <Item key={child.path} item={child} close={close} />)}
      </div>
    </details>
  )
}

const MobileMenu = ({ close }) => (
  <nav aria-label='Mobile'>
    {MENU.map((item) => <Item key={item.title} item={item} close={close} />)}
  </nav>
)

export default MobileMenu
