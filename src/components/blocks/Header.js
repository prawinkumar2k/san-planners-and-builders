import React from 'react'
import Logo from '../../assets/SAN Planners Logo cropped.png'
import { useNavigate } from 'react-router-dom'

const Header = () => {

    const navigatePage = useNavigate()

  return (
    <nav className="p-3 navbar navbar-expand-lg bg-body-tertiary d-flex justify-content-between align-items-center">
        <div className='header-side-blocks'>
            <div className='text-center' style={{width: 'fit-content'}}>
                <img src={Logo} alt='SAN' style={{height: '100px'}} />
            </div>
        </div>
        <ul className='header-menulist m-0'>
            <li className='p-2 m-1 fs-5' role='button' onClick={()=>navigatePage('/')}>Home</li>
            <li className='p-2 m-1 fs-5' role='button' onClick={()=>navigatePage('/services')}>Services</li>
            <li className='p-2 m-1 fs-5' role='button' onClick={()=>navigatePage('/about')}>About Us</li>
            <li className='p-2 m-1 fs-5' role='button' onClick={()=>navigatePage('/projects')}>Projects</li>
            <li className='p-2 m-1 fs-5' role='button' onClick={()=>navigatePage('/contact')}>Contact Us</li>
        </ul>
        <div className='header-side-blocks text-end'>
            <button className='btn btn-primary rounded-pill header-cta'>Contact Us</button>
        <span className="material-symbols-outlined header-ham display-1 fw-bold border border-4 text-primary p-0 px-1 rounded" data-bs-toggle="offcanvas" data-bs-target="#offcanvasExample" aria-controls="offcanvasExample">
        menu
        </span>
        </div>
    </nav>
  )
}

export default Header