import React from 'react'
import ProjectGallery from '../../blocks/Gallery/ProjectGallery'

const Design2D = () => {

  return (
    <div>
        <h2 className='text-primary fs-1 fw-bolder mt-5 text-center'>2D Visualization Projects</h2>
        <p className='fs-5 col-11 col-md-10 col-lg-8 col-xl-6 mx-auto' style={{textAlign: 'justify'}}>Step into our 2D visualizations and explore projects brought to life with detailed models, giving you a glimpse of the final look before construction.</p>
        <ProjectGallery category='2d'/>
    </div>
  )
}

export default Design2D