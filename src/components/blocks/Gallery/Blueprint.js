import React from 'react'
import Img1 from '../../../assets/gallery1.jpg'
import Img2 from '../../../assets/gallery2.jpg'
import Img3 from '../../../assets/gallery3.jpg'
import Img4 from '../../../assets/gallery4.jpg'
import Img5 from '../../../assets/gallery5.jpg'
import Img6 from '../../../assets/gallery6.jpg'
import Img7 from '../../../assets/gallery7.jpg'
import Img8 from '../../../assets/residential.jpg'
import Img9 from '../../../assets/gallery8.jpg'

const WovenImageList = () => {

    const itemData = [
        {
            img: Img1,
            title: 'Image 1',
        },
        {
            img: Img2,
            title: 'Image 2',
        },
        {
            img: Img3,
            title: 'Image 3',
        },
        {
            img: Img4,
            title: 'Image 4',
        },
        {
            img: Img5,
            title: 'Image 5',
        },
        {
            img: Img6,
            title: 'Image 6',
        },
        {
            img: Img7,
            title: 'Image 7',
        },
        {
            img: Img8,
            title: 'Image 8',
        },
        {
            img: Img9,
            title: 'Image 9',
        },
        // Add more items as needed
    ];

  return (
    <div className='d-flex flex-wrap justify-content-center'>
      {
        itemData.map((imgData, i)=>{
          return(
            <div className='mx-3 my-2 col-12 col-md-5 col-lg-5 col-xl-4' key={i}>
              <img className={`border border-light border-5 w-100 ${i%2===0?`gallery-img-l`:`gallery-img-r`}`} src={imgData.img} alt={imgData.img} />
            </div>
          )
        })
      }
    </div>
  )
}

export default WovenImageList