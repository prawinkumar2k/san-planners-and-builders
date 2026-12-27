import React from 'react'
import ProjectGallery from '../../blocks/Gallery/ProjectGallery'

const Blueprint = () => {

  return (
    <div>
        <h2 className='text-primary fs-1 fw-bolder mt-5 text-center'>Blueprint Projects</h2>
        <p className='fs-5 col-11 col-md-10 col-lg-8 col-xl-6 mx-auto' style={{textAlign: 'justify'}}>Explore our precise and detailed blueprints that form the backbone of our successful construction projects. Browse through our portfolio of foundational designs.</p>
        <ProjectGallery category='blueprint'/>
    </div>
  )
}

export default Blueprint