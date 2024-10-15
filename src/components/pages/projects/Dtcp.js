import React from 'react'
import Gallery from '../../blocks/Gallery/Gallery'

import Img1 from '../../../assets/projects/DTCP/Img1.jpg'
import Img2 from '../../../assets/projects/DTCP/Img2.jpg'
import Img3 from '../../../assets/projects/DTCP/Img3.png'
import Img4 from '../../../assets/projects/DTCP/Img4.jpeg'
import Img5 from '../../../assets/projects/DTCP/Img5.jpeg'

const Dtcp = () => {

  const Galleries = [
    {
      img: Img1,
      title: '2D Design Image 1',
    },
    {
      img: Img2,
      title: '2D Design Image 2',
    },
    {
      img: Img3,
      title: '2D Design Image 3',
    },
    {
      img: Img4,
      title: '2D Design Image 4',
    },
    {
      img: Img5,
      title: '2D Design Image 5',
    }
  ]

  return (
    <div>
        <h2 className='text-primary fs-1 fw-bolder mt-5 text-center'>DTCP Approved Projects</h2>
        <p className='fs-5 col-11 col-md-10 col-lg-8 col-xl-6 mx-auto' style={{textAlign: 'justify'}}>Discover our compliant and creative DTCP-approved projects. Each design meets regulatory standards while achieving aesthetic excellence.</p>
        <Gallery Images={Galleries}/>
    </div>
  )
}

export default Dtcp