import React from 'react'
import { Link } from 'react-router-dom'
import HouseImg from '../../assets/optimized/home-about.jpg'

const POINTS = ['Multidisciplinary engineering services', 'Client-focused planning and design', 'Regional knowledge and documentation support', 'Coordinated design and engineering solutions']

const History = () => (
  <section className='sp-wrap'>
    <div className='sp-intro'>
      <img src={HouseImg} alt='3D exterior design of a two-storey house' loading='lazy' width='900' height='600' />
      <div>
        <p className='sp-eyebrow'>About SAN</p>
        <h2>Engineering solutions, built around your vision.</h2>
        <p className='sp-lead'>SAN Planners & Designers is a multidisciplinary planning, design and engineering consultancy based in Perundurai, Erode.</p>
        <p>We bring together architectural planning, approval assistance, structural engineering, construction management and property documentation for residential, commercial and industrial developments.</p>
        <p>Our integrated approach helps you through property development, from the first land assessment and planning to technical design and construction support.</p>
        <ul className='sp-checks'>{POINTS.map((point) => <li key={point}><i className='bi bi-check-circle-fill' aria-hidden='true'></i> {point}</li>)}</ul>
        <Link className='btn btn-outline-primary rounded-pill px-4' to='/about'>More about us</Link>
      </div>
    </div>
  </section>
)

export default History
