import React from 'react'
import { useNavigate } from 'react-router-dom'
import Logo from '../../assets/SAN Planners Icon new.png'

const Footer = () => {

    const navigatePage = useNavigate()

  return (
    <div className='bg-primary text-light p-2'>
        <div className='d-flex flex-wrap justify-content-evenly align-items-top mt-3'>
            <div className='my-3 d-flex flex-wrap align-items-center justify-content-center' style={{maxWidth: '800px'}}>
                <img className='rounded-circle m-2 footer-logo' src={Logo} alt="SAN Logo" style={{maxHeight: '150px'}}/>
                <div className='' style={{maxWidth: '400px'}}>
                    <h2 className='text-light text-center'> <span className='fw-bolder'>SAN</span> PLANNERS & DESIGNERS</h2>
                    <p className='gray-font' style={{textAlign: 'justify'}}>SAN Planners & Designers, No.14/1, 2nd Floor, VSM Complex, Kanjikovil Road, Near Anna Silai, Perundurai, Erode – 638 052.</p>
                </div>
            </div>
            <div className='my-3 d-flex align-items-center flex-wrap justify-content-center' style={{maxWidth: '800px'}}>
                <h2 className='text-light text-center m-0 m-2'><i className='bi bi-link-45deg'></i>Quick Links</h2>
                <ul className='gray-font d-flex flex-wrap align-items-center justify-content-center m-0 p-0' style={{listStyleType: 'none', textDecoration: 'underline'}}>
                    <li className='fs-6 d-flex gap-2 align-items-center mx-2' role='button' onClick={()=>navigatePage('/')}><i className='bi bi-house'></i> <span style={{width: 'max-content'}}>Home</span></li>
                    <li className='fs-6 d-flex gap-2 align-items-center mx-2' role='button' onClick={()=>navigatePage('/services')}><i className='bi bi-bezier'></i> <span style={{width: 'max-content'}}>Services</span></li>
                    <li className='fs-6 d-flex gap-2 align-items-center mx-2' role='button' onClick={()=>navigatePage('/about')}><i className='bi bi-building'></i> <span style={{width: 'max-content'}}>About Us</span></li>
                    <li className='fs-6 d-flex gap-2 align-items-center mx-2' role='button' onClick={()=>navigatePage('/projects')}><i className='bi bi-kanban'></i> <span style={{width: 'max-content'}}>Projects</span></li>
                    <li className='fs-6 d-flex gap-2 align-items-center mx-2' role='button' onClick={()=>navigatePage('/contact')}><i className='bi bi-book'></i> <span style={{width: 'max-content'}}>Contact Us</span></li>
                </ul>
            </div>
        </div>
        <div className='fs-1 mx-auto' style={{width: 'fit-content'}}>
            <i className='bi bi-whatsapp px-2 py-1 text-light rounded-circle m-2' role='button' onClick={()=>window.open('https://wa.me/+917305469679','_blank')}></i>
            <i className='bi bi-instagram px-2 py-1 text-light rounded-circle m-2' role='button' onClick={()=>window.open('https://www.instagram.com/san_planners/','_blank')}></i>
            <i className='bi bi-facebook px-2 py-1 text-light rounded-circle m-2' role='button' onClick={()=>window.open('https://www.facebook.com/people/Sanplanners-Buildingdesigner/pfbid02vtP4jk9R4V3w5BUnSNZ5JxqfN5J7npzJNcZuJrmUVkFywsxn9QDe2yXKHkRKkpRGl/?ref=xav_ig_profile_web','_blank')}></i>
            <i className='bi bi-telephone px-2 py-1 text-light rounded-circle m-2' role='button' onClick={()=>window.open('tel:+917305469679','_blank')}></i>
            <i className='bi bi-envelope px-2 py-1 text-light rounded-circle m-2' role='button' onClick={()=>window.open('','_blank')}></i>
        </div>
        <p className='my-2 m-0 text-center gray-font'>© SAN Planners & Designers, All Rights reserved 2024</p>
    </div>
  )
}

export default Footer