import React from 'react'
import { Link } from 'react-router-dom'
import TeamImg from '../../assets/optimized/team-a.jpg'

const History = () => (
  <section className='sp-wrap'>
    <div className='sp-intro'>
      <img src={TeamImg} alt='SAN Planners team' loading='lazy' />
      <div>
        <h2>About us</h2>
        <p className='sp-lead'>SAN Planners & Designers is based in Perundurai, Erode. We help families, landowners and businesses with building plan approvals, DTCP layouts, design, structural engineering, construction management, estimation, documentation and FMB services. From your first question to the finished building, you deal with one team.</p>
        <Link className='btn btn-outline-primary rounded-pill px-4' to='/about'>More about us</Link>
      </div>
    </div>
  </section>
)

export default History
