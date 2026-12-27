import React from 'react'
import ProjectGallery from '../../blocks/Gallery/ProjectGallery'

const Exterior = () => {

  return (
    <div>
        <h2 className='text-primary fs-1 fw-bolder mt-5 text-center'>Exterior Design Projects</h2>
        <p className='fs-5 col-11 col-md-10 col-lg-8 col-xl-6 mx-auto' style={{textAlign: 'justify'}}>Browse through our portfolio of exterior design projects, where we have transformed spaces into visually captivating and functional environments.</p>
        <ProjectGallery category='exterior'/>
    </div>
  )
}

export default Exterior