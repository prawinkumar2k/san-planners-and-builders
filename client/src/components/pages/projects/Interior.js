import React from 'react'
import ProjectGallery from '../../blocks/Gallery/ProjectGallery'

const Interior = () => {

  return (
    <div>
        <h2 className='text-primary fs-1 fw-bolder mt-5 text-center'>Interior Design Projects</h2>
        <p className='fs-5 col-11 col-md-10 col-lg-8 col-xl-6 mx-auto' style={{textAlign: 'justify'}}>View our stunning interior design projects, showcasing unique spaces tailored to our clients' preferences, blending style and functionality.</p>
        <ProjectGallery category='interior'/>
    </div>
  )
}

export default Interior