import React from 'react'
import { Link } from 'react-router-dom'

const AboutOffers = (props) => {

    const Categories = props.Categories

  return (
    <div className='about-sections'>
        {/* <h3 className="text-primary text-center fw-bolder fs-2 my-3">We offers</h3> */}
        <div className='d-flex flex-wrap gap-3 justify-content-center align-items-center'>
        {
            Categories.map((category, i)=>{
                return(
                    <div className='about-offers-card p-5 col-11 col-md-10 col-lg-4 col-xl-3' key={i}>
                        <div className='d-flex justify-content-center align-items-center'>
                            <span className='about-offers-card-icon d-flex justify-content-center align-items-center'>
                                <span className="material-symbols-outlined fs-1 text-primary">
                                {category.icon}
                                </span>
                            </span>
                        </div>
                        <h4 className='my-3 text-primary'>{category.title}</h4>
                        <p className='fs-5'>{category.desc}</p>
                        <Link className='fs-5' to={category.path}>Read more</Link>
                    </div>
                )
            })
        }
        </div>
    </div>
  )
}

export default AboutOffers