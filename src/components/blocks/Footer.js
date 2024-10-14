import React from 'react'
import { useNavigate } from 'react-router-dom'

const Footer = () => {

    const navigatePage = useNavigate()

  return (
    <div className='bg-primary text-light p-2'>
        <div className='d-flex flex-wrap justify-content-evenly align-items-top mt-3'>
            <div className='my-3' style={{maxWidth: '300px'}}>
                <h2 className='text-light text-center'><i className='bi bi-building'></i> Office</h2>
                <span>SAN Planners & Designers, No.9, 2nd Floor, VSM Complex, Kanjikovil Road, Near Anna Silai, Perundurai, Erode – 638 052.</span>
            </div>
            <div className='my-3' style={{maxWidth: '300px'}}>
                <h2 className='text-light text-center'><i className='bi bi-link-45deg'></i> Quick Links</h2>
                <ul className='' style={{listStyleType: 'none', textDecoration: 'underline'}}>
                    <li className='fs-6 d-flex gap-2 align-items-center' role='button' onClick={()=>navigatePage('/')}><i className='bi bi-house'></i> Home</li>
                    <li className='fs-6 d-flex gap-2 align-items-center' role='button' onClick={()=>navigatePage('/services')}><i className='bi bi-bezier'></i> Services</li>
                    <li className='fs-6 d-flex gap-2 align-items-center' role='button' onClick={()=>navigatePage('/about')}><i className='bi bi-building'></i> About Us</li>
                    <li className='fs-6 d-flex gap-2 align-items-center' role='button' onClick={()=>navigatePage('/projects')}><i className='bi bi-kanban'></i> Projects</li>
                    <li className='fs-6 d-flex gap-2 align-items-center' role='button' onClick={()=>navigatePage('/contact')}><i className='bi bi-book'></i> Contact Us</li>
                </ul>
            </div>
        </div>
        <div className='fs-1 mx-auto text-dark' style={{width: 'fit-content'}}>
            <i className='bi bi-whatsapp px-2 py-1 text-light rounded-circle m-2'></i>
            <i className='bi bi-instagram px-2 py-1 text-light rounded-circle m-2'></i>
            <i className='bi bi-facebook px-2 py-1 text-light rounded-circle m-2'></i>
            <i className='bi bi-phone px-2 py-1 text-light rounded-circle m-2'></i>
            <i className='bi bi-envelope px-2 py-1 text-light rounded-circle m-2'></i>
        </div>
        <p className='my-2 m-0 text-center'>© SAN Planners & Designers, All Rights reserved 2024</p>
    </div>
  )
}

export default Footer