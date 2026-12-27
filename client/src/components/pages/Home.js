import React from 'react'
import { useNavigate } from 'react-router-dom'
import ServiceBlock from '../blocks/ServiceBlock'
import Testimonials from '../blocks/TestimonialsV2'
import History from '../blocks/History'
import Journey from '../blocks/Journey'
import Showreel from '../blocks/Showreel'
import Marquee from '../blocks/Marquee'
import HeroBackdrop from '../blocks/HeroBackdrop'
import VideoSection from '../blocks/VideoSection'
import { CONTACT } from '../../content/site'
import "../../css/Test.css"

const SOCIALS = [
  ['bi-whatsapp', 'WhatsApp', 'https://wa.me/+917305469679'],
  ['bi-instagram', 'Instagram', 'https://www.instagram.com/san_planners?igsh=NmoxYnI0Y2VhOHQ0'],
  ['bi-facebook', 'Facebook', 'https://www.facebook.com/people/Sanplanners-Buildingdesigner/pfbid02vtP4jk9R4V3w5BUnSNZ5JxqfN5J7npzJNcZuJrmUVkFywsxn9QDe2yXKHkRKkpRGl/?ref=xav_ig_profile_web'],
]

const Home = () => {
  const navPage = useNavigate()

  return (
    <div>
      <section className='hero'>
        <HeroBackdrop/>
        <div className='container'>
          <div className='hero-text'>
            <p className='fs-5 fw-bold'><em>SAN Planners & Building Designs, Perundurai</em></p>
            <h1 className='sp-hero-title'>Planning, design and approvals for your building, <span>with one team.</span></h1>
            <p className='fs-5 my-4'>Building plan approvals, DTCP layouts, design, structural engineering, construction management, estimation, documentation and FMB services in Erode district.</p>
            <div className='d-flex flex-wrap gap-4 align-items-center'>
              <button className='landing-btn fs-4 px-4 py-2 rounded-pill fx-pulse' onClick={()=>navPage('/projects')}>View our projects</button>
              <button className='btn btn-outline-light rounded-pill fs-5 px-4' onClick={()=>navPage('/contact')}>Send your plot details</button>
              <div className='hero-social'>
                {SOCIALS.map(([icon, name, url]) => (
                  <a key={name} href={url} target='_blank' rel='noreferrer' aria-label={name}><i className={`bi ${icon}`}></i></a>
                ))}
              </div>
            </div>
          </div>
          <Showreel/>
        </div>
      </section>
      <div className='hero-bar'>
        <span><i className='bi bi-geo-alt-fill'></i> <b>Address: </b>{CONTACT.address}</span>
        <span><i className='bi bi-telephone-fill'></i> <b>Contact: </b><a href='tel:+917305469679'>+91 73054 69679</a> | <a href='tel:+918072540319'>80725 40319</a> | <a href='tel:+916382269679'>63822 69679</a></span>
      </div>
      <Marquee/>
      <Journey/>
      <VideoSection/>
      <History/>
      <ServiceBlock/>
      <Testimonials/>
    </div>
  )
}

export default Home
