import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';

const CustomAccordion = (props) => {

    const navigatePage = useNavigate()

    useEffect(()=>{
        return()=>{
            setExpandedMenu(null)
            setExpandedSubMenu(null)
            setExpandedChildSubMenu(null)
        }
    },[])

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
                { title: 'Building Plan Approval', path: '/about' },
                { title: 'Online Blueprint', path: '/about' },
                { title: 'Building & Industry Layout', path: '/about' },
              ],
            },
            {
              title: 'DTCP Layouts & Approvals',
              subMenu: [
                { title: 'DTCP Layout Plan Approval', path: '/about' },
                { title: 'DTCP Unapproved Layout Plan Approval', path: '/about' },
              ],
            },
            {
              title: 'Designs',
              subMenu: [
                {
                  title: '3D Design',
                  subMenu: [
                    { title: 'Architectural Design', path: '/about' },
                    { title: '3D Elevation Design & Walkthrough', path: '/about' },
                    { title: 'Interior', path: '/about' },
                    { title: 'Exterior', path: '/about' },
                  ],
                },
                {
                  title: '2D Design',
                  subMenu: [
                    { title: 'Vastu Plan', path: '/about' },
                    { title: 'Plumbing and Electrical Design', path: '/about' },
                  ],
                },
              ],
            },
            { title: 'Structural Design' },
            {
              title: 'Construction',
              subMenu: [
                { title: 'Project Management', path: '/about' },
                { title: 'Construction Consulting', path: '/about' },
                { title: 'Consultations', path: '/about' },
              ],
            },
            {
              title: 'Estimating & Costing',
              subMenu: [
                { title: 'Building Valuation', path: '/about' },
                { title: 'Bank Estimations', path: '/about' },
              ],
            },
            {
              title: 'Document',
              subMenu: [
                { title: 'Online EC, SRO EC (Encumbrance Certificate)', path: '/about' },
                { title: 'Topo Sketch (Topographical Sketch)', path: '/about' },
                { title: 'Patta Name Transfer', path: '/about' },
                { title: 'SRO Deed Copy', path: '/about' },
                { title: 'Non-Encumbrance Certificate (NEC)', path: '/about' },
              ],
            },
            {
              title: 'FMB',
              subMenu: [
                { title: 'Land Subdivision', path: '/about' },
                { title: 'Land Surveying', path: '/about' },
                { title: 'Surveyor Map - FMB (Field Measurement Book)', path: '/about' },
                { title: 'Survey Plan', path: '/about' },
              ],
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

    const [ExpandedMenu, setExpandedMenu] = useState(null)
    const [ExpandedSubMenu, setExpandedSubMenu] = useState(null)
    const [ExpandedChildSubMenu, setExpandedChildSubMenu] = useState(null)



    const handleMenuExpansion = (menuIndex) =>{
        setExpandedMenu(prev=>{
            const prevValue = prev
            if(menuIndex===prevValue){
                return null
            }
            else{
                return menuIndex
            }
        })
        if(menuItems[menuIndex].path!=='/services'){
            navigatePage(menuItems[menuIndex].path)
            props.closeFunc()
        }
    }

    const handleSubMenuExpansion = (submenuIndex) =>{
        setExpandedSubMenu(prev=>{
            const prevValue = prev
            if(submenuIndex===prevValue){
                return null
            }
            else{
                return submenuIndex
            }
        })
    }

    const handleChildSubMenuExpansion = (subsubmenuIndex) =>{
        setExpandedChildSubMenu(prev=>{
            const prevValue = prev
            if(subsubmenuIndex===prevValue){
                return null
            }
            else{
                return subsubmenuIndex
            }
        })
    }


    const handlePageNavigation = (path) => {
        navigatePage(path)
        setExpandedMenu(null)
        setExpandedSubMenu(null)
        setExpandedChildSubMenu(null)
        props.closeFunc()
    }

    const handleTranslation = (ln) => {
        props.changeLanguage(ln)
        navigatePage('/')
        setExpandedMenu(null)
        setExpandedSubMenu(null)
        setExpandedChildSubMenu(null)
        props.closeFunc()
    }


  return (
    <div>
        {
            menuItems.map((menu, menuIndex)=>{
                return(
                    <div key={menuIndex}>
                        <div className='accordion-items rounded' onClick={()=>handleMenuExpansion(menuIndex)}>
                            <div className='d-flex align-items-center gap-3'>
                                <span className="bg-light rounded-circle p-2 material-symbols-outlined fs-1">{menu.icon}</span>
                                {menu.title}
                            </div>
                            {menu.subMenu&&<span className="material-symbols-outlined ms-auto">{ExpandedMenu===menuIndex?'arrow_drop_up':'arrow_drop_down'}</span>}
                        </div>
                        {
                            (ExpandedMenu===menuIndex&&menu.subMenu)&&menu.subMenu.map((submenu, submenuIndex)=>{
                                return(
                                    <div className='ms-4' key={submenuIndex}>
                                        <div className='rounded accordion-items' onClick={()=>handleSubMenuExpansion(submenuIndex)}>
                                            {submenu.title}
                                            {submenu.subMenu&&<span className="material-symbols-outlined ms-auto">{ExpandedSubMenu===submenuIndex?'arrow_drop_up':'arrow_drop_down'}</span>}
                                        </div>
                                        {
                                            (ExpandedSubMenu===submenuIndex&&submenu.subMenu)&&submenu.subMenu.map((subsubmenu, subsubmenuIndex)=>{
                                                return(
                                                    <div className='ms-4' key={subsubmenuIndex}>
                                                        <div className='rounded accordion-items' onClick={()=>handleChildSubMenuExpansion(subsubmenuIndex)}>
                                                            <span onClick={()=>{subsubmenu.path&&handlePageNavigation(subsubmenu.path)}}>{subsubmenu.title}</span>
                                                            {subsubmenu.subMenu&&<span className="material-symbols-outlined ms-auto">{ExpandedChildSubMenu===subsubmenuIndex?'arrow_drop_up':'arrow_drop_down'}</span>}
                                                        </div>
                                                        {
                                                            (ExpandedChildSubMenu===subsubmenuIndex&&subsubmenu.subMenu)&&subsubmenu.subMenu.map((childsubsubmenu, childsubsubmenuIndex)=>{
                                                                return(
                                                                    <div className='ms-4 rounded accordion-items' key={childsubsubmenuIndex}>
                                                                        <span onClick={()=>{childsubsubmenu.path&&handlePageNavigation(childsubsubmenu.path)}}>{childsubsubmenu.title}</span>
                                                                        {childsubsubmenu.subMenu&&<span className="material-symbols-outlined ms-auto">arrow_drop_down</span>}
                                                                    </div>
                                                                )
                                                            })
                                                        }
                                                    </div>
                                                )
                                            })
                                        }
                                    </div>
                                )
                            })
                        }
                    </div>
                )
            })
        }
        <div className='border rounded p-2'>
            <h5>Translate page/ மொழிபெயர்க்க?</h5>
            <button className={`btn m-2 fw-bold ${props.ln==='en'?'btn-dark':'btn-outline-dark'}`} onClick={()=>handleTranslation('en')}><i className='bi bi-translate'></i> English</button>
            <button className={`btn m-2 fw-bold ${props.ln==='tn'?'btn-dark':'btn-outline-dark'}`} onClick={()=>handleTranslation('tn')}><i className='bi bi-translate'></i> தமிழ்</button>
        </div>
    </div>
  )
}

export default CustomAccordion