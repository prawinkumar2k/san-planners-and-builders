import React from 'react'
import { Link } from 'react-router-dom'
import { anchor } from '../../content/services'

const ITEMS = [
  ['Blueprint Approvals', '/blueprint-approvals'], ['DTCP Layouts', '/dtcp-layout'], ['2D Design (Vastu Plan)', '/design-2d'], ['3D Design', '/design-3d'],
  ['Structural Design', '/structural-design'], ['Construction', '/construction'], ['Estimation', '/estimation'],
  ['Documentation', '/documentation'], ['FMB', '/fmb'],
]

// The list is repeated so the scroll loops without a gap
const Marquee = () => (
  <nav className='marquee' aria-label='Services'>
    <div className='marquee-track'>
      {[0, 1].map((copy) => ITEMS.map(([name, path]) => (
        <Link key={copy + path} to={anchor(path)} tabIndex={copy ? -1 : 0} aria-hidden={copy ? true : undefined}>
          <i className='bi bi-diamond-fill'></i> {name}
        </Link>
      )))}
    </div>
  </nav>
)

export default Marquee
