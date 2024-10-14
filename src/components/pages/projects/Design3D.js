import React from 'react'
import Gallery from '../../blocks/Gallery/Blueprint'

const Design3D = () => {
  return (
    <div>
        <h2 className='text-primary fs-1 fw-bolder mt-5 text-center'>3D Visualization Projects</h2>
        <p className='fs-5 col-11 col-md-10 col-lg-8 col-xl-6 mx-auto' style={{textAlign: 'justify'}}>Step into our 3D visualizations and explore projects brought to life with detailed models, giving you a glimpse of the final look before construction.</p>
        <Gallery/>
    </div>
  )
}

export default Design3D