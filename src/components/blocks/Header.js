import React from 'react'
import Logo from '../../assets/SAN Planners Logo cropped.png'
import { useNavigate } from 'react-router-dom'

const Header = (props) => {

    const navigatePage = useNavigate()



  return (
    <nav className="p-3 navbar navbar-expand-lg bg-body-tertiary d-flex justify-content-between align-items-center position-relative">
        <div className='header-side-blocks'>
            <div className='text-center' style={{width: 'fit-content'}}>
                <img src={Logo} alt='SAN' style={{height: '100px'}} />
            </div>
        </div>
        <ul className='m-0 header-menu-list'>
            <li className='p-2 m-1 fs-5' role='button' onClick={()=>navigatePage('/')}>Home</li>
            <li className='p-2 m-1 fs-5 service-menu' role='button' onClick={()=>navigatePage('/services')}>
                <span className='d-flex align-items-center'>Services <span className="material-symbols-outlined">Arrow_Drop_Down</span></span>
                <ul className='submenu'>
                    <li className='p-2 m-1 fs-5 has-submenu' role='button' onClick={()=>navigatePage('/about')}>
                        <span className=' d-flex align-items-center'>Blueprint Approvals <span className="material-symbols-outlined">Arrow_Right</span></span>
                        <ul className='p-0 submenu' >
                            <li className='p-2 m-1 fs-5' role='button' onClick={()=>navigatePage('/about')}>Building Plan Approval</li>
                            <li className='p-2 m-1 fs-5' role='button' onClick={()=>navigatePage('/about')}>Online Blueprint</li>
                            <li className='p-2 m-1 fs-5' role='button' onClick={()=>navigatePage('/about')}>Building & Industry Layout</li>
                        </ul>
                    </li>
                    <li className='p-2 m-1 fs-5 has-submenu' role='button' onClick={()=>navigatePage('/about')}>
                        <span className='d-flex align-items-center'>DTCP Layouts & Approvals <span className="material-symbols-outlined">Arrow_Right</span></span>
                        <ul className='p-0 submenu' >
                            <li className='p-2 m-1 fs-5' role='button' onClick={()=>navigatePage('/about')}>DTCP Layout Plan Approval</li>
                            <li className='p-2 m-1 fs-5' role='button' onClick={()=>navigatePage('/about')}>DTCP Unapproved Layout Plan Approval</li>
                        </ul>
                    </li>
                    <li className='p-2 m-1 fs-5 has-submenu' role='button' onClick={()=>navigatePage('/about')}>
                        <span className='d-flex align-items-center'>Designs <span className="material-symbols-outlined">Arrow_Right</span></span>
                        <ul className='p-0 submenu' >
                            <li className='p-2 m-1 fs-5 has-submenu' role='button' onClick={()=>navigatePage('/about')}>
                                <span>3D Design <span className="material-symbols-outlined">Arrow_Right</span></span>
                                <ul className='p-0 submenu' >
                                    <li className='p-2 m-1 fs-5' role='button' onClick={()=>navigatePage('/about')}>Architectural Design</li>
                                    <li className='p-2 m-1 fs-5' role='button' onClick={()=>navigatePage('/about')}>3D Elevation Design & Walkthrough</li>
                                    <li className='p-2 m-1 fs-5' role='button' onClick={()=>navigatePage('/about')}>Interior</li>
                                    <li className='p-2 m-1 fs-5' role='button' onClick={()=>navigatePage('/about')}>Exterior</li>
                                </ul>
                            </li>
                            <li className='p-2 m-1 fs-5 has-submenu' role='button' onClick={()=>navigatePage('/about')}>
                                <span>2D Design <span className="material-symbols-outlined">Arrow_Right</span></span>
                                <ul className='p-0 submenu' >
                                    <li className='p-2 m-1 fs-5' role='button' onClick={()=>navigatePage('/about')}>Vastu Plan</li>
                                    <li className='p-2 m-1 fs-5' role='button' onClick={()=>navigatePage('/about')}>Plumbing and Electrical Design</li>
                                </ul>
                            </li>
                        </ul>
                    </li>
                    <li className='p-2 m-1 fs-5 has-submenu' role='button' onClick={()=>navigatePage('/about')}>
                        Structural Design
                    </li>
                    <li className='p-2 m-1 fs-5 has-submenu' role='button' onClick={()=>navigatePage('/about')}>
                        <span className='d-flex align-items-center'>Construction <span className="material-symbols-outlined">Arrow_Right</span></span>
                        <ul className='p-0 submenu' >
                            <li className='p-2 m-1 fs-5' role='button' onClick={()=>navigatePage('/about')}>Project Management</li>
                            <li className='p-2 m-1 fs-5' role='button' onClick={()=>navigatePage('/about')}>Construction Consulting</li>
                            <li className='p-2 m-1 fs-5' role='button' onClick={()=>navigatePage('/about')}>Consultations</li>
                        </ul>
                    </li>
                    <li className='p-2 m-1 fs-5 has-submenu' role='button' onClick={()=>navigatePage('/about')}>
                        <span className='d-flex align-items-center'>Estimating & Costing <span className="material-symbols-outlined">Arrow_Right</span></span>
                        <ul className='p-0 submenu' >
                            <li className='p-2 m-1 fs-5' role='button' onClick={()=>navigatePage('/about')}>Building Valuation</li>
                            <li className='p-2 m-1 fs-5' role='button' onClick={()=>navigatePage('/about')}>Bank Estimations</li>
                        </ul>
                    </li>
                    <li className='p-2 m-1 fs-5 has-submenu' role='button' onClick={()=>navigatePage('/about')}>
                        <span className='d-flex align-items-center'>Document <span className="material-symbols-outlined">Arrow_Right</span></span>
                        <ul className='p-0 submenu' >
                            <li className='p-2 m-1 fs-5' role='button' onClick={()=>navigatePage('/about')}>Online EC, SRO EC (Encumbrance Certificate)</li>
                            <li className='p-2 m-1 fs-5' role='button' onClick={()=>navigatePage('/about')}>Topo Sketch (Topographical Sketch)</li>
                            <li className='p-2 m-1 fs-5' role='button' onClick={()=>navigatePage('/about')}>Patta Name Transfer</li>
                            <li className='p-2 m-1 fs-5' role='button' onClick={()=>navigatePage('/about')}>SRO Deed Copy</li>
                            <li className='p-2 m-1 fs-5' role='button' onClick={()=>navigatePage('/about')}>Non-Encumbrance Certificate (NEC)</li>
                        </ul>
                    </li>
                    <li className='p-2 m-1 fs-5 has-submenu' role='button' onClick={()=>navigatePage('/about')}>
                        <span className='d-flex align-items-center'>FMB <span className="material-symbols-outlined">Arrow_Right</span></span>
                        <ul className='p-0 submenu' >
                            <li className='p-2 m-1 fs-5' role='button' onClick={()=>navigatePage('/about')}>Land Subdivision</li>
                            <li className='p-2 m-1 fs-5' role='button' onClick={()=>navigatePage('/about')}>Land Surveying</li>
                            <li className='p-2 m-1 fs-5' role='button' onClick={()=>navigatePage('/about')}>Surveyor Map - FMB (Field Measurement Book)</li>
                            <li className='p-2 m-1 fs-5' role='button' onClick={()=>navigatePage('/about')}>Survey Plan</li>
                        </ul>
                    </li>
                </ul>
            </li>
            <li className='p-2 m-1 fs-5' role='button' onClick={()=>navigatePage('/about')}>About Us</li>
            <li className='p-2 m-1 fs-5' role='button' onClick={()=>navigatePage('/projects')}>Projects</li>
            <li className='p-2 m-1 fs-5' role='button' onClick={()=>navigatePage('/career')}>Career</li>
            <li className='p-2 m-1 fs-5' role='button' onClick={()=>navigatePage('/contact')}>Contact Us</li>
        </ul>
        <div className='header-side-blocks text-end'>
            <button className='btn btn-primary rounded-pill header-cta'>Contact Us</button>
        <span className="material-symbols-outlined header-ham display-1 fw-bold border border-4 text-primary p-0 px-1 rounded" data-bs-toggle="offcanvas" data-bs-target="#offcanvasExample" aria-controls="offcanvasExample" onClick={()=>props.setMountAccordion(true)}>
        menu
        </span>
        </div>
    </nav>
  )
}

export default Header