import React from 'react'
import { useTranslation } from 'react-i18next'
import ContainerImg from '../../assets/landing-removebg-large.png'
import ServiceBlock from '../blocks/ServiceBlock'
import Testimonials from '../blocks/Testimonials'
import History from '../blocks/History'

const Home = () => {

    const { t } = useTranslation()

  return (
    <div>
        <div className='landing-container' style={{minHeight: '80vh'}}>
            <div className='d-flex flex-wrap align-items-center justify-content-center'>
                <div className='mx-3 my-5 col-11 col-md-10 col-lg-6 col-xl-6'>
                    <h2 className='mb-4 landing-title text-primary'>{t('landing_title_A')} <span className='landing-text-secondary'>{t('landing_title_B')}</span></h2>
                    <p className='p-0 my-4 fs-4 landing-desc'>{t('landing_desc')}</p>
                    <div className='d-flex flex-wrap gap-5 align-items-center'>
                        <button className='landing-btn fs-3 px-4 py-1 rounded-pill'>{t('landing_cta')}</button>
                        <div>
                            <i className='bi bi-whatsapp landing-icons m-2 rounded-circle'></i>
                            <i className='bi bi-instagram landing-icons m-2 rounded-circle'></i>
                            <i className='bi bi-facebook landing-icons m-2 rounded-circle'></i>
                        </div>
                    </div>
                </div>
                <div className='col-11 col-md-10 col-lg-6 col-xl-5'>
                    <img className='container-img rounded' src={ContainerImg} alt='SAN Planners & Designers'/>
                </div>
            </div>
            <div className='text-light landing-footer-container' style={{background: '#606B7F'}}>
                <div className='d-flex align-items-center my-2'>
                    <i className='bi bi-geo-alt-fill fs-5 landing-footer-icon'></i>
                    <p className='m-0'> <b className='text-info'>{t('address_title')}: </b>{t('address')}</p>
                </div>
                <div className='d-flex align-items-center my-2'>
                    <i className='bi bi-telephone-fill fs-5 landing-footer-icon'></i>
                    <p className='m-0'> <b className='text-info'>{t('contact_title')}: </b>+91 73054 69679</p>
                </div>
            </div>
            
        </div>
        <History/>
        <ServiceBlock/>
        <Testimonials/>





    </div>
  )
}

export default Home