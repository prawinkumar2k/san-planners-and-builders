import React from 'react'
import ProjectGallery from '../../blocks/Gallery/ProjectGallery'

const Fmb = () => {

  return (
    <div style={{minHeight: '60vh'}}>
        <h2 className='text-primary fs-1 fw-bolder mt-5 text-center'>FMB Projects</h2>
        <p className='fs-5 col-11 col-md-10 col-lg-8 col-xl-6 mx-auto' style={{textAlign: 'justify'}}>Provides precise and official land measurement records to support legal, regulatory, and planning processes.</p>
        <ProjectGallery category='fmb'/>
    </div>
  )
}

export default Fmb