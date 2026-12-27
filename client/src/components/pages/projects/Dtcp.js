import React from 'react'
import ProjectGallery from '../../blocks/Gallery/ProjectGallery'

const Dtcp = () => {

  return (
    <div>
        <h2 className='text-primary fs-1 fw-bolder mt-5 text-center'>DTCP Approved Projects</h2>
        <p className='fs-5 col-11 col-md-10 col-lg-8 col-xl-6 mx-auto' style={{textAlign: 'justify'}}>Discover our compliant and creative DTCP-approved projects. Each design meets regulatory standards while achieving aesthetic excellence.</p>
        <ProjectGallery category='dtcp'/>
    </div>
  )
}

export default Dtcp