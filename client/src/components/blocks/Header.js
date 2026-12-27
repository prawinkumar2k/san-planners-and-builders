import React, { useEffect, useRef } from 'react'
import Logo from '../../assets/SAN Planners Logo cropped.png'
import { useNavigate } from 'react-router-dom'

const Header = (props) => {

    const navPage = useNavigate()

    const menuRef = useRef()

    const menuItems = [
        {
          title: 'Home',
          path: '/',
          icon: 'home',
        },
        {
          title: 'Services',
          subMenu: [
            {
              title: 'Blueprint Approvals',
              subMenu: [
                { title: 'Building Plan Approval', path: '/blueprint-approvals' },
                { title: 'Online Blueprint', path: '/blueprint-approvals' },
                { title: 'Building & Industry Layout', path: '/blueprint-approvals' },
              ],
              path: '/blueprint-approvals'
            },
            {
              title: 'DTCP Layouts & Approvals',
              subMenu: [
                { title: 'DTCP Layout Plan Approval', path: '/dtcp-layout' },
                { title: 'DTCP Unapproved Layout Plan Approval', path: '/dtcp-layout' },
              ],
              path: "/dtcp-layout"
            },
            {
              title: 'Designs',
              subMenu: [
                {
                  title: '3D Design',
                  subMenu: [
                    { title: 'Architectural Design', path: '/design-3d' },
                    { title: '3D Elevation Design & Walkthrough', path: '/design-3d' },
                    { title: 'Interior', path: '/design-3d' },
                    { title: 'Exterior', path: '/design-3d' },
                  ],
                  path: "/design-3d"
                },
                {
                  title: '2D Design',
                  subMenu: [
                    { title: 'Vastu Plan', path: '/design-2d' },
                    { title: 'Plumbing and Electrical Design', path: '/design-2d' },
                  ],
                  path: "/design-2d"
                },
              ],
            },
            { title: 'Structural Design', path: "/structural-design" },
            {
              title: 'Construction',
              subMenu: [
                { title: 'Project Management', path: '/construction' },
                { title: 'Construction Consulting', path: '/construction' },
                { title: 'Consultations', path: '/construction' },
              ],
              path: "/construction"
            },
            {
              title: 'Estimating & Costing',
              subMenu: [
                { title: 'Building Valuation', path: '/estimation' },
                { title: 'Bank Estimations', path: '/estimation' },
              ],
              path: "/estimation"
            },
            {
              title: 'Document',
              subMenu: [
                { title: 'Online EC, SRO EC (Encumbrance Certificate)', path: '/documentation' },
                { title: 'Topo Sketch (Topographical Sketch)', path: '/documentation' },
                { title: 'Patta Name Transfer', path: '/documentation' },
                { title: 'SRO Deed Copy', path: '/documentation' },
                { title: 'Non-Encumbrance Certificate (NEC)', path: '/documentation' },
              ],
              path: "/documentation"
            },
            {
              title: 'FMB',
              subMenu: [
                { title: 'FMB Drafting', path: '/fmb' },
                { title: 'Land Subdivision', path: '/fmb' },
                { title: 'Land Surveying', path: '/fmb' },
                { title: 'Surveyor Map - FMB (Field Measurement Book)', path: '/fmb' },
                { title: 'Survey Plan', path: '/fmb' },
              ],
              path: "/fmb"
            },
          ],
          icon: 'linked_services',
          path: '/services'
        },
        {
          title: 'About Us',
          path: '/about',
          icon: 'source_environment',
        },
        {
          title: 'Projects',
          path: '/projects',
          icon: 'view_comfy_alt',
        },
        {
          title: 'Career',
          path: '/career',
          icon: 'work',
        },
        {
          title: 'Contact Us',
          path: '/contact',
          icon: 'contacts_product',
        },
    ];


    const handleDropdownEnter = () => {
        menuRef.current.classList.remove('d-none')
        menuRef.current.classList.add('d-block')
    }

    const handleDropdownExit = () => {
        menuRef.current.classList.remove('d-block')
        menuRef.current.classList.add('d-none')
    }

    useEffect(()=>{
        if(menuRef.current){
            menuRef.current.classList.add('d-none')
        }
    },[])

    const navigatePage = (path) => {
        menuRef.current.classList.remove('d-block')
        menuRef.current.classList.add('d-none')
        navPage(path)
    }

  return (
    <nav className="p-3 navbar navbar-expand-lg bg-body-tertiary d-flex justify-content-between align-items-center position-relative">
        <div className='header-side-blocks'>
            <div className='text-center' style={{width: 'fit-content'}} onClick={()=>navPage('/')}>
                <img src={Logo} alt='SAN' style={{height: '100px'}} role='button' />
            </div>
        </div>
        <ul className='m-0 header-menu-list'>
            <li className='p-2 m-1 fs-5' role='button' onClick={()=>navigatePage('/')}>Home</li>
            <li className='p-2 m-1 fs-5 service-menu' role='button' onMouseOver={handleDropdownEnter} onMouseOut={handleDropdownExit}>
                <span className='d-flex align-items-center'>Services <span className="material-symbols-outlined">Arrow_Drop_Down</span></span>
                <ul ref={menuRef} className='submenu'>
                    <li className='p-2 m-1 fs-5 has-submenu' role='button' onClick={()=>navigatePage('/blueprint-approvals')}>
                        <span className=' d-flex align-items-center'>Blueprint Approvals <span className="material-symbols-outlined">Arrow_Right</span></span>
                        <ul className='p-0 submenu' >
                            <li className='p-2 m-1 fs-5' role='button' onClick={()=>navigatePage('/blueprint-approvals')}>Building Plan Approval</li>
                            <li className='p-2 m-1 fs-5' role='button' onClick={()=>navigatePage('/blueprint-approvals')}>Online Blueprint</li>
                            <li className='p-2 m-1 fs-5' role='button' onClick={()=>navigatePage('/blueprint-approvals')}>Building & Industry Layout</li>
                        </ul>
                    </li>
                    <li className='p-2 m-1 fs-5 has-submenu' role='button' onClick={()=>navigatePage('/dtcp-layout')}>
                        <span className='d-flex align-items-center'>DTCP Layouts & Approvals <span className="material-symbols-outlined">Arrow_Right</span></span>
                        <ul className='p-0 submenu' >
                            <li className='p-2 m-1 fs-5' role='button' onClick={()=>navigatePage('/dtcp-layout')}>DTCP Layout Plan Approval</li>
                            <li className='p-2 m-1 fs-5' role='button' onClick={()=>navigatePage('/dtcp-layout')}>DTCP Unapproved Layout Plan Approval</li>
                        </ul>
                    </li>
                    <li className='p-2 m-1 fs-5 has-submenu' role='button'>
                        <span className='d-flex align-items-center'>Designs <span className="material-symbols-outlined">Arrow_Right</span></span>
                        <ul className='p-0 submenu' >
                            <li className='p-2 m-1 fs-5 has-submenu' role='button' onClick={()=>navigatePage('/design-3d')}>
                                <span>3D Design <span className="material-symbols-outlined">Arrow_Right</span></span>
                                <ul className='p-0 submenu' >
                                    <li className='p-2 m-1 fs-5' role='button' onClick={()=>navigatePage('/design-3d')}>Architectural Design</li>
                                    <li className='p-2 m-1 fs-5' role='button' onClick={()=>navigatePage('/design-3d')}>3D Elevation Design & Walkthrough</li>
                                    <li className='p-2 m-1 fs-5' role='button' onClick={()=>navigatePage('/design-3d')}>Interior</li>
                                    <li className='p-2 m-1 fs-5' role='button' onClick={()=>navigatePage('/design-3d')}>Exterior</li>
                                </ul>
                            </li>
                            <li className='p-2 m-1 fs-5 has-submenu' role='button' onClick={()=>navigatePage('/design-2d')}>
                                <span>2D Design <span className="material-symbols-outlined">Arrow_Right</span></span>
                                <ul className='p-0 submenu' >
                                    <li className='p-2 m-1 fs-5' role='button' onClick={()=>navigatePage('/design-2d')}>Vastu Plan</li>
                                    <li className='p-2 m-1 fs-5' role='button' onClick={()=>navigatePage('/design-2d')}>Plumbing and Electrical Design</li>
                                </ul>
                            </li>
                        </ul>
                    </li>
                    <li className='p-2 m-1 fs-5 has-submenu' role='button' onClick={()=>navigatePage('/structural-design')}>
                        Structural Design
                    </li>
                    <li className='p-2 m-1 fs-5 has-submenu' role='button' onClick={()=>navigatePage('/construction')}>
                        <span className='d-flex align-items-center'>Construction <span className="material-symbols-outlined">Arrow_Right</span></span>
                        <ul className='p-0 submenu' >
                            <li className='p-2 m-1 fs-5' role='button' onClick={()=>navigatePage('/construction')}>Project Management</li>
                            <li className='p-2 m-1 fs-5' role='button' onClick={()=>navigatePage('/construction')}>Construction Consulting</li>
                            <li className='p-2 m-1 fs-5' role='button' onClick={()=>navigatePage('/construction')}>Consultations</li>
                        </ul>
                    </li>
                    <li className='p-2 m-1 fs-5 has-submenu' role='button' onClick={()=>navigatePage('/estimation')}>
                        <span className='d-flex align-items-center'>Estimating & Costing <span className="material-symbols-outlined">Arrow_Right</span></span>
                        <ul className='p-0 submenu' >
                            <li className='p-2 m-1 fs-5' role='button' onClick={()=>navigatePage('/estimation')}>Building Valuation</li>
                            <li className='p-2 m-1 fs-5' role='button' onClick={()=>navigatePage('/estimation')}>Bank Estimations</li>
                        </ul>
                    </li>
                    <li className='p-2 m-1 fs-5 has-submenu' role='button' onClick={()=>navigatePage('/documentation')}>
                        <span className='d-flex align-items-center'>Document <span className="material-symbols-outlined">Arrow_Right</span></span>
                        <ul className='p-0 submenu' >
                            <li className='p-2 m-1 fs-5' role='button' onClick={()=>navigatePage('/documentation')}>Online EC, SRO EC (Encumbrance Certificate)</li>
                            <li className='p-2 m-1 fs-5' role='button' onClick={()=>navigatePage('/documentation')}>Topo Sketch (Topographical Sketch)</li>
                            <li className='p-2 m-1 fs-5' role='button' onClick={()=>navigatePage('/documentation')}>Patta Name Transfer</li>
                            <li className='p-2 m-1 fs-5' role='button' onClick={()=>navigatePage('/documentation')}>SRO Deed Copy</li>
                            <li className='p-2 m-1 fs-5' role='button' onClick={()=>navigatePage('/documentation')}>Non-Encumbrance Certificate (NEC)</li>
                        </ul>
                    </li>
                    <li className='p-2 m-1 fs-5 has-submenu' role='button' onClick={()=>navigatePage('/fmb')}>
                        <span className='d-flex align-items-center'>FMB <span className="material-symbols-outlined">Arrow_Right</span></span>
                        <ul className='p-0 submenu' >
                            <li className='p-2 m-1 fs-5' role='button' onClick={()=>navigatePage('/fmb')}>FMB Drafting</li>
                            <li className='p-2 m-1 fs-5' role='button' onClick={()=>navigatePage('/fmb')}>Land Subdivision</li>
                            <li className='p-2 m-1 fs-5' role='button' onClick={()=>navigatePage('/fmb')}>Land Surveying</li>
                            <li className='p-2 m-1 fs-5' role='button' onClick={()=>navigatePage('/fmb')}>Surveyor Map - FMB (Field Measurement Book)</li>
                            <li className='p-2 m-1 fs-5' role='button' onClick={()=>navigatePage('/fmb')}>Survey Plan</li>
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
            <button className='btn btn-primary rounded-pill header-cta fs-5 px-4' onClick={()=>navPage('/contact')}>Contact Us</button>
        <span className="material-symbols-outlined header-ham display-1 fw-bold border border-4 text-primary p-0 px-1 rounded" data-bs-toggle="offcanvas" data-bs-target="#offcanvasExample" aria-controls="offcanvasExample" onClick={()=>props.setMountAccordion(true)}>
        menu
        </span>
        </div>
    </nav>
  )
}

export default Header